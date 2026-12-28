# Ceka Mezbaha web sitesi

Statik site (7 dil: tr, en, ru, ar, ben, fr, id) ve teklif formu için tek bir PHP dosyası (`api/teklif.php`).

## İçeriği değiştirmek ve derlemek

Ürün, kategori, teklif listesi, gizlilik, yeni blog yazıları ve ülke sayfaları `_src/content/<dil>/` içindeki metinlerden üretilir:

    node _src/build.js            # tüm sayfaları, menü verisini ve sitemap.xml dosyasını yeniler
    node _src/check.js fr         # bir dilin içeriğini denetler
    python3 _src/images.py        # yeni ürün görseli eklenince (Pillow gerekir)

- Ürün eklemek: `_src/content/tr/products-a.js` veya `products-b.js` ve diğer dillerdeki karşılıkları.
- Blog yazısı eklemek: `_src/content/<dil>/posts/<adres>.html`. Ülke/bölge sayfası: `_src/content/<dil>/markets/`.
- Menü ve footer metinleri: `_src/i18n-nav.js`. Dil karşılıkları: `_src/pages.json`.
- CSS veya JS değişince `_src/build.js` içindeki `V` sürümünü artırıp derleyin (dosyalar bir yıl önbellekte kalır).

## PDF katalog eklemek

PDF'i `assets/pdf/<dil>/` klasörüne, `_src/PDF-LISTESI.md` içindeki adla koyun (ör. `assets/pdf/tr/klasik-kesim-hucresi.pdf`,
İngilizcesi `assets/pdf/en/klasik-kesim-hucresi.pdf`). Sonra `node _src/build.js` çalıştırın. Derleme yapamıyorsanız dosyayı
sunucuya yüklemeniz yeterlidir; düğmeye basılınca kendiliğinden bulunur. Kendi dilinde PDF yoksa İngilizce, o da yoksa
Türkçe dosya iner. Hiç PDF yoksa veya dosya boşsa "Şu anda indirilemiyor" penceresi açılır.

## Teklif formunu açmak (sunucuda bir kez)

1. Panelde `teklif@cekamezbaha.com` e-posta hesabını açın.
2. `api/config.sample.php` dosyasını `public_html` klasörünün bir üstüne `ceka-config.php` adıyla kopyalayın.
3. `enabled` değerini `true` yapın; `to` (taleplerin geleceği adres), `smtp.pass` ve `secret` alanlarını doldurun.
4. `https://cekamezbaha.com/api/teklif.php?durum=1` adresi formun durumunu ve sorun varsa nedenini gösterir.

Form kapalıyken ziyaretçi listesini WhatsApp ile gönderebilir. Şifre ve `secret` Git'e eklenmez.
