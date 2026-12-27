<?php
/**
 * Teklif formu ayarları — ÖRNEK
 * Bu dosyayı sunucuda public_html'in bir üstüne ceka-config.php adıyla kopyalayın ve değerleri doldurun:
 *   ~/domains/cekamezbaha.com/ceka-config.php  (site yeniden yüklenirken silinmez)
 * public_html/api/config.php de çalışır; ama api klasörü değiştirilirse kaybolur. İkisi de varsa dıştaki geçerlidir.
 * config.php Git'e eklenmez (.gitignore) ve .htaccess dışarıdan erişimi kapatır.
 */
return [
    // Formu açmak için true yapın (teklif listesi sayfalarındaki data-enabled="true" ile birlikte).
    'enabled' => false,

    // Teklif taleplerinin gideceği adres (sabit; formdan değiştirilemez).
    'to' => 'info@cekamezbaha.com',

    // Gönderici: panelde (DirectAdmin/cPanel) bu alan adına açılmış gerçek bir e-posta hesabı olmalı (SPF/DKIM için).
    'from' => 'teklif@cekamezbaha.com',

    // E-posta gönderimi (ÖNERİLEN): 'from' adresindeki e-posta hesabıyla SMTP üzerinden, oturum açarak.
    // Birçok sunucuda (DirectAdmin, cPanel) PHP mail() kapalıdır veya e-postalar gereksiz klasörüne düşer;
    // SMTP ile gönderilen e-postalar sunucu tarafından imzalanır (DKIM).
    //   host:   aynı sunucudaki posta sunucusu için 'localhost'. Olmazsa 'mail.cekamezbaha.com' deneyin.
    //   port:   587 (secure 'tls') veya 465 (secure 'ssl'). Biri çalışmazsa diğerini deneyin.
    //   user:   e-posta hesabının tam adresi;  pass: o hesabın şifresi (panelde e-posta hesabı oluştururken verilen).
    // Bu bölüm silinirse veya şifre örnek değerde bırakılırsa PHP mail() kullanılır. Gönderim olmazsa nedeni sunucu hata günlüğünde
    // "ceka-teklif: SMTP gönderimi başarısız: …" satırında yazar.
    'smtp' => [
        'host' => 'localhost',
        'port' => 587,
        'secure' => 'tls',
        'user' => 'teklif@cekamezbaha.com',
        'pass' => 'BURAYA-TEKLIF-HESABININ-SIFRESINI-YAZIN',
    ],

    // Müşteriye "talebiniz alındı" e-postası gönderilsin mi?
    'auto_reply' => false,

    // Kurulum denetimi (/api/teklif.php?durum=1) form çalışırken de yanıt versin mi? Kapalıyken 404 döner;
    // form kapalıysa (kurulum sorunu) bu ayardan bağımsız olarak her zaman yanıt verir.
    'durum' => false,

    // İstek kabul edilen alan adları (Origin/Referer). Test ortamı varsa ekleyin.
    'allowed_hosts' => ['cekamezbaha.com', 'www.cekamezbaha.com'],

    // Robot koruması
    // min_seconds: sayfa açıldıktan sonra formun gönderilebileceği en kısa süre (saniye)
    // token_ttl:   form anahtarının geçerlilik süresi (saniye; 43200 = 12 saat)
    'min_seconds' => 4,
    'token_ttl' => 43200,

    // Sınırlar: IP başına gönderim, IP başına form anahtarı ve tüm site için saatlik e-posta sayısı.
    // global_limit aşılırsa yeni talepler geçici olarak reddedilir ve hata günlüğüne not düşülür.
    'rate_limit' => ['max' => 5, 'seconds' => 600],
    'token_limit' => ['max' => 30, 'seconds' => 600],
    'global_limit' => ['max' => 40, 'seconds' => 3600],

    // Sayaçların tutulacağı klasör (isteğe bağlı). Varsayılan: sunucunun geçici klasörü.
    // 'data_dir' => '/home/KULLANICI/ceka-teklif',

    // ZORUNLU: form anahtarlarını imzalamak ve IP adreslerini özetlemek için rastgele, en az 32 karakterlik
    // bir metin. Örnek değer bırakılırsa form kapalı kalır. Üretmek için: openssl rand -hex 32
    'secret' => 'BURAYA-RASTGELE-UZUN-BIR-METIN-YAZIN',
];
