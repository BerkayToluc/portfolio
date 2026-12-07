// Single source for the project list (home page) and the project detail pages.
// Add screenshots later by filling `images` with { src, alt:{tr,en}, cap:{tr,en} }.
window.PROJECTS = [
  {
    id: "mbt", letter: "M", color: "green",
    name: "MBT Finans Terminali",
    logo: "assets/logos/mbt.png",
    live: "https://berkay-exchange-app.onrender.com",
    repo: "https://github.com/BerkayToluc/doviz-projem",
    dates: { tr: "Şubat – Nisan 2026", en: "February – April 2026" },
    role: { tr: "Tasarım ve geliştirme, baştan sona tek başıma", en: "Design and development, end to end, on my own" },
    tagline: {
      tr: "Döviz, altın ve kripto varlıklarını anlık izleyen, portföy değerini güncel kurlarla hesaplayan finans platformu.",
      en: "A finance platform that tracks currencies, gold and crypto in real time and values a portfolio at current rates."
    },
    chips: ["Python", "Flask", "Supabase", "PostgreSQL", "Chart.js", "Bootstrap", "Render"],
    summary: {
      tr: "MBT Finans Terminali, döviz, altın ve kripto varlıklarının fiyatlarını tek ekranda canlı gösteren ve kullanıcının kendi portföyünün değerini güncel kurlarla hesaplayan bir web uygulaması. Veri toplamadan veritabanına, arayüzden yayına kadar her parçayı ben yazdım.",
      en: "MBT Finance Terminal is a web app that shows currency, gold and crypto prices live on one screen and values the user's own portfolio at current rates. I built every part of it, from data collection and the database to the interface and deployment."
    },
    sections: [
      { h: { tr: "Neler yaptım", en: "What I built" }, items: [
        { tr: "Canlı piyasa ekranı: döviz kurları, altın ve kripto fiyatları sürekli güncellenir. Veriler üç ayrı kaynaktan toplanır: kripto için Binance, döviz ve altın için Truncgil, emtia için CNBC.", en: "A live market screen: currency, gold and crypto prices update continuously. Data is collected from three sources: Binance for crypto, Truncgil for currencies and gold, and CNBC for commodities." },
        { tr: "Günlük değişim: her gece çalışan bir tetikleyici o günün açılış fiyatlarını veritabanına kaydeder, ekrandaki değişim bu açılış fiyatına göre hesaplanır.", en: "Daily change: a nightly trigger stores that day's opening prices in the database, and the change on screen is calculated against them." },
        { tr: "Portföy: kullanıcı kayıt olup varlıklarını ekler. Toplam değer ve kâr/zarar özeti güncel kurlarla hesaplanır, portföy geçmişi kaydedilir.", en: "Portfolio: users sign up and add their assets. The total value and the profit/loss summary are calculated at current rates, and the portfolio history is saved." },
        { tr: "Dağılım grafikleri: portföyün hangi varlıklardan oluştuğunu Chart.js ile etkileşimli grafiklerle gösterir.", en: "Distribution charts: Chart.js charts show, interactively, which assets the portfolio is made of." },
        { tr: "Açık ve koyu tema seçeneği.", en: "A light and a dark theme." }
      ]},
      { h: { tr: "Teknik yapı", en: "How it works" }, items: [
        { tr: "Backend Python ve Flask ile yazıldı. Ayrı bir arka plan döngüsü piyasa verisini yaklaşık 8 saniyede bir çeker (BeautifulSoup ve Requests).", en: "The backend is written in Python and Flask. A separate background loop fetches market data roughly every 8 seconds (BeautifulSoup and Requests)." },
        { tr: "Birden fazla sunucu işlemi aynı veriyi tekrar tekrar çekip birbirinin üzerine yazmasın diye ortak bir JSON önbelleği var. Önbellek geçici dosyaya yazılıp tek adımda yerine konur, böylece okuyan hiçbir zaman yarım veri görmez.", en: "A shared JSON cache stops several server processes from fetching the same data and overwriting each other. The cache is written to a temporary file and swapped in with a single step, so a reader never sees half-written data." },
        { tr: "Kullanıcı kaydı, giriş, günlük açılış fiyatları ve portföy geçmişi Supabase (PostgreSQL) üzerinde tutulur.", en: "User sign-up, login, daily opening prices and the portfolio history live in Supabase (PostgreSQL)." },
        { tr: "Arayüz HTML5, CSS3, Bootstrap 5 ve Chart.js ile yazıldı; uygulama Render üzerinde yayında.", en: "The interface uses HTML5, CSS3, Bootstrap 5 and Chart.js; the app is deployed on Render." }
      ]}
    ],
    images: [
      { src: "assets/shots/mbt-anasayfa.png", alt: { tr: "MBT Finans Terminali ana sayfası, koyu tema", en: "MBT Finans Terminali home page, dark theme" }, cap: { tr: "Ana sayfa: kayan fiyat şeridi, portföy özeti, ekonomik takvim ve piyasa haberleri", en: "Home: price ticker, portfolio summary, economic calendar and market news" } },
      { src: "assets/shots/mbt-doviz.png", alt: { tr: "Döviz sayfası: çevirici ve canlı kurlar", en: "Currency page: converter and live rates" }, cap: { tr: "Döviz: TL çevirici, çapraz kur ve canlı kur listesi", en: "Currencies: TRY converter, cross rates and live rate list" } },
      { src: "assets/shots/mbt-emtia.png", alt: { tr: "Emtia sayfası, açık tema", en: "Commodities page, light theme" }, cap: { tr: "Emtia: altın türleri, gümüş, petrol ve bakır; açık tema", en: "Commodities: gold types, silver, oil and copper; light theme" } },
      { src: "assets/shots/mbt-kripto.png", alt: { tr: "Kripto sayfası, açık tema", en: "Crypto page, light theme" }, cap: { tr: "Kripto: çevirici, USDT bazlı fiyatlar ve canlı grafik", en: "Crypto: converter, USDT prices and live chart" } },
      { src: "assets/shots/mbt-portfoy.png", alt: { tr: "Portföy sayfası: dağılım, gelişim grafiği ve son işlemler", en: "Portfolio page: allocation, performance chart and recent transactions" }, cap: { tr: "Portföy: varlık dağılımı, değer gelişimi grafiği ve son işlemler", en: "Portfolio: asset allocation, value chart and recent transactions" } }
    ]
  },
  {
    id: "novera", letter: "N", color: "amber",
    name: "Novera Mobility",
    logo: "assets/logos/novera.svg",
    live: "https://novera-mobility.vercel.app",
    repo: "https://github.com/BerkayToluc/Novera-Mobility",
    dates: { tr: "Ekim – Kasım 2026", en: "October – November 2026" },
    role: { tr: "İki kişilik ekip: backend ben, ön yüz ekip arkadaşım", en: "Team of two: I built the backend, my teammate the front end" },
    tagline: {
      tr: "Kurgusal bir araç kiralama şirketi için iki kişilik ekiple kurduğumuz, Türkçe ve İngilizce web sitesi ve rezervasyon sistemi.",
      en: "A bilingual (Turkish/English) website and booking system for a fictional car rental company, built by a team of two."
    },
    chips: ["Node.js", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "Swagger", "Jest", "GitHub Actions"],
    summary: {
      tr: "Novera Mobility, 2012'de kurulmuş kurgusal bir bireysel ve kurumsal araç kiralama şirketi için yaptığımız bir öğrenme projesi. İki kişilik ekipte, gerçek bir yazılım ekibi gibi çalıştık: işler GitHub issue olarak tutuldu, her iş kendi dalında geliştirildi ve diğer kişinin incelemesinden geçmeden birleştirilmedi. Backend'i ben yazdım, ön yüzü ekip arkadaşım.",
      en: "Novera Mobility is a learning project for a fictional individual and corporate car rental company founded in 2012. We worked like a real software team of two: tasks were tracked as GitHub issues, each was built on its own branch, and nothing was merged without the other person's review. I wrote the backend and my teammate wrote the front end."
    },
    sections: [
      { h: { tr: "Neler yaptık", en: "What we built" }, items: [
        { tr: "Bireysel kiralama akışı: bayi ve tarih seçimi, uygun araçların filtrelenerek listelenmesi, seçilen aracın 15 dakika tutulması, ek hizmet, kampanya kodu ve puanla birlikte KDV dahil özet. Çakışan tarihlerde aynı araç iki kez rezerve edilemez.", en: "Individual rental flow: choosing a branch and dates, a filtered list of available cars, a 15-minute hold on the chosen car, and a summary with extras, promo code and points, VAT included. The same car cannot be booked twice for overlapping dates." },
        { tr: "Hesap sistemi: e-posta ile kayıt, Google ile giriş, e-posta ile şifre sıfırlama, rezervasyonlarım, sadakat puanı ve çoklu para birimi.", en: "Accounts: email sign-up, Google sign-in, password reset by email, my bookings, loyalty points and multiple currencies." },
        { tr: "Kurumsal taraf: şirketler için teklif talep formu ve kurumsal hesaplar. Kurumsal müşteriye özel Filom paneli, filodaki araçları, sözleşmeleri, faturaları ve masrafları tek ekranda gösterir.", en: "Corporate side: a quote request form and corporate accounts. A dedicated Filom panel shows a corporate customer's fleet, contracts, invoices and expenses on one screen." },
        { tr: "Yönetim paneli: kampanya kodları, bayiler, araç modelleri, araçlar, rezervasyonlar, teklif talepleri ve kullanıcılar buradan yönetilir. Kimin neyi ne zaman değiştirdiğini gösteren bir işlem kaydı da var.", en: "Admin panel: promo codes, branches, car models, cars, bookings, quote requests and users are managed here, with an audit log of who changed what and when." },
        { tr: "Türkçe ve İngilizce arayüz, açık ve koyu tema, çerez onayı ve KVKK metinleri.", en: "Turkish and English interface, light and dark themes, cookie consent and privacy notices." }
      ]},
      { h: { tr: "Teknik yapı", en: "How it works" }, items: [
        { tr: "Tek depoda iki uygulama (pnpm monorepo): Next.js 16, TypeScript ve Tailwind ile yazılmış web uygulaması ve NestJS (Node.js) ile yazılmış REST API.", en: "Two apps in one repository (a pnpm monorepo): a web app in Next.js 16, TypeScript and Tailwind, and a REST API in NestJS (Node.js)." },
        { tr: "Veritabanı PostgreSQL, erişim Prisma ile. API'ler Swagger/OpenAPI ile belgelendi; arayüz bu sözleşmeye göre yazıldığı için iki taraf birbirini beklemeden çalışabildi.", en: "PostgreSQL as the database, accessed with Prisma. The APIs are documented with Swagger/OpenAPI; the front end is written against that contract, so both of us could work without waiting for each other." },
        { tr: "Kimlik doğrulama: e-posta ve parola ile Google girişi. Yönetici hesabı siteden açılamaz, komut satırından oluşturulur.", en: "Authentication: email and password plus Google sign-in. Admin accounts cannot be created from the site; they are made from the command line." },
        { tr: "API testleri Jest, web testleri Vitest ile; GitHub Actions her değişiklikte lint, tip kontrolü, test, derleme ve uçtan uca (Playwright) testleri çalıştırır, kod güvenliği için CodeQL taraması da var.", en: "API tests use Jest and web tests use Vitest; GitHub Actions runs lint, type checks, tests, the build and end-to-end (Playwright) tests on every change, and CodeQL scans the code for security issues." },
        { tr: "Yayın: web Vercel'de, API Google Cloud Run'da, veritabanı Neon'da; e-postalar Resend ile gönderilir.", en: "Deployment: the web app on Vercel, the API on Google Cloud Run, the database on Neon; emails are sent with Resend." }
      ]}
    ],
    images: [
      { src: "assets/shots/nv-anasayfa.png", alt: { tr: "Novera Mobility ana sayfası", en: "Novera Mobility home page" }, cap: { tr: "Ana sayfa: kampanya şeridi ve araç kiralama girişi", en: "Home: campaign banner and the entry to car rental" } },
      { src: "assets/shots/nv-rezervasyon.png", alt: { tr: "Rezervasyon özeti sayfası", en: "Reservation summary page" }, cap: { tr: "Rezervasyon özeti: araç tutma süresi, fiyat özeti, puanla ödeme ve kampanya kodu", en: "Reservation summary: vehicle hold timer, price summary, paying with points and a promo code" } },
      { src: "assets/shots/nv-hesap.png", alt: { tr: "Müşteri hesap sayfası, e-posta gizlenmiş", en: "Customer account page, email hidden" }, cap: { tr: "Müşteri hesabı: rezervasyonlar, puanlar, ayarlar (e-posta gizlendi)", en: "Customer account: reservations, points and settings (email hidden)" } },
      { src: "assets/shots/nv-bayiler.png", alt: { tr: "Yönetim paneli bayiler listesi", en: "Admin panel dealer list" }, cap: { tr: "Yönetim paneli: bayiler, araç modelleri, rezervasyonlar, faturalar ve daha fazlası", en: "Admin panel: dealers, vehicle models, reservations, invoices and more" } },
      { src: "assets/shots/nv-filo.png", alt: { tr: "Kurumsal filo araçları sayfası", en: "Corporate fleet vehicles page" }, cap: { tr: "Kurumsal filo: araçlar, personel, zimmet, canlı takip ve raporlar", en: "Corporate fleet: vehicles, staff, assignments, live tracking and reports" } }
    ]
  },
  {
    id: "psikolog", letter: "P", color: "blue",
    name: "Psikolog Web Platformu",
    logo: "assets/logos/clinic.png",
    live: "https://psikologgokcesakli.com",
    repo: "https://github.com/BerkayToluc/klinik-admin-panel",
    dates: { tr: "Nisan – Mayıs 2026", en: "April – May 2026" },
    role: { tr: "Gerçek bir müşteri için, baştan sona tek başıma", en: "For a real client, end to end, on my own" },
    tagline: {
      tr: "ABD'de hizmet veren bir klinik psikolog için online formlar, klinik ölçekler ve randevu modülü olan kurumsal site ve yönetim paneli.",
      en: "A corporate site and admin panel for a clinical psychologist serving clients in the US, with online forms, clinical scales and an appointment module."
    },
    chips: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "next-intl", "Calendly API", "Vercel"],
    summary: {
      tr: "ABD'de hizmet veren bir klinik psikolog için sıfırdan tasarlayıp geliştirdiğim kurumsal web sitesi, içerik yönetim paneli ve randevu sistemi. Site canlıda. Çevik bir yaklaşımla ve yapay zekâ destekli geliştirme araçlarıyla hızlıca yayına aldım.",
      en: "A corporate website, content admin panel and appointment system that I designed and built from scratch for a clinical psychologist serving clients in the US. It is live. I shipped it quickly with an agile approach and AI-assisted development tools."
    },
    sections: [
      { h: { tr: "Neler yaptım", en: "What I built" }, items: [
        { tr: "Çift dilli site: tüm sayfalar Türkçe ve İngilizce olarak çalışır.", en: "A bilingual site: every page works in Turkish and in English." },
        { tr: "Saat dilimi uyumlu randevu: danışan ABD'de de Türkiye'de de olabilir. Calendly entegrasyonu saat dilimi farkını otomatik hesaplar, danışan kendi saatiyle randevu seçer.", en: "Time-zone-aware appointments: a client may be in the US or in Turkey. The Calendly integration works out the time zone difference automatically, so clients pick a slot in their own local time." },
        { tr: "Klinik ölçekler ve formlar: danışanın online doldurabildiği psikolojik testler ve PDF bilgi formları.", en: "Clinical scales and forms: psychological tests and PDF information forms that clients can complete online." },
        { tr: "Yönetim paneli: psikolog, sitedeki içeriği koda dokunmadan güncelleyebiliyor. Panele Supabase kimlik doğrulaması ile giriş yapılıyor.", en: "Admin panel: the psychologist can update the site's content without touching code. The panel is protected by Supabase authentication." },
        { tr: "Mobil, tablet ve masaüstünde uyumlu, sade ve sakin bir arayüz.", en: "A calm, minimal interface that adapts to mobile, tablet and desktop." }
      ]},
      { h: { tr: "Teknik yapı", en: "How it works" }, items: [
        { tr: "Next.js (App Router), React ve TypeScript; stil için Tailwind CSS, ikonlar için Lucide.", en: "Next.js (App Router), React and TypeScript; Tailwind CSS for styling and Lucide for icons." },
        { tr: "Çok dillilik için next-intl, veri ve kimlik doğrulama için Supabase (PostgreSQL ve Auth).", en: "next-intl for multiple languages, Supabase (PostgreSQL and Auth) for data and authentication." },
        { tr: "Randevu için Calendly API; yayın ve sürekli dağıtım (CI/CD) Vercel ile.", en: "The Calendly API for appointments; deployment and continuous delivery (CI/CD) with Vercel." }
      ]}
    ],
    images: [
      { src: "assets/shots/psk-anasayfa.webp", alt: { tr: "Klinik psikolog sitesinin ana sayfası", en: "Home page of the clinical psychologist's website" }, cap: { tr: "Ana sayfa: karşılama bölümü, Türkçe/İngilizce dil seçimi ve randevu çağrısı", en: "Home: hero section, Turkish/English switch and booking call to action" } },
      { src: "assets/shots/psk-hizmetler.png", alt: { tr: "Hizmetler ve uzmanlık alanları bölümü", en: "Services and areas of expertise section" }, cap: { tr: "Hizmetler ve uzmanlık alanları", en: "Services and areas of expertise" } },
      { src: "assets/shots/psk-iletisim.png", alt: { tr: "İletişim bilgileri ve Calendly randevu takvimi", en: "Contact details and Calendly booking calendar" }, cap: { tr: "İletişim ve randevu: onay kutuları ve Calendly takvimi", en: "Contact and booking: consent checkboxes and Calendly calendar" } },
      { src: "assets/shots/psk-formlar.png", alt: { tr: "Bilgilendirme formları sayfası", en: "Information forms page" }, cap: { tr: "Bilgilendirme formları: aranabilir, indirilebilir liste", en: "Information forms: a searchable, downloadable list" } },
      { src: "assets/shots/psk-olcek.png", alt: { tr: "Beck Depresyon Envanteri çevrimiçi ölçek sayfası", en: "Online Beck Depression Inventory page" }, cap: { tr: "Çevrimiçi ölçek: soru soru ilerleme çubuğuyla doldurma", en: "Online scale: answered question by question with a progress bar" } },
      { src: "assets/shots/psk-panel.png", alt: { tr: "Yönetim paneli, danışan isimleri gizlenmiş", en: "Admin panel with client names hidden" }, cap: { tr: "Yönetim paneli: özet kartları ve son doldurulan ölçekler (danışan isimleri gizlendi)", en: "Admin panel: summary cards and latest completed scales (client names hidden)" } }
    ]
  },
  {
    id: "euts", letter: "E", color: "green",
    name: "EÜTS Yönetim Paneli",
    logo: "",
    live: "",
    repo: "https://github.com/BerkayToluc/EUTS-Yonetim-Paneli",
    dates: { tr: "Haziran – Temmuz 2026", en: "June – July 2026" },
    role: { tr: "Staj projesi: veritabanından arayüze full-stack geliştirme", en: "Internship project: full-stack development from database to interface" },
    tagline: {
      tr: "Toplu taşıma araçlarının günlük biniş, hasılat ve hat performansını izleyen, raporlayan yönetim paneli.",
      en: "An admin panel that tracks and reports daily boardings, revenue and line performance for public transport vehicles."
    },
    chips: ["ASP.NET Core", "React", "SQL Server", "Dapper", "Tailwind", "Recharts", "JWT"],
    summary: {
      tr: "EÜTS (Elektronik Ücret Toplama Sistemi) Yönetim Paneli, Asis Elektronik ve Bilişim Sistemleri'ndeki Veritabanı Sistemleri biriminde stajım sırasında geliştirdiğim full-stack bir uygulama. Toplu taşıma araçlarının günlük biniş, hasılat ve hat performansını tek ekrandan izlemeyi, yönetmeyi ve rapor olarak dışa aktarmayı sağlıyor.",
      en: "The EÜTS (Electronic Fare Collection System) Admin Panel is a full-stack application I built during my internship in the Database Systems unit at Asis Elektronik ve Bilişim Sistemleri. It lets you monitor and manage daily boardings, revenue and line performance for public transport vehicles from one screen, and export them as reports."
    },
    sections: [
      { h: { tr: "Neler yaptım", en: "What I built" }, items: [
        { tr: "Dashboard: günlük toplam biniş ve gelir kartları ile saatlik yoğunluğu gösteren grafik.", en: "Dashboard: cards for total daily boardings and revenue, and a chart of hourly passenger load." },
        { tr: "Hat yönetimi: hatları listeleme, ekleme, düzenleme ve silme. Her hattın günlük biniş ve gelirini gösteren liste ile hat detay sayfası.", en: "Line management: list, add, edit and delete lines, with a list showing each line's daily boardings and revenue, and a detail page per line." },
        { tr: "Araç yönetimi: araçları plakaya ve bağlı oldukları hatta göre listeleme, yeni araç ekleme ve silme; araç başına günlük yolcu ve hasılat.", en: "Vehicle management: list vehicles by plate and assigned line, add and delete vehicles, with daily passengers and revenue per vehicle." },
        { tr: "Kart sorgulama: kart numarası ile kartın son 20 kullanımı (zaman, ücret, kart tipi, hat, plaka).", en: "Card lookup: enter a card number to see its last 20 uses (time, fare, card type, line, plate)." },
        { tr: "Kurumsal raporlama: günlük hat performans raporunu tek tıkla Excel ve PDF olarak indirme.", en: "Corporate reporting: download the daily line performance report as Excel or PDF in one click." },
        { tr: "Yönetici girişi: JWT tabanlı oturum; giriş yapılmadan panel sayfalarına erişilemez.", en: "Admin login: a JWT-based session; the panel pages are not reachable without signing in." }
      ]},
      { h: { tr: "Teknik yapı", en: "How it works" }, items: [
        { tr: "Backend, C# ASP.NET Core Web API ve Dapper ile; Dashboard ve performans raporu SQL Server'daki saklı yordamlardan (stored procedure) beslenir, diğer uçlar parametreli sorgular kullanır.", en: "The backend is a C# ASP.NET Core Web API with Dapper. The dashboard and performance report are fed by SQL Server stored procedures; the other endpoints use parameterized queries." },
        { tr: "REST uçları: dashboard, hatlar (listeleme, detay, performans raporu, ekleme, güncelleme, silme), araçlar ve kart geçmişi.", en: "REST endpoints: dashboard, lines (list, detail, performance report, create, update, delete), vehicles and card history." },
        { tr: "Veritabanı Microsoft SQL Server: biniş, hat, araç ve kart tipi tabloları ilişkili. Test ortamı için araçları hatlara bağlayıp örnek biniş verisi üreten bir SQL simülasyon betiği ve veritabanı yedeği depoda.", en: "The database is Microsoft SQL Server with related tables for boardings, lines, vehicles and card types. The repository includes a SQL simulation script that assigns vehicles to lines and generates sample boardings for testing, plus a database backup." },
        { tr: "Ön yüz React 19, Vite ve Tailwind 4; grafikler Recharts, dışa aktarma SheetJS (Excel) ve jsPDF ile; sayfa yönlendirme ve korumalı rotalar React Router ile.", en: "The front end uses React 19, Vite and Tailwind 4; charts use Recharts, exports use SheetJS (Excel) and jsPDF, and routing with protected routes uses React Router." }
      ]}
    ],
    images: [
      { src: "assets/shots/euts-dashboard.png", alt: { tr: "EÜTS paneli sistem özeti", en: "EÜTS panel system overview" }, cap: { tr: "Sistem özeti: günlük biniş ve gelir, en yoğun hat, pik saat ve gün içi yolcu yoğunluğu grafiği", en: "System overview: daily boardings and revenue, busiest line, peak hour and an intraday passenger chart" } },
      { src: "assets/shots/euts-hatlar.png", alt: { tr: "Hat listesi", en: "Line list" }, cap: { tr: "Hat listesi: günlük biniş ve hasılat, düzenleme/silme, Excel ve PDF indirme", en: "Line list: daily boardings and revenue, edit/delete, Excel and PDF export" } },
      { src: "assets/shots/euts-hat-detay.png", alt: { tr: "Hat detay sayfası", en: "Line detail page" }, cap: { tr: "Hat detayı: saatlik biniş yoğunluğu, tahsis edilen araçlar ve güzergah durakları", en: "Line detail: hourly boarding load, assigned vehicles and route stops" } },
      { src: "assets/shots/euts-araclar.png", alt: { tr: "Araç takibi sayfası", en: "Vehicle tracking page" }, cap: { tr: "Araç takibi: plaka, hat, günlük yolcu ve hasılat", en: "Vehicle tracking: plate, line, daily passengers and revenue" } },
      { src: "assets/shots/euts-kart.png", alt: { tr: "Kart arama sayfası", en: "Card lookup page" }, cap: { tr: "Kart arama: kart bilgisi ve son biniş hareketleri", en: "Card lookup: card details and recent boardings" } },
      { src: "assets/shots/euts-giris.png", alt: { tr: "Yönetici giriş ekranı", en: "Admin login screen" }, cap: { tr: "Yönetici girişi", en: "Admin login" } }
    ]
  },
  {
    id: "transit", letter: "S", color: "red",
    name: "SmartTransit",
    logo: "assets/logos/transit.svg",
    live: "https://smart-transit-alpha.vercel.app",
    repo: "https://github.com/BerkayToluc/smart-transit",
    dates: { tr: "Eylül – Aralık 2026", en: "September – December 2026" },
    role: { tr: "Rota motoru, veri hattı, API ve arayüz", en: "Routing engine, data pipeline, API and interface" },
    tagline: {
      tr: "İstanbul'da metro, tramvay, Marmaray, vapur, metrobüs ve otobüsü tek aramada birleştiren aktarmalı rota planlayıcı.",
      en: "A multimodal journey planner for Istanbul that combines metro, tram, Marmaray, ferry, metrobus and bus in a single search."
    },
    chips: ["FastAPI", "RAPTOR", "SQLAlchemy", "PostgreSQL", "GTFS ETL", "Next.js", "Google Maps API", "pytest"],
    summary: {
      tr: "SmartTransit, \"İstanbul'da nasıl giderim?\" sorusunun cevabı. Başlangıç ve varış noktasını giriyorsun; metro, tramvay, füniküler, Marmaray, vapur, metrobüs ve otobüsü birleştiren aktarmalı rota seçenekleri çıkıyor. İlk fikir otobüs takibiydi; proje zamanla kendi rota motoruna sahip bir planlayıcıya dönüştü.",
      en: "SmartTransit answers \"how do I get there in Istanbul?\". You enter a start and a destination and get journey options that combine metro, tram, funicular, Marmaray, ferry, metrobus and bus. It began as a bus tracker and grew into a planner with its own routing engine."
    },
    sections: [
      { h: { tr: "Neler yaptım", en: "What I built" }, items: [
        { tr: "Aktarmalı rota planlama: altı ulaşım modu tek aramada. Kalkış ya da varış saati, \"en hızlı / az aktarma / az yürüme\" tercihleri.", en: "Multimodal route planning: six transport modes in one search, with a chosen departure or arrival time and \"fastest / fewest transfers / least walking\" preferences." },
        { tr: "Zaman şeridi: her seçenek süresiyle orantılı renkli bir şerit olarak gösterilir, hangisinin daha kısa olduğu bir bakışta anlaşılır.", en: "Time strip: each option is drawn as a colored strip proportional to its duration, so you see at a glance which is shorter." },
        { tr: "Adım adım yol tarifi: hangi duraktan binileceği, kaç durak gidileceği, nerede inileceği ve yürüme süreleri. Yenikapı, Üsküdar, Kadıköy gibi noktalarda gerçekçi yürüme aktarmaları var.", en: "Step-by-step directions: where to board, how many stops, where to get off, and walking times, with realistic walking transfers at places like Yenikapı, Üsküdar and Kadıköy." },
        { tr: "Durak sayfaları ve yaklaşan seferler, İETT hat duyuruları, resmî tatillerde Pazar tarifesi.", en: "Stop pages with upcoming departures, İETT line announcements, and the Sunday timetable on public holidays." },
        { tr: "Arayüz: Türkçe/İngilizce, açık/koyu tema, telefonda sürüklenebilir alt çekmece, ana ekrana eklenebilir uygulama (PWA) ve klavyeyle gezinme.", en: "Interface: Turkish/English, light/dark themes, a draggable bottom sheet on phones, an installable app (PWA) and keyboard navigation." },
        { tr: "Canlı otobüs konumu: İETT servisiyle otobüslerin anlık konumu, durağa kaç dakika kaldığı ve gecikme gösterilir. Bu özellik kodda tamamen var ve yerelde çalışıyor; ancak yayındaki sitede kapalı, çünkü İETT servisi yurt dışı bulut sunucularından gelen bağlantıları kabul etmiyor.", en: "Live bus positions: the İETT service provides each bus's live position, how many minutes until it reaches a stop, and delay. The feature is fully implemented and works locally, but it is switched off on the live site because the İETT service does not accept connections from cloud servers abroad." }
      ]},
      { h: { tr: "Teknik yapı", en: "How it works" }, items: [
        { tr: "Rota motoru saf Python ile yazılmış RAPTOR algoritması. Duraklar, seferler ve yürüme aktarmaları bellekte bir grafta tutulur; bir sorgu yaklaşık bir saniyede cevaplanır.", en: "The routing engine is the RAPTOR algorithm written in pure Python. Stops, trips and walking transfers are kept in an in-memory graph, and a query is answered in about a second." },
        { tr: "Veri hattı (ETL): İBB Açık Veri Portalı'ndaki İETT GTFS verisini (150 binin üzerinde sefer) okur, bozuk karakterleri düzeltir, Marmaray, vapur ve bazı metro hatları gibi elle tanımlı tarifeleri GTFS biçimine çevirir ve aktarma noktalarını üretir.", en: "The data pipeline (ETL) reads İETT GTFS data from the İBB Open Data Portal (over 150,000 trips), fixes broken characters, converts hand-defined timetables such as Marmaray, ferries and some metro lines into GTFS, and generates transfer points." },
        { tr: "Backend FastAPI, SQLAlchemy ve PostgreSQL (Neon) ile; hız sınırı, CORS ve yönetici anahtarı var. Ön yüz Next.js 16, React 19 ve Tailwind 4, harita Google Maps.", en: "The backend uses FastAPI, SQLAlchemy and PostgreSQL (Neon), with rate limiting, CORS and an admin key. The front end uses Next.js 16, React 19 and Tailwind 4, and the map is Google Maps." },
        { tr: "Dayanıklılık: dış servis çağrılarında zaman aşımı, sınırlı yeniden deneme, hata önbelleği ve devre kesici. Canlı servis çökse de rota planı çalışmaya devam eder.", en: "Resilience: timeouts, limited retries, an error cache and a circuit breaker around external calls. Route planning keeps working even when the live service is down." },
        { tr: "Kalite: 497 backend ve 25 ön yüz testi, 12 gerçek İstanbul rotasıyla altın rota testleri ve her değişiklikte çalışan GitHub Actions CI.", en: "Quality: 497 backend and 25 front-end tests, golden-route tests against 12 real Istanbul routes, and GitHub Actions CI on every change." },
        { tr: "Yayın: ön yüz Vercel'de, arka uç Google Cloud Run'da; veritabanı Neon'da.", en: "Deployment: the front end on Vercel, the backend on Google Cloud Run, and the database on Neon." }
      ]}
    ],
    images: [
      { src: "assets/shots/st-rota.webp", alt: { tr: "SmartTransit rota sonuçları, açık tema", en: "SmartTransit route results, light theme" }, cap: { tr: "Rota planı: kalkış/varış, zamanlama ve tercihler, ulaşım türü seçimi, süre şeritli sonuçlar (açık tema)", en: "Route planner: origin/destination, timing and preferences, transport mode filter and results with a time strip (light theme)" } },
      { src: "assets/shots/st-secenekler.webp", alt: { tr: "Aktarma tercihleriyle rota seçenekleri, koyu tema", en: "Route options with transfer preference, dark theme" }, cap: { tr: "Seçenekler: \"az aktarma\" tercihi, vapur ve otobüs birleşimi, süre şeritleri (koyu tema)", en: "Options: the \"fewest transfers\" preference, ferry plus bus combinations, time strips (dark theme)" } },
      { src: "assets/shots/st-adimlar.webp", alt: { tr: "Adım adım yol tarifi", en: "Step-by-step directions" }, cap: { tr: "Adım adım tarif: yürüme, bekleme, duraklar ve aktarmalar", en: "Step-by-step directions: walking, waiting, stops and transfers" } },
      { src: "assets/shots/st-canli-liste.webp", alt: { tr: "Canlı otobüsler listesi", en: "Live buses list" }, cap: { tr: "Canlı otobüsler: binilecek hatların durağa kalan süresi (yerelde çalışan katman)", en: "Live buses: minutes until the lines you board reach the stop (the layer that runs locally)" } },
      { src: "assets/shots/st-canli-harita.webp", alt: { tr: "Haritada canlı otobüs konumları", en: "Live bus positions on the map" }, cap: { tr: "Haritada canlı otobüs konumları ve durağa kalan süre (yerelde çalışan katman)", en: "Live bus positions on the map and time to the stop (the layer that runs locally)" } },
      { src: "assets/shots/st-durak.webp", alt: { tr: "Duraktan geçen hatlar ve yaklaşan araçlar", en: "Lines through a stop and approaching vehicles" }, cap: { tr: "Durak görünümü: duraktan geçen hatlar, yaklaşan araçlar ve kalan süreler (yerelde çalışan katman)", en: "Stop view: lines through the stop, approaching vehicles and minutes remaining (the layer that runs locally)" } }
    ]
  }
];
