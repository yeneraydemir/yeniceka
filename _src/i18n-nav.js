// Menü, footer ve dil adları (7 dil). build.js bu metinlerden assets/js/i18n/<dil>.js üretir.
const L=['tr','en','ru','ar','ben','fr','id'];
const row=(...v)=>Object.fromEntries(L.map((l,i)=>[l,v[i]]));
exports.LANGS=L;
exports.LANG={
tr:{name:'Türkçe',code:'TR',html:'tr',hreflang:'tr-TR',og:'tr_TR',base:'/',flag:'turk-bayragi.png',dir:''},
en:{name:'English',code:'EN',html:'en',hreflang:'en',og:'en_US',base:'/en/',flag:'ingiliz-bayragi.png',dir:'en/'},
ru:{name:'Русский',code:'RU',html:'ru',hreflang:'ru',og:'ru_RU',base:'/ru/',flag:'rus-bayragi.png',dir:'ru/'},
ar:{name:'العربية',code:'AR',html:'ar',hreflang:'ar',og:'ar_AR',base:'/ar/',flag:'arabia.webp',dir:'ar/',rtl:true},
ben:{name:'বাংলা',code:'BN',html:'bn',hreflang:'bn',og:'bn_BD',base:'/ben/',flag:'banglades-bayragi.webp',dir:'ben/'},
fr:{name:'Français',code:'FR',html:'fr',hreflang:'fr',og:'fr_FR',base:'/fr/',flag:'fransa.svg',dir:'fr/'},
id:{name:'Bahasa Indonesia',code:'ID',html:'id',hreflang:'id',og:'id_ID',base:'/id/',flag:'endonezya.svg',dir:'id/'}};
exports.NAV={
home:row('Anasayfa','Home','Главная','الصفحة الرئيسية','হোম','Accueil','Beranda'),
about:row('Hakkımızda','About','О нас','من نحن','আমাদের সম্পর্কে','À propos','Tentang'),
products:row('Ürünler','Products','Продукты','المنتجات','পণ্য','Produits','Produk'),
refs:row('Referanslar','References','Референсы','المراجع','রেফারেন্স','Références','Referensi'),
gallery:row('Galeri','Gallery','Галерея','المعرض','গ্যালারি','Galerie','Galeri'),
blog:row('Blog','Blog','Блог','المدونة','ব্লগ','Blog','Blog'),
contact:row('İletişim','Contact','Контакты','اتصل بنا','যোগাযোগ','Contact','Kontak'),
openMenu:row('Menüyü aç','Open menu','Открыть меню','افتح القائمة','মেনু খুলুন','Ouvrir le menu','Buka menu'),
closeMenu:row('Menüyü kapat','Close menu','Закрыть меню','أغلق القائمة','মেনু বন্ধ করুন','Fermer le menu','Tutup menu'),
featured:row('Öne Çıkan Makineler','Featured Machines','Популярные машины','آلات مميزة','বিশেষ মেশিন','Machines phares','Mesin Unggulan'),
allProducts:row('Tüm ürünleri gör','View all products','Все продукты','عرض جميع المنتجات','সব পণ্য দেখুন','Voir tous les produits','Lihat semua produk')};
exports.CATS=[
{key:'buyukbas',icon:'bi-diagram-3',title:row('Büyükbaş Kesim Ekipmanları','Cattle Equipment','Оборудование для КРС','معدات ذبح الأبقار','গরু জবাই সরঞ্জাম','Équipements bovins','Peralatan Sapi'),desc:row('Kanama, deri yüzme ve iç organ hatları','Bleeding, skinning and evisceration lines','Линии обескровливания, съёмки шкуры и нутровки','خطوط النزف والسلخ ونزع الأحشاء','রক্তক্ষরণ, চামড়া ছাড়ানো ও নাড়িভুঁড়ি লাইন','Saignée, dépouille et éviscération','Jalur pengeluaran darah, pengulitan, dan jeroan')},
{key:'kucukbas',icon:'bi-diagram-3-fill',title:row('Küçükbaş Kesim Ekipmanları','Small Ruminant Equipment','Оборудование для МРС','معدات ذبح الأغنام','ছোট পশু জবাই সরঞ্জাম','Équipements ovins et caprins','Peralatan Kambing dan Domba'),desc:row('Sabitleme, kaldırma ve işleme hatları','Restraint, lifting and processing lines','Линии фиксации, подъёма и переработки','خطوط التثبيت والرفع والمعالجة','স্থিরকরণ, উত্তোলন ও প্রক্রিয়াকরণ লাইন','Contention, levage et chaînes de traitement','Jalur penahan, pengangkat, dan pemrosesan')},
{key:'hijyen',icon:'bi-droplet',title:row('Hijyen Ekipmanları','Hygiene Equipment','Гигиеническое оборудование','معدات النظافة','স্বাস্থ্যবিধি সরঞ্জাম','Équipements d’hygiène','Peralatan Higiene'),desc:row('Lavabo, sterilizatör ve hijyen bariyerleri','Hand wash units, sterilisers and hygiene barriers','Раковины, стерилизаторы и санпропускники','مغاسل ومعقمات وحواجز صحية','হাত ধোয়া, জীবাণুমুক্তকারী ও হাইজিন ব্যারিয়ার','Lave-mains, stérilisateurs et sas d’hygiène','Wastafel, sterilisator, dan gerbang higiene')},
{key:'parcalama',icon:'bi-box-seam',title:row('Parçalama ve Paketleme','Deboning and Packaging','Обвалка и упаковка','التقطيع والتغليف','কাটিং ও প্যাকেজিং','Découpe et conditionnement','Pemotongan dan Pengemasan'),desc:row('Karkas testere ve parçalama istasyonları','Carcass saws and deboning stations','Пилы для туш и участки обвалки','مناشير الذبائح ومحطات التقطيع','কারকাস করাত ও কাটিং স্টেশন','Scies à carcasse et postes de découpe','Gergaji karkas dan meja potong')},
{key:'soguk',icon:'bi-snow',title:row('Soğuk Oda Sistemleri','Cold Room Systems','Холодильные камеры','أنظمة الغرف الباردة','কোল্ড রুম সিস্টেম','Chambres froides','Sistem Ruang Dingin'),desc:row('Bekleme rayları ve soğuk muhafaza','Holding rails and cold storage','Подвесные пути и холодное хранение','سكك التعليق والتخزين البارد','হোল্ডিং রেল ও শীতল সংরক্ষণ','Rails de ressuage et stockage froid','Rel gantung dan penyimpanan dingin')}];
exports.FOOT={
ctaTitle:row('Projeniz için konuşalım',"Let's talk about your project",'Обсудим ваш проект','لنتحدث عن مشروعك','আপনার প্রকল্প নিয়ে কথা বলি','Parlons de votre projet','Mari bicarakan proyek Anda'),
ctaSub:row('Kapasitenizi yazın, size uygun hattı ve teklifi hazırlayalım.','Tell us your capacity and we will prepare the right line and a quote.','Укажите производительность — мы подберём линию и подготовим предложение.','أخبرنا بالطاقة المطلوبة وسنجهز لك الخط المناسب وعرض السعر.','আপনার ক্ষমতা জানান, আমরা উপযুক্ত লাইন ও কোটেশন প্রস্তুত করব।','Indiquez votre capacité, nous préparons la chaîne adaptée et le devis.','Sampaikan kapasitas Anda, kami siapkan jalur yang sesuai beserta penawarannya.'),
wa:row('WhatsApp ile Teklif Al','Get a Quote on WhatsApp','Запросить цену в WhatsApp','اطلب عرض سعر عبر واتساب','হোয়াটসঅ্যাপে কোটেশন নিন','Devis par WhatsApp','Minta Penawaran via WhatsApp'),
brand:row('Mezbaha Sistemleri','Slaughterhouse Systems','Системы бойни','أنظمة المسالخ','স্লটারহাউস সিস্টেম','Systèmes d’abattoir','Sistem Rumah Potong'),
company:row('Ceka Mezbaha Sistemleri','Ceka Slaughterhouse Systems','Системы бойни Ceka','Ceka لأنظمة المسالخ','Ceka স্লটারহাউস সিস্টেম','Ceka Systèmes d’abattoir','Ceka Sistem Rumah Potong'),
tag:row('Mezbaha ve kesimhane ekipmanlarında hijyenik, dayanıklı çözümler','Hygienic and durable slaughterhouse solutions','Гигиеничные и надежные решения для оборудования бойни и убойных линий','حلول صحية ومتينة لمعدات المسالخ وخطوط الذبح','হাইজেনিক ও টেকসই স্লটারহাউস সমাধান','Des équipements d’abattoir hygiéniques et durables','Solusi rumah potong yang higienis dan tahan lama'),
corporate:row('Kurumsal','Company','О компании','الشركة','কোম্পানি','Entreprise','Perusahaan'),
markets:row('Hizmet Bölgeleri','Markets We Serve','Регионы поставок','مناطق الخدمة','সেবা অঞ্চল','Zones desservies','Wilayah Layanan'),
privacy:row('Gizlilik ve KVKK','Privacy','Конфиденциальность','الخصوصية','গোপনীয়তা','Confidentialité','Privasi'),
sitemap:row('Site Haritası','Sitemap','Карта сайта','خريطة الموقع','সাইটম্যাপ','Plan du site','Peta Situs'),
design:row('Tasarım','Designed by','Дизайн','تصميم','ডিজাইন','Conception','Desain'),
social:row('Sosyal medya','Social media','Социальные сети','وسائل التواصل','সামাজিক মাধ্যম','Réseaux sociaux','Media sosial')};
// PDF katalog / teknik doküman kartı
exports.PDF={
title:row('Katalog ve teknik doküman','Catalogue and technical document','Каталог и техническая документация','الكتالوج والوثيقة الفنية','ক্যাটালগ ও কারিগরি নথি','Catalogue et fiche technique','Katalog dan dokumen teknis'),
general:row('Genel ürün kataloğu','General product catalogue','Общий каталог продукции','الكتالوج العام للمنتجات','সাধারণ পণ্য ক্যাটালগ','Catalogue général des produits','Katalog umum produk'),
download:row('PDF indir','Download PDF','Скачать PDF','تحميل PDF','PDF ডাউনলোড করুন','Télécharger le PDF','Unduh PDF'),
none:row('Dokümanı size e-posta veya WhatsApp ile gönderelim.','We can send you the document by email or WhatsApp.','Мы отправим вам документ по электронной почте или в WhatsApp.','يمكننا إرسال الوثيقة إليكم بالبريد الإلكتروني أو عبر واتساب.','নথিটি আমরা আপনাকে ইমেইল বা হোয়াটসঅ্যাপে পাঠাতে পারি।','Nous pouvons vous envoyer le document par e-mail ou WhatsApp.','Kami dapat mengirimkan dokumennya lewat email atau WhatsApp.'),
ask:row('Doküman isteyin','Request the document','Запросить документ','اطلب الوثيقة','নথি চেয়ে নিন','Demander le document','Minta dokumen')};
