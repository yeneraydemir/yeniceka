<?php
/**
 * CEKA MEZBAHA — Teklif listesi formu (sunucu tarafı)
 *
 * İki istek kabul eder:
 *   GET  /api/teklif.php?token=1  → { ok, token }  Teklif sayfası açılınca alınan, imzalı ve süreli form anahtarı
 *   POST /api/teklif.php (JSON)   → { name, company, email, phone, note, consent, website, token, lang, items: [{ id, qty }] }
 * Betik talebi doğrular ve sabit alıcı adresine düz metin e-posta gönderir: config.php'de 'smtp' ayarı
 * varsa e-posta hesabıyla SMTP üzerinden (önerilen), yoksa PHP mail() ile. Veritabanı yoktur;
 * kişisel veri sunucuda saklanmaz (yalnızca kısa süreli, IP'si özetlenmiş sayaçlar tutulur).
 *
 * AÇMAK İÇİN
 *   1. api/config.sample.php dosyasını api/config.php adıyla kopyalayın, değerleri doldurun
 *      ('secret' zorunlu) ve 'enabled' => true yapın. (config.php Git'e eklenmez; .htaccess dışarıya kapatır.)
 *      ÖNERİLEN YER: public_html'in bir üstü, ceka-config.php adıyla (~/domains/cekamezbaha.com/ceka-config.php).
 *      Site dosyaları silinip yeniden yüklense de kaybolmaz. İkisi de varsa dıştaki geçerlidir.
 *   2. Teklif listesi sayfalarındaki formda data-enabled="true" olmalı
 *      (teklif-listesi.html ve diğer dillerdeki karşılıkları; hepsini _src/build.js üretir).
 *   3. KVKK aydınlatma metni /gizlilik adresinde yayında; içeriği yeni bir veri işleme eklenirse güncelleyin.
 *   4. Denetim: /api/teklif.php?durum=1 çalışan sürümü, formun açık olup olmadığını ve nedenini gösterir.
 *
 * GÜVENLİK / ROBOT KORUMASI
 *   - Yalnızca kendi alan adımızdan (Origin/Referer + tarayıcının Sec-Fetch-Site bilgisi), POST'ta yalnızca JSON
 *   - İmzalı form anahtarı: sunucu verir (HMAC), en erken min_seconds sonra, en geç token_ttl içinde ve
 *     yalnızca BİR KEZ kullanılabilir. Robot formu sayfayı açmadan, beklemeden veya tekrar tekrar gönderemez.
 *   - Robot tuzağı (website alanı dolu → başarılı gibi yanıt, e-posta gönderilmez)
 *   - Bağlantı içeren spam (ad/firma alanında adres, notta 2'den fazla bağlantı) aynı şekilde sessizce elenir
 *   - IP başına gönderim sınırı (rate_limit), IP başına anahtar sınırı (token_limit) ve tüm site için
 *     saatlik üst sınır (global_limit): dağıtık bir saldırıda bile gelen kutusu dolmaz
 *   - Ürünler, build'in ürettiği api/urunler.json listesinden doğrulanır; tarayıcıdan gelen ürün adı kullanılmaz
 *   - Alıcı adresi sabittir; e-posta başlıklarına kullanıcı verisi yalnızca temizlenerek (Reply-To) girer
 *   - Elenen ve sınıra takılan istekler sunucu hata günlüğüne kısa bir satırla yazılır ("ceka-teklif:")
 */

declare(strict_types=1);

// PHP uyarıları yanıta karışırsa tarayıcı JSON'u okuyamaz ve gönderilmiş bir talebi "hata" sanar.
// Hatalar ekrana değil, sunucunun hata günlüğüne (cPanel → Errors / error_log) yazılır.
ini_set('display_errors', '0');
ini_set('log_errors', '1');
// E-postadaki tarih/saat (KVKK onay kaydı) Türkiye saatiyle yazılsın; sunucu UTC olsa bile
date_default_timezone_set('Europe/Istanbul');

// Beklenmeyen PHP hatası (ör. sunucuda kapatılmış bir fonksiyon): boş 500 yerine JSON yanıt ve günlükte açık neden
register_shutdown_function(function () {
    $e = error_get_last();
    if (!$e || !in_array($e['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR, E_USER_ERROR], true)) return;
    error_log('ceka-teklif: PHP hatası: ' . $e['message'] . ' (' . basename($e['file']) . ':' . $e['line'] . ')');
    if (!headers_sent()) {
        http_response_code(500);
        header('Content-Type: application/json; charset=utf-8');
    }
    echo json_encode(['ok' => false, 'error' => 'server']);
});

// mbstring eklentisi olmayan sunucular için yedekler (Türkçe/Arapça karakterleri bölmeden keser ve sayar)
if (!function_exists('mb_substr')) {
    function mb_substr($string, $start, $length = null)
    {
        preg_match_all('/./us', (string) $string, $m);
        return implode('', array_slice($m[0], (int) $start, $length));
    }
}
if (!function_exists('mb_strlen')) {
    function mb_strlen($string)
    {
        return (int) preg_match_all('/./us', (string) $string);
    }
}

header_remove('X-Powered-By');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function note(string $message): void
{
    error_log('ceka-teklif: ' . $message);
}

/**
 * E-posta gönderir: config.php'de 'smtp' varsa SMTP (oturum açarak), yoksa PHP mail().
 * $headers: 'Ad: değer' satırları (From, Reply-To…). Başarısızlıkta nedeni günlüğe yazar.
 */
function deliver(array $config, string $to, string $subject, string $body, array $headers, string $from): bool
{
    if (smtp_ready($config)) {
        try {
            smtp_send($config['smtp'], $from, $to, $subject, $body, $headers);
            return true;
        } catch (Throwable $e) {
            note('SMTP gönderimi başarısız: ' . $e->getMessage());
            return false;
        }
    }
    if (!function_exists('mail')) {
        note("sunucuda PHP mail() kapalı; config.php'ye 'smtp' ayarlarını ekleyin (bkz. config.sample.php)");
        return false;
    }
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'Content-Transfer-Encoding: 8bit';
    if (!mail($to, $subject, $body, implode("\r\n", $headers), '-f' . $from)) {
        note('mail() başarısız; alıcı ' . $to . ', gönderici ' . $from . " (config.php'ye 'smtp' ayarlarını eklemeyi deneyin)");
        return false;
    }
    return true;
}

/** Küçük, bağımlılıksız SMTP istemcisi: STARTTLS (587) veya SSL (465), AUTH LOGIN, base64 gövde. */
function smtp_send(array $smtp, string $from, string $to, string $subject, string $body, array $headers): void
{
    $host = (string) $smtp['host'];
    $port = (int) ($smtp['port'] ?? 587);
    $secure = strtolower((string) ($smtp['secure'] ?? ($port === 465 ? 'ssl' : 'tls')));
    $local = in_array(strtolower($host), ['localhost', '127.0.0.1', '::1'], true);
    // Aynı sunucudaki posta sunucusuna bağlanırken sertifika adı eşleşmeyebilir; bu trafik sunucudan dışarı çıkmaz.
    $context = stream_context_create(['ssl' => [
        'verify_peer' => !$local, 'verify_peer_name' => !$local, 'allow_self_signed' => $local, 'SNI_enabled' => true, 'peer_name' => $host,
    ]]);
    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client(($secure === 'ssl' ? 'ssl://' : 'tcp://') . "$host:$port", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) throw new RuntimeException("$host:$port bağlantısı kurulamadı ($errstr)");
    stream_set_timeout($socket, 20);

    $read = function () use ($socket): array {
        $text = '';
        while (($line = fgets($socket, 1024)) !== false) {
            $text .= $line;
            if (strlen($line) < 4 || $line[3] !== '-') break; // çok satırlı yanıtın son satırı
        }
        return [(int) substr($text, 0, 3), trim($text)];
    };
    $command = function (?string $line, array $expect, string $label) use ($socket, $read): string {
        if ($line !== null) fwrite($socket, $line . "\r\n");
        [$code, $text] = $read();
        if (!in_array($code, $expect, true)) throw new RuntimeException("$label → " . ($text !== '' ? $text : 'yanıt yok'));
        return $text;
    };

    $name = preg_replace('/[^a-z0-9.-]/i', '', (string) ($_SERVER['SERVER_NAME'] ?? 'localhost')) ?: 'localhost';
    $command(null, [220], 'karşılama');
    $command("EHLO $name", [250], 'EHLO');
    if ($secure === 'tls') {
        $command('STARTTLS', [220], 'STARTTLS');
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new RuntimeException('TLS başlatılamadı');
        $command("EHLO $name", [250], 'EHLO (TLS)');
    }
    if (!empty($smtp['user'])) {
        $command('AUTH LOGIN', [334], 'AUTH');
        $command(base64_encode((string) $smtp['user']), [334], 'kullanıcı adı');
        $command(base64_encode((string) ($smtp['pass'] ?? '')), [235], 'şifre (kullanıcı adı ve şifre doğru mu?)');
    }
    $command("MAIL FROM:<$from>", [250], 'gönderici');
    $command("RCPT TO:<$to>", [250, 251], 'alıcı');
    $command('DATA', [354], 'DATA');

    $message = array_merge([
        'Date: ' . date('r'),
        "To: <$to>",
        "Subject: $subject",
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . (substr((string) strrchr($from, '@'), 1) ?: 'localhost') . '>',
    ], $headers, [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        rtrim(chunk_split(base64_encode(str_replace(["\r\n", "\r"], "\n", $body)), 76, "\r\n")),
    ]);
    $command(implode("\r\n", $message) . "\r\n.", [250], 'ileti');
    fwrite($socket, "QUIT\r\n");
    fclose($socket);
}

const SURUM = '1.0.0';

/** SMTP şifresi girilmiş mi? Örnek değer bırakıldıysa SMTP atlanır, PHP mail() kullanılır. */
function smtp_ready(array $config): bool
{
    $pass = (string) ($config['smtp']['pass'] ?? '');
    return !empty($config['smtp']['host']) && $pass !== '' && strpos($pass, 'BURAYA') === false;
}

// Ayarlar. Sunucunun PHP önbelleği (OPcache) eski config.php'yi tutmasın diye önce önbellekten çıkarılır.
// Önce site klasörünün (public_html) dışındaki ceka-config.php aranır: site yeniden yüklenirken silinmez.
// Yoksa (veya sunucu o klasörü okumaya izin vermiyorsa) teklif.php'nin yanındaki config.php kullanılır.
$configFile = dirname(__DIR__, 2) . '/ceka-config.php';
$configPlace = 'disarida';
if (!@is_readable($configFile)) {
    $configFile = __DIR__ . '/config.php';
    $configPlace = 'api';
}
$config = null;
$reason = '';
if (!is_file($configFile)) {
    $reason = 'no-config';
    note("ayar dosyası bulunamadı: ne $configFile ne de " . dirname(__DIR__, 2) . '/ceka-config.php var');
} else {
    if (function_exists('opcache_invalidate')) @opcache_invalidate($configFile, true);
    $config = require $configFile;
    $secret = is_array($config) ? (string) ($config['secret'] ?? '') : '';
    if (!is_array($config)) {
        $reason = 'bad-config';
        note('config.php bir ayar listesi döndürmüyor (dosya "return [" … "];" yapısında olmalı)');
    } elseif (empty($config['enabled'])) {
        $reason = 'off';
    } elseif (strlen($secret) < 32 || strpos($secret, 'BURAYA') !== false) {
        $reason = 'secret';
        note("config.php → 'secret' boş, kısa veya örnek değerde; form kapalı tutuluyor");
    }
}

// Kurulum denetimi: https://cekamezbaha.com/api/teklif.php?durum=1 → hangi sürüm çalışıyor, ayar dosyası
// bulundu mu, e-posta nasıl gönderilecek ve betik sunucuda hangi klasörde (ev klasörüne göre). Kişisel veri yok.
// Yalnızca form KAPALIYKEN (kurulum sorununu bulmak için) veya config.php'de 'durum' => true ise yanıt verir;
// form çalışırken dışarıya bilgi vermemek için 404 döner.
if (isset($_GET['durum'])) {
    if ($reason === '' && empty($config['durum'])) {
        respond(404, ['ok' => false, 'error' => 'not-found']);
    }
    respond(200, [
        'surum' => SURUM,
        'form' => $reason === '' ? 'acik' : 'kapali',
        'neden' => $reason ?: null,
        'ayar' => $reason === 'no-config' ? null : $configPlace,
        'eposta' => $reason === '' ? (smtp_ready($config) ? 'smtp' : (function_exists('mail') ? 'mail()' : 'yok')) : null,
        'klasor' => preg_replace('~^/home\d*/[^/]+/~', '~/', __DIR__),
    ]);
}
if ($reason !== '') {
    respond(503, ['ok' => false, 'error' => 'disabled', 'reason' => $reason]);
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method !== 'GET' && $method !== 'POST') {
    header('Allow: GET, POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Yalnızca kendi sayfalarımızdan gelen istekler
$allowedHosts = $config['allowed_hosts'] ?? ['cekamezbaha.com', 'www.cekamezbaha.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
if ($originHost === '' || !in_array($originHost, $allowedHosts, true)) {
    respond(403, ['ok' => false, 'error' => 'origin']);
}
// Güncel tarayıcılar isteğin nereden geldiğini kendileri bildirir; başka siteden gelen istek reddedilir.
$fetchSite = strtolower((string) ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''));
if ($fetchSite !== '' && $fetchSite !== 'same-origin' && $fetchSite !== 'same-site') {
    respond(403, ['ok' => false, 'error' => 'origin']);
}

// Sayaçlar ve kullanılmış anahtarlar (kişisel veri yok; IP yalnızca özetlenmiş hâliyle dosya adında)
$store = rtrim((string) ($config['data_dir'] ?? (sys_get_temp_dir() . '/ceka-teklif')), '/');
if (!is_dir($store)) @mkdir($store, 0700, true);
if (random_int(1, 50) === 1) { // ara sıra: 1 günden eski kayıtları sil
    foreach (glob($store . '/*') ?: [] as $old) {
        if (is_file($old) && filemtime($old) < time() - 86400) @unlink($old);
    }
}
$ipKey = substr(hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), $secret), 0, 32);

/** Son $seconds saniyedeki kayıt sayısı; $add ise şimdiki zamanı da ekler (dosya kilitli). */
function hits(string $file, int $seconds, bool $add = false): int
{
    $fp = @fopen($file, 'c+');
    if (!$fp) return 0;
    flock($fp, LOCK_EX);
    $now = time();
    $list = array_values(array_filter(array_map('intval', explode(',', (string) stream_get_contents($fp))), fn ($t) => $t > $now - $seconds));
    if ($add) {
        $list[] = $now;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, implode(',', $list));
    }
    flock($fp, LOCK_UN);
    fclose($fp);
    return count($list);
}

$rateLimit = $config['rate_limit'] ?? ['max' => 5, 'seconds' => 600];
$tokenLimit = $config['token_limit'] ?? ['max' => 30, 'seconds' => 600];
$globalLimit = $config['global_limit'] ?? ['max' => 40, 'seconds' => 3600];
$minSeconds = (int) ($config['min_seconds'] ?? 4);
$tokenTtl = (int) ($config['token_ttl'] ?? 43200);

// --- GET: form anahtarı -------------------------------------------------------
if ($method === 'GET') {
    if (!isset($_GET['token'])) respond(400, ['ok' => false, 'error' => 'invalid']);
    if (hits("$store/t-$ipKey", (int) $tokenLimit['seconds'], true) > (int) $tokenLimit['max']) {
        respond(429, ['ok' => false, 'error' => 'rate']);
    }
    $payload = time() . '.' . bin2hex(random_bytes(12));
    respond(200, ['ok' => true, 'token' => $payload . '.' . hash_hmac('sha256', $payload, $secret)]);
}

// --- POST: teklif talebi -----------------------------------------------------
if (stripos((string) ($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json') !== 0) {
    respond(415, ['ok' => false, 'error' => 'invalid']);
}
$raw = file_get_contents('php://input', false, null, 0, 64 * 1024);
$data = json_decode((string) $raw, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'invalid']);
}

/** Tek satırlık metin: kontrol karakterleri ve satır sonları atılır (başlık enjeksiyonuna karşı). */
function line($value, int $max): string
{
    $value = is_scalar($value) ? (string) $value : '';
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

/** Çok satırlı metin (not alanı): satır sonları korunur, diğer kontrol karakterleri atılır. */
function text($value, int $max): string
{
    $value = is_scalar($value) ? (string) $value : '';
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = preg_replace('/[\x00-\x08\x0B-\x1F\x7F]+/u', '', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

// Form anahtarı: imza, süre ve tek kullanım
$token = line($data['token'] ?? '', 160);
$parts = explode('.', $token);
$signed = count($parts) === 3 && preg_match('/^[0-9]{1,12}$/', $parts[0]) === 1
    && hash_equals(hash_hmac('sha256', $parts[0] . '.' . $parts[1], $secret), $parts[2]);
$age = $signed ? time() - (int) $parts[0] : -1;
if (!$signed || $age > $tokenTtl || $age < $minSeconds) {
    // Geçersiz, süresi dolmuş veya çok hızlı gönderim: tarayıcı yeni anahtar alıp ziyaretçiden tekrar göndermesini ister
    respond(403, ['ok' => false, 'error' => 'token']);
}
$usedFile = $store . '/u-' . substr(hash('sha256', $token), 0, 40);
if (is_file($usedFile)) {
    respond(200, ['ok' => true]); // aynı anahtarla ikinci gönderim: ilk talep zaten iletildi
}
/** Anahtarı kullanılmış say; aynı anda gelen ikinci gönderimde false döner. */
$useToken = function () use ($usedFile): bool {
    $fp = @fopen($usedFile, 'x');
    if (!$fp) return !is_file($usedFile); // dosya zaten var → ikinci gönderim; klasör yazılamıyorsa form yine çalışır
    fclose($fp);
    return true;
};

// Robot tuzağı: başarılı gibi yanıt verip e-posta göndermeyiz
if (line($data['website'] ?? '', 200) !== '') {
    $useToken();
    note('robot tuzağı dolu, talep elendi');
    respond(200, ['ok' => true]);
}

// IP başına gönderim sınırı
if (hits("$store/r-$ipKey", (int) $rateLimit['seconds']) >= (int) $rateLimit['max']) {
    respond(429, ['ok' => false, 'error' => 'rate']);
}

// Alanlar
$name = line($data['name'] ?? '', 100);
$company = line($data['company'] ?? '', 150);
$email = line($data['email'] ?? '', 150);
$phone = line($data['phone'] ?? '', 30);
$note = text($data['note'] ?? '', 2000);
$lang = in_array($data['lang'] ?? null, ['tr', 'en', 'ru', 'ar', 'ben', 'fr', 'id'], true) ? $data['lang'] : 'tr';
$errors = [];
if (mb_strlen($name) < 2) $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if ($phone !== '' && !preg_match('/^[0-9+()\s.-]{7,30}$/', $phone)) $errors[] = 'phone';
if (empty($data['consent'])) $errors[] = 'consent';

// Ürünler: yalnızca sitede yayınlanan ürünler (api/urunler.json)
$catalog = [];
foreach (json_decode((string) @file_get_contents(__DIR__ . '/urunler.json'), true) ?: [] as $product) {
    if (isset($product['id'])) $catalog[$product['id']] = $product;
}
$items = [];
$skipped = []; // sepette kalmış ama sitede artık olmayan ürünler (siteden kaldırılmış veya adı değişmiş)
foreach (is_array($data['items'] ?? null) ? array_slice($data['items'], 0, 100) : [] as $item) {
    $id = line(is_array($item) ? ($item['id'] ?? '') : '', 80);
    $qty = (int) (is_array($item) ? ($item['qty'] ?? 0) : 0);
    if ($id !== '' && !isset($catalog[$id])) {
        $skipped[$id] = true;
        continue;
    }
    if ($id === '' || $qty < 1 || $qty > 999) continue;
    $items[$id] = ['product' => $catalog[$id], 'qty' => ($items[$id]['qty'] ?? 0) + $qty];
}
if (!$items) $errors[] = 'items';
if ($errors) {
    // skipped: sitede olmayan ürünlerin kimlikleri; tarayıcı bunları listeden çıkarır (müşteri takılı kalmasın)
    respond(422, array_filter(['ok' => false, 'error' => 'validation', 'fields' => $errors, 'skipped' => array_slice(array_keys($skipped), 0, 100) ?: null], fn ($v) => $v !== null));
}

// Bağlantı spam'i: gerçek müşteri adına/firmasına adres yazmaz, notuna da nadiren birkaç bağlantıdan fazlasını ekler
$link = '~(https?://|www\.|\[url|<a\s)~i';
if (preg_match($link, $name . ' ' . $company) || preg_match_all('~https?://|www\.~i', $note) > 2) {
    $useToken();
    note('bağlantı içeren talep elendi');
    respond(200, ['ok' => true]);
}

// Tüm site için üst sınır (dağıtık saldırıda gelen kutusunu korur)
if (hits("$store/global", (int) $globalLimit['seconds']) >= (int) $globalLimit['max']) {
    note('saatlik üst sınıra ulaşıldı (global_limit), yeni talepler geçici olarak reddediliyor');
    respond(429, ['ok' => false, 'error' => 'rate']);
}

if (!$useToken()) {
    respond(200, ['ok' => true]); // aynı anahtarla eş zamanlı ikinci gönderim
}

// E-posta
$lines = [];
foreach (array_values($items) as $i => $row) {
    $p = $row['product'];
    $code = (string) ($p['code'] ?? '');
    $lines[] = sprintf('%d. %s%s — %d adet', $i + 1, ($p['name'] ?? '') ?: $p['id'], $code !== '' ? " ($code)" : '', $row['qty']);
}
$body = implode("\n", [
    'Web sitesinden yeni teklif talebi',
    str_repeat('=', 34),
    '',
    'Ad Soyad : ' . $name,
    'Firma    : ' . ($company ?: '-'),
    'E-posta  : ' . $email,
    'Telefon  : ' . ($phone ?: '-'),
    'Dil      : ' . strtoupper($lang),
    '',
    'Ürünler (' . count($items) . ')',
    str_repeat('-', 34),
    ...$lines,
    ...($skipped ? ['', 'Sitede bulunmayan ürünler atlandı (müşteriye bildirildi): ' . implode(', ', array_slice(array_keys($skipped), 0, 20))] : []),
    '',
    'Not',
    str_repeat('-', 34),
    $note ?: '-',
    '',
    'KVKK onayı: verildi · ' . date('d.m.Y H:i'),
]);

$to = $config['to'] ?? 'info@cekamezbaha.com';
$from = $config['from'] ?? ($config['smtp']['user'] ?? 'teklif@cekamezbaha.com');
$encode = fn (string $s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
$subject = $encode('Teklif talebi: ' . $name . ($company ? " · $company" : '') . ' (' . count($items) . ' ürün)');
$headers = [
    'From: ' . $encode('Ceka Mezbaha Web Sitesi') . " <$from>",
    'Reply-To: ' . $encode($name) . " <$email>",
    'X-Mailer: ceka-teklif',
];
if (!deliver($config, $to, $subject, $body, $headers, $from)) {
    @unlink($usedFile); // anahtar yeniden denenebilsin
    respond(500, ['ok' => false, 'error' => 'mail']);
}

hits("$store/r-$ipKey", (int) $rateLimit['seconds'], true);
hits("$store/global", (int) $globalLimit['seconds'], true);

// İsteğe bağlı: müşteriye "talebiniz alındı" yanıtı
if (!empty($config['auto_reply'])) {
    $replies = [
        'tr' => ['Teklif talebiniz alındı', "Merhaba {$name},\n\nTeklif talebinizi aldık. Ekibimiz listenizi inceleyip en kısa sürede size dönüş yapacak.\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
        'en' => ['We have received your quote request', "Hello {$name},\n\nWe have received your quote request. Our team will review your list and get back to you shortly.\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
        'ru' => ['Мы получили ваш запрос', "Здравствуйте, {$name}!\n\nМы получили ваш запрос. Наши специалисты изучат список и свяжутся с вами в ближайшее время.\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
        'ar' => ['تلقينا طلب عرض السعر', "مرحبًا {$name}،\n\nتلقينا طلب عرض السعر الخاص بكم. سيراجع فريقنا قائمتكم ويتواصل معكم في أقرب وقت.\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
        'ben' => ['আমরা আপনার অনুরোধ পেয়েছি', "হ্যালো {$name},\n\nআমরা আপনার কোটেশন অনুরোধ পেয়েছি। আমাদের দল তালিকাটি দেখে শীঘ্রই আপনার সঙ্গে যোগাযোগ করবে।\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
        'fr' => ['Nous avons bien reçu votre demande de devis', "Bonjour {$name},\n\nNous avons bien reçu votre demande de devis. Notre équipe étudie votre liste et vous répondra rapidement.\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
        'id' => ['Permintaan penawaran Anda telah kami terima', "Halo {$name},\n\nPermintaan penawaran Anda telah kami terima. Tim kami akan meninjau daftar Anda dan segera menghubungi Anda.\n\nCeka Mezbaha Sistemleri\n+90 538 237 43 89 · https://cekamezbaha.com"],
    ];
    [$replySubject, $replyBody] = $replies[$lang];
    deliver($config, $email, $encode($replySubject), $replyBody . "\n\n" . implode("\n", $lines), [
        'From: ' . $encode('Ceka Mezbaha') . " <$from>",
        "Reply-To: $to",
    ], $from);
}

respond(200, $skipped ? ['ok' => true, 'skipped' => count($skipped)] : ['ok' => true]);
