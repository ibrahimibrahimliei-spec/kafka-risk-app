/* Kafka Signals · 3 dil (AZ / TR / EN). Səhifə azərbaycanca yazılıb; bu fayl görünən mətni seçilmiş dilə çevirir.
   Dil sırası: ?lang= → əvvəlki seçim → türkcə telefon → az. {} = dəyişən hissə (rəqəm və s.), {2} = 2-ci dəyişən. */
(function () {
  var LANGS = ['az', 'tr', 'en'];
  function pick() {
    var q = new URLSearchParams(location.search).get('lang'), s = null, n = '';
    try { s = localStorage.getItem('kafka_lang'); } catch (e) {}
    try { n = (window.Telegram && Telegram.WebApp.initDataUnsafe.user || {}).language_code || navigator.language || ''; } catch (e) {}
    if (LANGS.indexOf(q) >= 0) { save(q); return q; }
    if (LANGS.indexOf(s) >= 0) return s;
    return /^tr/i.test(n) ? 'tr' : 'az';
  }
  function save(l) { try { localStorage.setItem('kafka_lang', l); } catch (e) {} }

  var FLAGS = {
    az: '<svg viewBox="0 0 30 20"><path fill="#00b5e2" d="M0 0h30v7H0z"/><path fill="#ef3340" d="M0 6.67h30v6.67H0z"/><path fill="#509e2f" d="M0 13.33h30V20H0z"/><circle cx="14.4" cy="10" r="2.6" fill="#fff"/><circle cx="15.2" cy="10" r="2.1" fill="#ef3340"/><path fill="#fff" d="M17.6 8.5l.4 1 1-.4-.4 1 1 .4-1 .4.4 1-1-.4-.4 1-.4-1-1 .4.4-1-1-.4 1-.4-.4-1 1 .4z"/></svg>',
    tr: '<svg viewBox="0 0 30 20"><path fill="#e30a17" d="M0 0h30v20H0z"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/><path fill="#fff" d="M19.9 10l-4.1 1.35 2.5-3.5v4.3l-2.5-3.5z"/></svg>',
    en: '<svg viewBox="0 0 30 20"><path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#c8102e" stroke-width="1.6" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/></svg>'
  };
  var NAMES = { az: 'Azərbaycanca', tr: 'Türkçe', en: 'English' };

  /* [azərbaycanca, türkcə, ingiliscə] */
  var D = window.KAFKA_DICT || [
    ['Kafka Signals · Risk, Likvidasiya, Kompaund & Nəticələr', 'Kafka Signals · Risk, Likidasyon, Bileşik & Sonuçlar', 'Kafka Signals · Risk, Liquidation, Compounding & Results'],
    ['KAFKA RISK ALƏTLƏRİ', 'KAFKA RİSK ARAÇLARI', 'KAFKA RISK TOOLS'],
    ['Hiss yoxdur. Yalnız data, risk və səbir.', 'His yok. Yalnızca veri, risk ve sabır.', 'No emotions. Only data, risk and patience.'],
    ['"Hiss yoxdur. Yalnız data, risk və səbir."', '"His yok. Yalnızca veri, risk ve sabır."', '"No emotions. Only data, risk and patience."'],
    ['· Maliyyə məsləhəti deyil, riyazi risk alətidir.', '· Finansal tavsiye değil, matematiksel bir risk aracıdır.', '· Not financial advice, a mathematical risk tool.'],
    ['🧮 Risk & Mövqe', '🧮 Risk & Pozisyon', '🧮 Risk & Position'],
    ['📉 İtkini Bərpa', '📉 Kaybı Telafi', '📉 Loss Recovery'],
    ['📈 Kompaund', '📈 Bileşik', '📈 Compounding'],
    ['📊 Açıq Nəticələr & Arxiv', '📊 Açık Sonuçlar & Arşiv', '📊 Open Results & Archive'],
    /* 1 risk */
    ['Əməliyyat Parametrləri', 'İşlem Parametreleri', 'Trade Parameters'],
    ['Isolated Rejim', 'Isolated Mod', 'Isolated Mode'],
    ['Balans (USDT)', 'Bakiye (USDT)', 'Balance (USDT)'],
    ['Giriş Qiyməti (USDT)', 'Giriş Fiyatı (USDT)', 'Entry Price (USDT)'],
    ['Qiymət', 'Fiyat', 'Price'],
    ['Leverage (Tövsiyə: 2x)', 'Kaldıraç (Öneri: 2x)', 'Leverage (Suggested: 2x)'],
    ['Hədəf (R nisbəti)', 'Hedef (R oranı)', 'Target (R ratio)'],
    ['Hesablanmış Nəticə', 'Hesaplanan Sonuç', 'Calculated Result'],
    ['✅ Likvidasiya stopdan uzaqdadır.', '✅ Likidasyon stoptan uzakta.', '✅ Liquidation is far from the stop.'],
    ['Mövqe Ölçüsü (Notional)', 'Pozisyon Boyutu (Notional)', 'Position Size (Notional)'],
    ['{} ədəd', '{} adet', '{} units'],
    ['Lazımi Marja (Isolated)', 'Gerekli Marjin (Isolated)', 'Required Margin (Isolated)'],
    ['Balansın {}%-i', 'Bakiyenin %{} kadarı', '{}% of balance'],
    ['Stop Qiyməti (−1R)', 'Stop Fiyatı (−1R)', 'Stop Price (−1R)'],
    ['Hədəf Qiyməti ({})', 'Hedef Fiyatı ({})', 'Target Price ({})'],
    ['Qazanc: {}', 'Kazanç: {}', 'Profit: {}'],
    ['📋 Order Xülasəsini Kopyala', '📋 Emir Özetini Kopyala', '📋 Copy Order Summary'],
    ['✅ Kopyalandı!', '✅ Kopyalandı!', '✅ Copied!'],
    ['⚠️ SHORT üçün stop qiyməti girişdən YUXARI olmalıdır.', '⚠️ SHORT için stop fiyatı girişin ÜZERİNDE olmalıdır.', '⚠️ For a SHORT the stop price must be ABOVE the entry.'],
    ['⚠️ LONG üçün stop qiyməti girişdən AŞAĞI olmalıdır.', '⚠️ LONG için stop fiyatı girişin ALTINDA olmalıdır.', '⚠️ For a LONG the stop price must be BELOW the entry.'],
    ['🚨 Lazımi marja (${}) balansını (${}) aşır! Riski azalt və ya stop məsafəsini yoxla.', '🚨 Gerekli marjin (${}) bakiyeni (${}) aşıyor! Riski azalt veya stop mesafesini kontrol et.', '🚨 The required margin (${}) exceeds your balance (${})! Lower the risk or check the stop distance.'],
    ['🚨 TƏHLÜKƏ: Isolated {}x likvidasiyası ({}) stopdan ({}) ƏVVƏL vurulur! Leverage-i azalt.', '🚨 TEHLİKE: Isolated {}x likidasyonu ({}) stoptan ({}) ÖNCE tetiklenir! Kaldıracı düşür.', '🚨 DANGER: Isolated {}x liquidation ({}) hits BEFORE the stop ({})! Lower the leverage.'],
    ['✅ Təhlükəsiz: Isolated {}x likvidasiyası ({}) stopdan {}% uzaqdadır.', '✅ Güvenli: Isolated {}x likidasyonu ({}) stoptan %{} uzakta.', '✅ Safe: Isolated {}x liquidation ({}) is {}% away from the stop.'],
    ['⚠️ Yüksək leverage ({}x): Kafka standartı 2x Isolated və maks 1% riskdir.', '⚠️ Yüksek kaldıraç ({}x): Kafka standardı 2x Isolated ve en fazla %1 risktir.', '⚠️ High leverage ({}x): the Kafka standard is 2x Isolated and 1% risk at most.'],
    ['⚠️ Yüksək risk ({}%): Ardıcıl 5 stopda balansın {}%-i gedər. Tövsiyə: 1%.', '⚠️ Yüksek risk (%{}): Üst üste 5 stopta bakiyenin %{} kadarı gider. Öneri: %1.', '⚠️ High risk ({}%): 5 stops in a row take {}% of the balance. Suggested: 1%.'],
    ['GİRİŞ', 'GİRİŞ', 'ENTRY'], ['LİQ', 'LİK', 'LIQ'],
    ['🕯 KAFKA ORDER XÜLASƏSİ ({})', '🕯 KAFKA EMİR ÖZETİ ({})', '🕯 KAFKA ORDER SUMMARY ({})'],
    ['Giriş: {}', 'Giriş: {}', 'Entry: {}'],
    ['Stop (bağlanış): {}', 'Stop (kapanış): {}', 'Stop (close): {}'],
    ['Hədəf ({}): {}', 'Hedef ({}): {}', 'Target ({}): {}'],
    ['Mövqe: {} · Marja: {} · Risk: {}', 'Pozisyon: {} · Marjin: {} · Risk: {}', 'Position: {} · Margin: {} · Risk: {}'],
    ['Likvidasiya (təxmini): {}', 'Likidasyon (yaklaşık): {}', 'Liquidation (approx.): {}'],
    /* 2 bərpa */
    ['İtkini Bərpa Riyaziyyatı', 'Kaybı Telafi Matematiği', 'The Maths of Recovery'],
    ['Asimmetriya Qanunu', 'Asimetri Yasası', 'Law of Asymmetry'],
    ['Başlanğıc Balans (USDT)', 'Başlangıç Bakiyesi (USDT)', 'Starting Balance (USDT)'],
    ['Hesabdakı İtki Faizi', 'Hesaptaki Kayıp Yüzdesi', 'Account Loss'],
    ['Qalan Balans', 'Kalan Bakiye', 'Balance Left'],
    ['İtirilən: {}', 'Kaybedilen: {}', 'Lost: {}'],
    ['Bərpa Üçün Lazım Olan', 'Telafi İçin Gereken', 'Needed to Recover'],
    ['~{} xalis +2R qələbə (1% risklə)', '~{} net +2R kazanç (%1 riskle)', '~{} net +2R wins (at 1% risk)'],
    ['Kafka Qaydası:', 'Kafka Kuralı:', 'Kafka Rule:'],
    ['50x leverage-də 1 səhv oyunu bitirir. 1% sabit risklə isə bərpa üçün hər zaman nəfəsin və 100 şansın qalır.', '50x kaldıraçta 1 hata oyunu bitirir. %1 sabit riskle ise toparlanmak için her zaman nefesin ve 100 şansın kalır.', 'at 50x leverage 1 mistake ends the game. With a fixed 1% risk you always have room to breathe and 100 chances to recover.'],
    ['Sürətli Müqayisə Cədvəli', 'Hızlı Karşılaştırma Tablosu', 'Quick Comparison Table'],
    ['İtki', 'Kayıp', 'Loss'], ['$100-dan qalır', "$100'dan kalan", 'Left of $100'], ['Bərpa qazancı', 'Telafi kazancı', 'Gain needed'], ['Çətinlik', 'Zorluk', 'Difficulty'],
    ['Rahat', 'Kolay', 'Easy'], ['Normal', 'Normal', 'Normal'], ['Ciddi', 'Ciddi', 'Serious'], ['Ağır', 'Ağır', 'Heavy'], ['Kritik', 'Kritik', 'Critical'], ['Demək olar son', 'Neredeyse son', 'Almost over'],
    /* 3 simulyator */
    ['50x vs 2x — Neçə Həftəyə Likvid Olaram?', '50x vs 2x: Kaç Haftada Likit Olurum?', '50x vs 2x: How Soon Am I Liquidated?'],
    ['Seçdiyin Leverage (Isolated)', 'Seçtiğin Kaldıraç (Isolated)', 'Your Leverage (Isolated)'],
    ['Hər Əməliyyatda Marja %', 'İşlem Başına Marjin %', 'Margin per Trade %'],
    ['Həftəlik Əməliyyat Sayı', 'Haftalık İşlem Sayısı', 'Trades per Week'],
    ['Qələbə Ehtimalı (2R Hədəf / 1R Stop)', 'Kazanma Olasılığı (2R Hedef / 1R Stop)', 'Win Probability (2R Target / 1R Stop)'],
    ['26 Həftəlik (6 Ay) Simulyasiya Nəticəsi', '26 Haftalık (6 Ay) Simülasyon Sonucu', '26-Week (6 Months) Simulation Result'],
    ['Liq məsafəsi: {}%', 'Lik. mesafesi: %{}', 'Liq. distance: {}%'],
    ['Seçilmiş {}x · Sıfırlanma', 'Seçilen {}x · Sıfırlanma', 'Chosen {}x · Wiped out'],
    ['Seçilmiş {}x', 'Seçilen {}x', 'Chosen {}x'],
    ['Median ömür: ~{} həftə', 'Medyan ömür: ~{} hafta', 'Median life: ~{} weeks'],
    ['6 ayda sıfırlanmadı', '6 ayda sıfırlanmadı', 'Not wiped out in 6 months'],
    ['Kafka 2x (1% Risk) · Sağ Qalma', 'Kafka 2x (%1 Risk) · Hayatta Kalma', 'Kafka 2x (1% Risk) · Survival'],
    ['6 ay median: {}', '6 ay medyan: {}', '6-month median: {}'],
    ['{}x · 6 Ay Sonra Median', '{}x · 6 Ay Sonra Medyan', '{}x · Median After 6 Months'],
    ['İynə likvidi: ~{}% treyd', 'İğne likidasyonu: ~%{} işlem', 'Wick liquidation: ~{}% of trades'],
    ['İynəyə Dözümlülük', 'İğneye Dayanıklılık', 'Wick Tolerance'],
    ['2x Isolated vs Seçilmiş', '2x Isolated vs Seçilen', '2x Isolated vs Chosen'],
    ['Kafka 2x · 1% Risk (median)', 'Kafka 2x · %1 Risk (medyan)', 'Kafka 2x · 1% Risk (median)'],
    ['(median)', '(medyan)', '(median)'],
    ['🎲 Yenidən Simulyasiya', '🎲 Yeniden Simüle Et', '🎲 Simulate Again'],
    ['📋 Nəticəni Kopyala', '📋 Sonucu Kopyala', '📋 Copy Result'],
    ['Niyə Eyni Strategiya 50x-də Uduzur?', "Aynı Strateji 50x'te Neden Kaybeder?", 'Why Does the Same Strategy Lose at 50x?'],
    ['💀 50x leverage-də təbii şam iynəsi hesabı stopdan əvvəl likvid edir.', '💀 50x kaldıraçta sıradan bir iğne hesabı stoptan önce likide eder.', '💀 At 50x leverage an ordinary wick liquidates the account before the stop.'],
    ['💀 {}x Isolated ({}% liq): 500 simulyasiyanın {}%-i orta hesabla ~{} həftəyə sıradan çıxdı — eyni win-rate ilə 2x isə {} oldu.', '💀 {}x Isolated (%{} lik.): 500 simülasyonun %{} kadarı ortalama ~{} haftada devre dışı kaldı. Aynı kazanma oranıyla 2x ise {} oldu.', '💀 {}x Isolated ({}% liq.): {}% of 500 simulations were wiped out in ~{} weeks on average. With the same win rate, 2x ended at {}.'],
    ['⚠️ {}x Isolated risklidir: simulyasiyaların {}%-i ciddi əridi (iynə likvidi {}%). 2x sabit 1% risk daha dözümlüdür.', '⚠️ {}x Isolated risklidir: simülasyonların %{} kadarı ciddi eridi (iğne likidasyonu %{}). 2x ve sabit %1 risk daha dayanıklıdır.', '⚠️ {}x Isolated is risky: {}% of simulations lost most of the account (wick liquidation {}%). 2x with a fixed 1% risk is more robust.'],
    ['✅ Aşağı leverage ({}x): likvidasiya məsafəsi ({}%) kifayət qədər genişdir. 1% risk qaydası ilə hesab sağ qalır.', '✅ Düşük kaldıraç ({}x): likidasyon mesafesi (%{}) yeterince geniş. %1 risk kuralıyla hesap ayakta kalır.', '✅ Low leverage ({}x): the liquidation distance ({}%) is wide enough. With the 1% risk rule the account survives.'],
    ['Başl.', 'Başl.', 'Start'], ['{}h', '{}h', '{}w', /^\d+$/],
    ['💀 Likvid Zonası', '💀 Likidasyon Bölgesi', '💀 Liquidation Zone'],
    ['💀 KAFKA 50x vs 2x SİMULYASİYA (500 Monte Carlo · 6 ay)', '💀 KAFKA 50x vs 2x SİMÜLASYON (500 Monte Carlo · 6 ay)', '💀 KAFKA 50x vs 2x SIMULATION (500 Monte Carlo · 6 months)'],
    ['Balans: {} · Həftədə {} əməliyyat · Win-rate: {}', 'Bakiye: {} · Haftada {} işlem · Kazanma oranı: {}', 'Balance: {} · {} trades a week · Win rate: {}'],
    ['🔴 {}x ({}% liq): Sıfırlanma {}% (~{} həftəyə) · Median: {}', '🔴 {}x (%{} lik.): Sıfırlanma %{} (~{} haftada) · Medyan: {}', '🔴 {}x ({}% liq.): wiped out {}% (in ~{} weeks) · Median: {}'],
    ['🔴 {}x ({}% liq): Sıfırlanma {}% · Median: {}', '🔴 {}x (%{} lik.): Sıfırlanma %{} · Medyan: {}', '🔴 {}x ({}% liq.): wiped out {}% · Median: {}'],
    ['🟢 Kafka 2x (1% risk, 49.5% liq): Sağ qalma {}% · Median: {}', '🟢 Kafka 2x (%1 risk, %49.5 lik.): Hayatta kalma %{} · Medyan: {}', '🟢 Kafka 2x (1% risk, 49.5% liq.): survival {}% · Median: {}'],
    /* 4 kompaund */
    ['Kompaund & İntizam Planlayıcısı', 'Bileşik Büyüme & Disiplin Planlayıcısı', 'Compounding & Discipline Planner'],
    ['Sabit % Risk', 'Sabit % Risk', 'Fixed % Risk'],
    ['Aylıq Əlavə Depozit (USDT)', 'Aylık Ek Yatırım (USDT)', 'Monthly Deposit (USDT)'],
    ['1 Əməliyyatda Risk % (1R)', 'İşlem Başına Risk % (1R)', 'Risk per Trade % (1R)'],
    ['Plan Müddəti (Ay)', 'Plan Süresi (Ay)', 'Plan Length (Months)'],
    ['{} ay', '{} ay', '{} mo', /^\d+$/],
    ['Aylıq Orta Xalis Nəticə (R)', 'Aylık Ortalama Net Sonuç (R)', 'Average Net Monthly Result (R)'],
    ['+{}R / ay', '+{}R / ay', '+{}R / mo'],
    ['+4R (Ehtiyatlı)', '+4R (Temkinli)', '+4R (Cautious)'], ['+8R (Orta)', '+8R (Orta)', '+8R (Medium)'],
    ['Proqnoz Xülasəsi', 'Tahmin Özeti', 'Projection Summary'],
    ['Aylıq: {}', 'Aylık: {}', 'Monthly: {}'],
    ['{} Ay Sonra Balans', '{} Ay Sonra Bakiye', 'Balance After {} Months'],
    ['{}% artım', '%{} artış', '{}% growth'], ['{}% xalis artım', '%{} net artış', '{}% net growth'],
    ['Yeni 1R Ölçüsü', 'Yeni 1R Tutarı', 'New 1R Size'],
    ['Başlanğıc 1R: {}', 'Başlangıç 1R: {}', 'Starting 1R: {}'],
    ['Cəmi Yatırılan / Xalis Qazanc', 'Toplam Yatırılan / Net Kazanç', 'Total Deposited / Net Profit'],
    ['Yatırılan: {}', 'Yatırılan: {}', 'Deposited: {}'],
    ['Kompaund Üstünlüyü', 'Bileşik Avantajı', 'Compounding Advantage'],
    ['Sabit risklə: {}', 'Sabit riskle: {}', 'With fixed risk: {}'],
    ['Kompaund (1R böyüyür)', 'Bileşik (1R büyür)', 'Compounding (1R grows)'],
    ['Sadə (sabit $ 1R)', 'Basit (sabit $ 1R)', 'Simple (fixed $ 1R)'],
    ['📋 Planı Kopyala', '📋 Planı Kopyala', '📋 Copy Plan'],
    ['Mərhələ Cədvəli', 'Aşama Tablosu', 'Milestone Table'],
    ['Ay', 'Ay', 'Month'], ['Balans', 'Bakiye', 'Balance'], ['Xalis Qazanc', 'Net Kazanç', 'Net Profit'],
    ['Ay {}', 'Ay {}', 'Month {}', /^\d+$/], ['{}a', '{}a', '{}m', /^\d+$/],
    ['📈 KAFKA KOMPAUND PLANI ({} ay)', '📈 KAFKA BİLEŞİK BÜYÜME PLANI ({} ay)', '📈 KAFKA COMPOUNDING PLAN ({} months)'],
    ['Başlanğıc: {} · Risk: {} · Orta: {}R/ay', 'Başlangıç: {} · Risk: {} · Ortalama: {}R/ay', 'Start: {} · Risk: {} · Average: {}R/month'],
    ['Yekun Balans: {} · Yeni 1R: {}', 'Son Bakiye: {} · Yeni 1R: {}', 'Final Balance: {} · New 1R: {}'],
    ['Kompaund fərqi: {} (sabit risklə {})', 'Bileşik farkı: {} (sabit riskle {})', 'Compounding edge: {} (with fixed risk {})'],
    ['— @kafkasignals (riyazi proqnoz, zəmanət deyil)', '— @kafkasignals (matematiksel tahmin, garanti değil)', '— @kafkasignals (a mathematical projection, not a guarantee)'],
    /* 5 nəticələr */
    ['Açıq Nəticələr Paneli', 'Açık Sonuçlar Paneli', 'Open Results Panel'],
    ['📡 Canlı Kanal', '📡 Canlı Kanal', '📡 Live Channel'],
    ['📜 7 İllik Etalon', '📜 7 Yıllık Referans', '📜 7-Year Benchmark'],
    ['Canlı kanal arxivi yüklənir...', 'Canlı kanal arşivi yükleniyor...', 'Loading the live channel archive...'],
    ['Toplam Nəticə (R)', 'Toplam Sonuç (R)', 'Total Result (R)'],
    ['Ort: {} / treyd', 'Ort: {} / işlem', 'Avg: {} / trade'], ['Ort: —', 'Ort: —', 'Avg: —'], ['Gözlənilir', 'Bekleniyor', 'Pending'],
    ['Uğur Faizi (Win Rate)', 'Başarı Oranı (Win Rate)', 'Win Rate'],
    ['{} qazanc · {} stop', '{} kazanç · {} stop', '{} wins · {} stops'],
    ['Maks. Geriləmə (DD)', 'Maks. Düşüş (DD)', 'Max. Drawdown (DD)'],
    ['Əməliyyat Sayı', 'İşlem Sayısı', 'Number of Trades'],
    ['{} aktiv / gözləyir', '{} aktif / bekliyor', '{} active / pending'],
    ['Kumulyativ R Əyrisi', 'Kümülatif R Eğrisi', 'Cumulative R Curve'],
    ['Canlı Arxiv', 'Canlı Arşiv', 'Live Archive'], ['Yüklənmiş CSV', 'Yüklenen CSV', 'Uploaded CSV'], ['Nümunə Önizləmə', 'Örnek Önizleme', 'Sample Preview'],
    ['Müsbət Ay', 'Artı Ay', 'Positive Month'], ['Mənfi Ay', 'Eksi Ay', 'Negative Month'],
    ['📁 Telegram /kanal arxiv CSV faylını yüklə', '📁 Telegram /kanal arşiv CSV dosyasını yükle', '📁 Upload the Telegram /kanal archive CSV'],
    ['Faylı buraya sürüşdür və ya kliklə — bütün hesablama yalnız sənin brauzerində gedir', 'Dosyayı buraya sürükle veya tıkla, tüm hesaplama yalnızca senin tarayıcında yapılır', 'Drop the file here or click, everything is calculated only in your browser'],
    ['🧪 Nümunə Önizləmə', '🧪 Örnek Önizleme', '🧪 Sample Preview'], ['↩️ Canlıya Qayıt', '↩️ Canlıya Dön', '↩️ Back to Live'],
    ['📋 Xülasəni Kopyala', '📋 Özeti Kopyala', '📋 Copy Summary'],
    ['7 İllik Sistem Etalonu (2020–2026):', '7 Yıllık Sistem Referansı (2020–2026):', '7-Year System Benchmark (2020–2026):'],
    ['Bütün komissiyalar çıxılmaqla yoxlanmış tarixi R performansı (mənfi illər daxil). Strategiya mexanizmi qorunur, yalnız yekun statistika açıqdır.', 'Tüm komisyonlar düşülerek doğrulanmış geçmiş R performansı (eksi yıllar dahil). Strateji mekanizması korunur, yalnızca nihai istatistikler açıktır.', 'historical R performance checked net of all fees (losing years included). The strategy itself stays private, only the final statistics are open.'],
    ['7 İllik Yekun (R)', '7 Yıllık Toplam (R)', '7-Year Total (R)'],
    ['{} yoxlanmış siqnal', '{} doğrulanmış sinyal', '{} verified signals'],
    ['Müsbət İl Sayı', 'Artı Yıl Sayısı', 'Positive Years'], ['{} / {} il', '{} / {} yıl', '{} / {} years'],
    ['Uğur faizi: {}', 'Başarı oranı: {}', 'Win rate: {}'],
    ['Orta Nəticə / Treyd', 'Ortalama Sonuç / İşlem', 'Average Result / Trade'],
    ['1% risk = 1R standartı', '%1 risk = 1R standardı', '1% risk = 1R standard'],
    ['Maks. Tarixi DD', 'Maks. Tarihsel DD', 'Max. Historical DD'],
    ['Modul B (LONG): {} · {} mənfi il · DD {}', 'Modül B (LONG): {} · {} eksi yıl · DD {}', 'Module B (LONG): {} · {} negative years · DD {}'],
    ['LONG: {} mənfi · DD {}', 'LONG: {} eksi · DD {}', 'LONG: {} negative · DD {}'],
    ['Müsbət İl (R)', 'Artı Yıl (R)', 'Positive Year (R)'], ['Mənfi İl (R)', 'Eksi Yıl (R)', 'Negative Year (R)'],
    ['Şəffaf Xəbərdarlıq:', 'Açık Uyarı:', 'Clear Warning:'],
    ['Keçmiş tarixi nəticə gələcək qazanca zəmanət vermir. Sistem yalnız sabit 1% risk və aşağı leverage (2x Isolated) intizamı ilə işləyir.', 'Geçmiş sonuçlar gelecekteki kazancı garanti etmez. Sistem yalnızca sabit %1 risk ve düşük kaldıraç (2x Isolated) disipliniyle çalışır.', 'past results do not guarantee future profit. The system only works with a fixed 1% risk and low-leverage (2x Isolated) discipline.'],
    ['Siqnal Arxivi', 'Sinyal Arşivi', 'Signal Archive'], ['{} qeyd', '{} kayıt', '{} records'],
    ['Hamısı', 'Tümü', 'All'], ['✅ Qazanc', '✅ Kazanç', '✅ Wins'], ['🛑 Zərər', '🛑 Zarar', '🛑 Losses'], ['⏳ Açıq', '⏳ Açık', '⏳ Open'],
    ['Tarix', 'Tarih', 'Date'], ['Yön', 'Yön', 'Side'], ['Nəticə', 'Sonuç', 'Result'],
    ['Hələ bu filtrdə bağlı ictimai siqnal yoxdur. İlk nəticələr gəldikcə burada görünəcək.', 'Bu filtrede henüz kapanmış sinyal yok. Sonuçlar geldikçe burada görünecek.', 'No closed public signal in this filter yet. Results will appear here as they come in.'],
    ['⚠️ CSV faylında uyğun siqnal sətri tapılmadı. Botdan "/kanal arxiv" ilə endirilmiş faylı seçin.', '⚠️ CSV dosyasında uygun sinyal satırı bulunamadı. Bottan "/kanal arxiv" ile indirilen dosyayı seçin.', '⚠️ No matching signal rows in the CSV. Choose the file downloaded from the bot with "/kanal arxiv".'],
    ['📁 Lokal CSV yükləndi: {} bağlı + {} açıq siqnal hesablandı (məlumat yalnız brauzerindədir).', '📁 Yerel CSV yüklendi: {} kapalı + {} açık sinyal hesaplandı (veri yalnızca tarayıcında).', '📁 Local CSV loaded: {} closed + {} open signals calculated (the data stays in your browser).'],
    ['🧪 DİZAYN ÖNİZLƏMƏSİ — bu nümunə sətirlər real @kafkasignals nəticəsi DEYİL. Real arxiv üçün /kanal arxiv CSV faylını yükləyin.', '🧪 TASARIM ÖNİZLEMESİ: bu örnek satırlar gerçek @kafkasignals sonucu DEĞİLDİR.', '🧪 DESIGN PREVIEW: these sample rows are NOT real @kafkasignals results.'],
    ['🟢 @kafkasignals kanalı {} tarixində işə düşüb. {}', '🟢 @kafkasignals kanalı {} tarihinde açıldı. İlk kapanan sinyaller burada yayınlanacak. Şimdilik "7 Yıllık Referans" bölümüne bakabilirsin.', '🟢 The @kafkasignals channel launched on {}. The first closed signals will be published here. For now, see the "7-Year Benchmark".'],
    ['✅ Canlı @kafkasignals arxivi: {} bağlı + {} açıq ictimai siqnal (0 gizli əməliyyat).', '✅ Canlı @kafkasignals arşivi: {} kapalı + {} açık sinyal (0 gizli işlem).', '✅ Live @kafkasignals archive: {} closed + {} open public signals (0 hidden trades).'],
    ['Bağlı canlı siqnallar əlavə olunduqca', 'Kapanan canlı sinyaller eklendikçe', 'As closed live signals are added'],
    ['Kumulyativ R əyrisi burada avtomatik çəkiləcək', 'kümülatif R eğrisi burada otomatik çizilecek', 'the cumulative R curve will be drawn here'],
    ['📊 KAFKA AÇIQ NƏTİCƏLƏR (ÖNİZLƏMƏ)', '📊 KAFKA AÇIK SONUÇLAR (ÖNİZLEME)', '📊 KAFKA OPEN RESULTS (PREVIEW)'],
    ['📊 KAFKA AÇIQ NƏTİCƏLƏR ({})', '📊 KAFKA AÇIK SONUÇLAR ({})', '📊 KAFKA OPEN RESULTS ({})'],
    ['Bağlı əməliyyat: {} ({} qazanc / {} stop) · Açıq: {}', 'Kapanan işlem: {} ({} kazanç / {} stop) · Açık: {}', 'Closed trades: {} ({} wins / {} stops) · Open: {}'],
    ['Toplam: {} · Win Rate: {} · Maks DD: {}', 'Toplam: {} · Başarı oranı: {} · Maks DD: {}', 'Total: {} · Win rate: {} · Max DD: {}'],
    ['— @kafkasignals (bütün qeydlər açıq arxivdə)', '— @kafkasignals (tüm kayıtlar açık arşivde)', '— @kafkasignals (all records are in the open archive)'],
    ['📊 @kafkasignals — Açıq Nəticələr Paneli', '📊 @kafkasignals · Açık Sonuçlar Paneli', '📊 @kafkasignals · Open Results Panel'],
    ['7 İllik Sistem Etalonu (2020–2026): {} ({} müsbət il)', '7 Yıllık Sistem Referansı (2020–2026): {} ({} artı yıl)', '7-Year System Benchmark (2020–2026): {} ({} positive years)'],
    ['Canlı kanal arxivi yeniləndikcə burada görünür.', 'Canlı kanal arşivi güncellendikçe burada görünür.', 'The live channel archive appears here as it is updated.']
  ];
  /* Bir neçə <b>-li abzas bütöv dəyişdirilir (söz sırası dilə görə fərqlidir) */
  var HTML = {
    'honest': {
      tr: '<b>Dürüst Not:</b> Gerçek piyasada her ay artıda kapanmaz, eksi aylar (−3R..−6R) kaçınılmazdır. Bu tablo bir garanti değil, <b>sabit % risk + zamanın</b> matematiksel gücünü gösterir.',
      en: '<b>Honest Note:</b> in the real market not every month closes green; negative months (−3R..−6R) are unavoidable. This table is not a guarantee, it shows the mathematical power of <b>fixed % risk + time</b>.'
    },
    'why50': {
      tr: 'Kriptoda sıradan bir işlemde fiyat, hedefe gitmeden önce sık sık <b style="color:var(--txt);">%2–%7 ters iğne</b> atar. <b style="color:var(--red);">50x Isolated</b> modda likidasyon yalnızca <b style="color:var(--red);">~%1.5</b> uzaktadır: yönü doğru bulsan bile rastgele bir iğne marjini siler. <b style="color:var(--green);">2x Isolated (%1 risk)</b> modda ise likidasyon <b style="color:var(--green);">~%49.5</b> uzaktadır; iğne seni oyundan çıkaramaz.',
      en: 'In crypto, price often prints a <b style="color:var(--txt);">2%–7% adverse wick</b> before it goes to the target. In <b style="color:var(--red);">50x Isolated</b> mode liquidation is only <b style="color:var(--red);">~1.5%</b> away, so even with the right direction a random wick wipes out your margin. In <b style="color:var(--green);">2x Isolated (1% risk)</b> mode liquidation is <b style="color:var(--green);">~49.5%</b> away and a wick cannot take you out.'
    }
  };

  var LANG = pick(), k = LANGS.indexOf(LANG), exact = {}, pats = [];
  if (k) D.forEach(function (r) {
    if (r[0].indexOf('{}') < 0) { exact[r[0]] = r[k]; return; }
    pats.push([new RegExp('^' + r[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\{\\\}/g, '(.+?)') + '$'), r[k], r[3]]);
  });
  function tr(s) {
    if (!k || !s) return s;
    var t = s.replace(/\s+/g, ' ').trim();
    if (!t) return s;
    var out = exact[t];
    for (var i = 0; out === undefined && i < pats.length; i++) {
      var m = pats[i][0].exec(t);
      if (!m || (pats[i][2] && !pats[i][2].test(m[1]))) continue;
      var n = 0;
      out = pats[i][1].replace(/\{(\d*)\}/g, function (_, d) { return m[d ? +d : ++n] || ''; });
    }
    return out === undefined || out === t ? s : s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
  }
  function walk(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') return;
      var v = tr(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    } else for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  window.KafkaLang = {
    lang: LANG, langs: LANGS, tr: tr, save: save,
    lines: function (s) { return String(s).split('\n').map(tr).join('\n'); },
    set: function (l) {
      save(l);
      var u = new URL(location.href), a = document.querySelector('.tab.active');
      u.searchParams.set('lang', l);
      if (a) u.searchParams.set('tab', a.id.replace('nav-', ''));
      location.replace(u.toString());
    },
    flags: function (box) {
      LANGS.forEach(function (l) {
        var b = document.createElement('button');
        b.className = 'flag' + (l === LANG ? ' on' : ''); b.innerHTML = FLAGS[l];
        b.title = NAMES[l]; b.setAttribute('aria-label', NAMES[l]);
        b.onclick = function () { if (l !== LANG) KafkaLang.set(l); };
        box.appendChild(b);
      });
    }
  };
  document.documentElement.lang = LANG;
  KafkaLang.start = function () {
    var box = document.getElementById('flags');
    if (box) KafkaLang.flags(box);
    if (!k) return;
    document.querySelectorAll('[data-html]').forEach(function (e) { var h = HTML[e.getAttribute('data-html')]; if (h) e.innerHTML = h[LANG]; });
    document.title = tr(document.title);
    walk(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') walk(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, characterData: true, subtree: true });
  };
})();
