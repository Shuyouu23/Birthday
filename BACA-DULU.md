# Happy Birthday — Panduan Singkat

## Cara membuka
Klik dua kali `index.html`. Semua foto & video sudah terpasang di dalam folder ini.

Butuh internet saat dibuka, karena font, animasi (GSAP), dan efek confetti
diambil dari internet. Tanpa internet websitenya tetap jalan, tapi tampilannya
lebih polos dan confetti-nya tidak muncul.

## Yang perlu kamu ganti sebelum dikirim
Buka `config.js` pakai Notepad / VS Code. Hanya file ini yang perlu diedit.

| Baris | Isi | Ganti jadi |
|---|---|---|
| `partnerName` | "Sayangku" | nama panggilan dia |
| `yourName` | "Aku" | namamu |
| `timeline` | tanggal & momen masih kosong | isi tanggal asli kalian |
| `quiz.correctAnswerContains` | "2023" | jawaban benar kuis kalian |
| `final.cake.candles` | 5 | jumlah lilin (boleh disamakan dengan umurnya) |
| `final.cake.photo` | foto-1.jpg | foto dia yang mau muncul di akhir |

Caption tiap foto & video juga ada di `config.js` — ganti dengan cerita aslinya
supaya lebih terasa personal.

## Menambah lagu
1. Taruh file mp3 di folder `assets/`
2. Di `config.js`, tulis: `musicSrc: "assets/nama-lagu.mp3"`

Lagu "Happy Birthday" di halaman kue tetap berbunyi walaupun bagian ini kosong —
nadanya dibangkitkan langsung oleh website, jadi tidak butuh file mp3.

## Menambah / mengganti foto
1. Taruh file di `assets/foto/`
2. Tambahkan barisnya di array `photos` dalam `config.js`

## Cara mengirim ke dia
Paling praktis: upload folder ini ke hosting gratis seperti Netlify Drop
(drag folder ke netlify.com/drop) atau GitHub Pages, lalu kirim linknya.
Kalau dikirim sebagai zip, dia harus meng-extract dulu baru buka `index.html`.

## Isi halaman
1. Welcome · 2. Surprise · 3. Galeri foto & video dia · 4. Alasan sayang ·
5. Timeline · 6. Surat · 7. Doa · 8. Pertanyaan & kuis · 9. Love meter ·
10. Fun mode · 11. Kembang api · 12. Kue ulang tahun + penutup
