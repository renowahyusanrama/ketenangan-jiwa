# Evidence — Modul 6 (Non-functional Testing)

Bukti pengujian non-fungsional pada aplikasi **Ketenangan Jiwa**
(`https://pengajian-online.web.app`), 18 Desember 2026.

## Isi

| Folder/File | Isi | Cara membaca |
|---|---|---|
| `lighthouse/*.report.html` | Laporan Lighthouse lengkap (buka di browser) | Klik dua kali file, atau `start evidence\modul6\lighthouse\project-mobile.report.html` |
| `lighthouse/*.report.json` | Data mentah Lighthouse | Untuk diolah ulang / lampiran |
| `lighthouse/summary.json` | Ringkasan semua run | Tabel skor & metrik |
| `compatibility/*.png` | Screenshot viewport 390×844, 844×390, 768×1024, 1366×768 | Bukti layout responsif |
| `compatibility/viewport-check.txt` | Hasil pengukuran `scrollWidth` vs `innerWidth` | Memastikan tidak ada overflow |
| `accessibility-check.txt` | Hasil inspeksi DOM (alt, nama tombol, heading, landmark) | Bukti temuan aksesibilitas |
| `security/npm-audit-*.json` | Output `npm audit` root & `functions/` | Hitung kerentanan per severity |
| `static-analysis/eslint-report.json` | Output ESLint (format JSON) | Buka dengan editor/JSON viewer |

## Run yang tersedia

| Nama | URL | Mode |
|---|---|---|
| `project-mobile` | `https://pengajian-online.web.app` | Mobile (default Lighthouse) |
| `project-desktop` | `https://pengajian-online.web.app` | Desktop preset |
| `local-mobile` / `local-desktop` | `http://localhost:5500` | Sebelum perbaikan (mobile / desktop) |
| `local-mobile-after` / `local-desktop-after` | `http://localhost:5500` | Sesudah optimasi gambar, alt, meta, `<main>`, `h1` |
| `local-mobile-final` | `http://localhost:5500` | Sesudah kontras & heading (accessibility 100) |
| `local-mobile-final3` / `local-desktop-final3` | `http://localhost:5500` | Sesudah optimasi ikon/logo + lazy image |
| `local-mobile-final4` / `local-desktop-final4` | `http://localhost:5500` | **Final**: Tailwind build lokal, FontAwesome?SVG, font non-blocking (82 / 99) |
| `ilab-mobile` / `ilab-desktop` | `https://i-lab.umm.ac.id` | Mobile / desktop |
| `before-event-detail` / `after-event-detail` / `after-event-detail2` | `event-detail.html?event=hadits-arbain` | Sebelum / sesudah / sesudah + reservasi CLS |
| `before-ticket` / `after-ticket` | `ticket.html` | Sebelum / sesudah |
| `before-dzikir` / `after-dzikir` | `dzikir-pagi.html` | Sebelum / sesudah |
| `before-admin` / `after-admin` / `after-admin2` | `admin.html` | Sebelum / sesudah / sesudah + meta SEO |
| `after-dzikir-sore` / `after-sholawatan` | `dzikir-sore.html`, `sholawatan.html` | Final (100 / 99) |
| `umm-mobile` / `umm-desktop` | `https://www.umm.ac.id` | Mobile / desktop |

## Perintah yang dipakai

```powershell
$env:CHROME_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
npx lighthouse "https://pengajian-online.web.app" --output=json --output=html --output-path=project-mobile
npx lighthouse "https://pengajian-online.web.app" --preset=desktop --output=json --output=html --output-path=project-desktop
npm audit --json > npm-audit-root.json
npm audit --json --prefix functions > npm-audit-functions.json
```

ESLint dijalankan dengan konfigurasi sementara (di luar repo) berisi `@eslint/js` recommended,
global browser/node, `complexity: 15`, dan `max-depth: 4`; folder `js/vendor/**` serta
`**/*.test.js` dikecualikan.

## Catatan

- Screenshot compatibility diambil dengan Edge headless (`--screenshot`), sehingga hanya menangkap area viewport, bukan seluruh halaman.
- Angka Lighthouse adalah **data lab**, bukan data lapangan; ulangi 3× sebelum dipakai sebagai angka final.
- `cart-drawer` yang berada di luar viewport pada pengukuran overflow adalah panel off-canvas yang memang tersembunyi, bukan cacat layout.
- Tidak ada kredensial atau API key di dalam folder ini.
- Perbaikan lokal memakai aset baru di `images/optimized/` (gambar ?0,98 MB + ikon/logo) dan **tidak menimpa** asli. Deployment live belum diperbarui, sehingga laporan `project-*` masih menggambarkan versi lama.
- `css/tailwind.css` adalah hasil build Tailwind 3.4.17 dari `tailwind.modul6.config.js` + `tailwind.modul6.input.css`; jalankan ulang bila kelas berubah.