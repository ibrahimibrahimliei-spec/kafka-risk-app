# Kafka Risk Alətləri — Telegram WebApp v2 (`#71 + #73 + #72 + #78`)

- **Canlı URL:** `https://kafkasignals.vercel.app/`
- **Birbaşa keçidlər (TikTok / Telegram postları üçün):**
  - Tab 1 (`#71` Risk & Mövqe): `https://kafkasignals.vercel.app/?tab=risk`
  - Tab 2 (`#73` İtkini Bərpa): `https://kafkasignals.vercel.app/?tab=rec`
  - Tab 3 (`#72` 50x vs 2x Simulyator): `https://kafkasignals.vercel.app/?tab=liq`
  - Tab 4 (`#78` \$100 Kompaund): `https://kafkasignals.vercel.app/?tab=comp`
- **Public Repo:** `ibrahimibrahimliei-spec/kafka-risk-app` (`main`)
- **Texniki özəlliklər:** Tək fayl (`index.html`, backend yox, tracker yox, Telegram Mini App `telegram-web-app.js` hazır, 0 strategiya sızması).

## 3 dil və açılış səhifəsi (2026-12-24)

- **TikTok bio linki:** `https://kafkasignals.vercel.app` (türkcə: `/start.html?lang=tr`, ingiliscə: `/start.html?lang=en`)
- `i18n.js`: bütün mətnlərin AZ / TR / EN lüğəti. `index.html` azərbaycanca yazılır; yeni mətn əlavə edəndə lüğətə də sətir əlavə et.
- `vercel.json`: `/` ünvanı `?tab=` / `?lang=` olmadan açılanda `start.html`-ə yönləndirir; `.vercelignore` README-ni saytda göstərmir.
- `go.html?s=homeusdt`: LBank tətbiqini birbaşa açan yönləndirmə (botdakı "Açılmadısa" düyməsi).

## LBank bölməsi (`start.html`, 2026-12-28)

- Açılış səhifəsinin girişindəki bilet: referal link `https://www.lbank.com/ref/6787V` (iki düymədə), dəvət kodu `6787V`, bonuslar, aksiyalar və risk qeydi.
- Aksiyanın `data-end` vaxtı keçəndə sətir özü gizlənir. Yeni aksiya üçün `.row` sətri və `KAFKA_DICT`-ə tərcümə əlavə et, "yoxlanılıb" tarixini dəyiş.
- Mənbə: `lbank.com/bonus/center` və `lbank.com/new-popular-events`.
- Türkcə səhifədə bölməni yalnız saat qurşağı `Asia/Baku` olan cihazlar görür (`inAz`): Azərbaycanda çox telefon türkcədir, amma xarici kripto birjasının türkcə tanıtımı Türkiyədə qadağandır.
