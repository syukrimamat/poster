# Channel: GoldMap

Template poster ads untuk **GoldMap EA** (XAUUSD, MetaTrader 5).
Saiz output: **1080×1350 (4:5 feed)**, PNG.

## Fail

| Fail | Guna |
|---|---|
| `variants.js` | Semua teks poster (hook, sub, tag, feature card, CTA) + trade list dalam phone. **Edit fail ni sahaja** untuk buat poster baru. |
| `template.html` | Design (layout, warna, font, logo, mockup phone). Buka terus dalam browser: `template.html?v=hunter` |
| `render.js` | Export PNG ke `exports/` |
| `assets/` | Letak gambar background sendiri (panther, gold bar, dll.) |
| `exports/` | Hasil PNG |
| `linktree-wallpaper.html` | Wallpaper Linktree 1080×2340: hero atas (logo pudar + petir + candlestick), tengah gelap untuk link, gelombang cahaya bawah. Tiada haiwan.. Hasil: `exports/goldmap-linktree-wallpaper.png` |

## Cara buat poster baru

1. Dalam `variants.js`, salin satu entry dalam `GOLDMAP_VARIANTS`, tukar `id` dan teks.
2. Render:

```bash
node channels/goldmap/render.js
```

Satu variant sahaja: `node channels/goldmap/render.js hunter`. Resolusi 2x: `SCALE=2 node channels/goldmap/render.js`.

### Pilihan dalam setiap variant

- `hookOrder`: warna dua baris hook. `white-red`, `red-white`, `blue-red`, dll. Saiz font mengecil sendiri kalau ayat panjang.
- `accent`: `red` atau `blue`. Ini warna perkataan dalam `[kurungan]` pada tajuk card.
- `features`: 3 atau 4 card. Ikon: `gear`, `bars`, `shield`, `globe`, `bolt`, `gold`, `sliders`, `monitor`, `clipboard`.
- `tag`: label condong bawah sub (kosongkan `""` untuk sembunyi).
- `bg`: gambar background, contoh `"assets/panther.jpg"`. Overlay gelap ditambah sendiri supaya teks kekal jelas.

### Phone (trade history)

`GOLDMAP_TRADES` dalam `variants.js`:
- `trades`: senarai trade. Baris paling lama dibuang sendiri kalau tak muat.
- `label`: badge atas senarai (default `DEMO ACCOUNT`). Tukar kepada label yang betul, contoh `LIVE ACCOUNT` jika memang akaun live.
- `hideBalance: true`: blur angka Profit/Balance.

## Formula konsep (yang menjadi untuk ads)

Logo → **hook 2 baris** (putih + merah, condensed italic) → garis glow → sub italic → feature card neon → **bukti: phone dengan trade history MT5** → butang CTA merah → disclaimer.

## Peraturan channel (patuh polisi ads)

- **Disclaimer risiko wajib** pada setiap poster (dah ada di bawah, teks dalam `GOLDMAP_DISCLAIMER`).
- **Jangan guna nama atau branding pihak ketiga sebagai co-brand** (contoh "Claude × MT5"). Gunakan "AI-assisted" / "Runs on MT5".
- Jangan janji untung ("profit guaranteed", "passive income"). Labelkan screenshot dengan jujur (demo / backtest / live).
