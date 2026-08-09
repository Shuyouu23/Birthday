/* =========================================================================
   CONFIG.JS — SATU-SATUNYA FILE YANG PERLU KAMU EDIT
   =========================================================================
   Ganti nama, tanggal, caption, dan semua teks di sini.
   Jangan sentuh script.js / style.css kecuali mau ubah desain.

   FOTO & VIDEO SUDAH TERPASANG:
   - Foto  ada di folder  assets/foto/    (foto-1.jpg ... foto-5.jpg)
   - Video ada di folder  assets/video/   (video-1.mp4 ... video-15.mp4)
   - Poster/thumbnail video ada di assets/poster/
   Mau menambah foto? Taruh filenya di assets/foto/ lalu tambahkan barisnya
   di array PHOTOS di bawah.
   ========================================================================= */

const CONFIG = {

  // ------------------------------------------------------------------
  // IDENTITAS  ← GANTI NAMA DIA DI SINI
  // ------------------------------------------------------------------
  partnerName: "Sayangku",
  yourName: "Aku",

  dateLabel: "10 Agustus 2026",

  // ------------------------------------------------------------------
  // NAVIGASI
  // ------------------------------------------------------------------
  nav: {
    next: "Lanjut",
    prev: "Kembali",
    progressLabel: "dari"
  },

  // ------------------------------------------------------------------
  // MUSIK LATAR (opsional)
  // Kosongkan "" kalau tidak ada. Kalau kamu punya lagu favorit dia,
  // taruh mp3-nya di assets/ lalu tulis: "assets/lagu.mp3"
  // Catatan: lagu "Happy Birthday" di halaman kue tetap berbunyi
  // walaupun bagian ini kosong (dimainkan otomatis oleh website).
  // ------------------------------------------------------------------
  musicSrc: "",

  // ------------------------------------------------------------------
  // PAGE 1 — WELCOME
  // ------------------------------------------------------------------
  welcome: {
    greeting: "Hi Beautiful ❤️",
    typedLines: [
      "Hari ini bukan hari biasa...",
      "Karena hari ini adalah hari lahir seseorang yang sangat berarti."
    ],
    buttonText: "✨ Mulai Perjalanan"
  },

  // ------------------------------------------------------------------
  // PAGE 2 — SURPRISE
  // ------------------------------------------------------------------
  surprise: {
    subLine1: "Kamu resmi bertambah usia...",
    subLine2: "Tapi tetap menjadi orang favoritku.",
    buttonText: "Lihat Foto Kamu →"
  },

  // ------------------------------------------------------------------
  // PAGE 3 — GALERI FOTO DIA
  // ------------------------------------------------------------------
  gallery: {
    eyebrow: "galeri foto dia",
    title: "Semua Foto Favoritku, Isinya Kamu",
    tabPhoto: "Foto",
    tabVideo: "Video",
    photoHint: "Ketuk fotonya untuk memperbesar.",
    videoHint: "Ketuk videonya untuk memutar."
  },

  photos: [
    { src: "assets/foto/foto-1.jpg", caption: "Foto yang selalu bikin aku senyum sendiri." },
    { src: "assets/foto/foto-2.jpg", caption: "Cantiknya nggak ada obat." },
    { src: "assets/foto/foto-3.jpg", caption: "Wajah ini, yang aku kangenin tiap hari." },
    { src: "assets/foto/foto-4.jpg", caption: "Senyum ini yang bikin aku betah." },
    { src: "assets/foto/foto-5.jpg", caption: "Simpan baik-baik ya, ini kamu di mataku." }
  ],

  videos: [
    { src: "assets/video/video-1.mp4",  poster: "assets/poster/video-1.jpg",  caption: "Momen kecil yang aku putar berulang-ulang." },
    { src: "assets/video/video-2.mp4",  poster: "assets/poster/video-2.jpg",  caption: "Lucu banget kalau lagi begini." },
    { src: "assets/video/video-3.mp4",  poster: "assets/poster/video-3.jpg",  caption: "Yang ini favoritku." },
    { src: "assets/video/video-4.mp4",  poster: "assets/poster/video-4.jpg",  caption: "Ketawanya menular." },
    { src: "assets/video/video-5.mp4",  poster: "assets/poster/video-5.jpg",  caption: "Kamu selalu tahu cara bikin aku senyum." },
    { src: "assets/video/video-6.mp4",  poster: "assets/poster/video-6.jpg",  caption: "Hari itu menyenangkan sekali." },
    { src: "assets/video/video-7.mp4",  poster: "assets/poster/video-7.jpg",  caption: "Aku suka kamu yang apa adanya." },
    { src: "assets/video/video-8.mp4",  poster: "assets/poster/video-8.jpg",  caption: "Nggak ada yang bisa gantiin ini." },
    { src: "assets/video/video-9.mp4",  poster: "assets/poster/video-9.jpg",  caption: "Rekaman kecil, kenangan besar." },
    { src: "assets/video/video-10.mp4", poster: "assets/poster/video-10.jpg", caption: "Kalau kangen, aku buka yang ini." },
    { src: "assets/video/video-11.mp4", poster: "assets/poster/video-11.jpg", caption: "Kamu selalu jadi yang paling menarik di layar." },
    { src: "assets/video/video-12.mp4", poster: "assets/poster/video-12.jpg", caption: "Momen ini nggak akan aku hapus." },
    { src: "assets/video/video-13.mp4", poster: "assets/poster/video-13.jpg", caption: "Yang begini bikin hari aku lebih ringan." },
    { src: "assets/video/video-14.mp4", poster: "assets/poster/video-14.jpg", caption: "Terima kasih sudah jadi kamu." },
    { src: "assets/video/video-15.mp4", poster: "assets/poster/video-15.jpg", caption: "Sampai sini pun, isinya masih kamu." }
  ],

  // ------------------------------------------------------------------
  // PAGE 4 — ALASAN AKU SAYANG KAMU
  // ------------------------------------------------------------------
  reasons: [
    "Senyummu.", "Cara kamu peduli.", "Cara kamu membuat hariku lebih baik.",
    "Cara kamu tertawa.", "Cara kamu mendengarkan.", "Cara kamu menjadi dirimu sendiri.",
    "Caramu memeluk saat aku lelah.", "Kesabaranmu menghadapi aku.",
    "Cara kamu semangat cerita hal kecil.", "Matamu saat lagi fokus.",
    "Cara kamu minta maaf duluan.", "Caramu percaya sama aku.",
    "Suaramu waktu baru bangun tidur.", "Cara kamu jujur walau susah.",
    "Cara kamu ngambek tapi lucu.", "Semangatmu mengejar mimpi.",
    "Cara kamu rindu tanpa gengsi.", "Cara kamu bikin rumah, di mana pun itu.",
    "Cara kamu tetap tinggal saat sulit.", "Karena kamu, kamu."
  ],

  // ------------------------------------------------------------------
  // PAGE 5 — MEMORIES TIMELINE
  // ------------------------------------------------------------------
  timeline: [
    { date: "Awal", text: "Pertama kenal." },
    { date: "", text: "Mulai dekat." },
    { date: "", text: "Pertama jalan." },
    { date: "", text: "Pertama video call lama." },
    { date: "", text: "Pertama saling percaya." },
    { date: "Hari ini", text: "Masih di sini, masih memilihmu." }
  ],

  // ------------------------------------------------------------------
  // PAGE 6 — SURAT DIGITAL
  // ------------------------------------------------------------------
  letter: [
    "Selamat ulang tahun.",
    "Terima kasih sudah hadir dalam hidupku.",
    "Terima kasih sudah bertahan.",
    "Aku tahu kita tidak selalu baik-baik saja.",
    "Tapi aku berharap...",
    "Semoga kita masih bisa membuat banyak cerita baru."
  ],

  // ------------------------------------------------------------------
  // PAGE 7 — WISHES
  // ------------------------------------------------------------------
  wishes: [
    "Semoga selalu sehat.",
    "Semoga semua impianmu tercapai.",
    "Semoga selalu bahagia.",
    "Semoga selalu dilindungi Tuhan.",
    "Semoga semua hal baik datang kepadamu.",
    "Semoga aku masih boleh menemani perjalananmu."
  ],

  // ------------------------------------------------------------------
  // PAGE 8 — INTERACTIVE
  // ------------------------------------------------------------------
  interactiveQuestion: {
    question: "Siapa orang paling cantik hari ini?",
    options: ["Aku.", "Aku dong.", "Ya jelas aku.", "Semua jawaban benar."]
  },

  quiz: {
    question: "Kita pertama kali main kapan?",
    correctAnswerContains: "21 September 2025",
    placeholderHint: "Coba ketik tahun / momennya..."
  },

  secretMessage: "Kamu ternyata penasaran ya 😆 Ini hadiah kecil dariku: aku sayang kamu, diam-diam, dari dulu.",

  // ------------------------------------------------------------------
  // PAGE 11 — FIREWORK
  // ------------------------------------------------------------------
  firework: {
    line1: "Happy Birthday",
    line2: "Semoga harimu seindah senyummu."
  },

  // ------------------------------------------------------------------
  // PAGE 12 — FINAL + KUE ULANG TAHUN
  // ------------------------------------------------------------------
  final: {
    buttonText: "Buka Hadiah Terakhir",
    lines: [
      "Terima kasih sudah lahir.",
      "Terima kasih sudah hadir.",
      "Terima kasih sudah menjadi bagian dari hidupku.",
      "Aku harap...",
      "Semua kebahagiaan selalu menemukan jalan menuju kamu."
    ],
    loveButtonText: "❤️ I Love You ❤️",

    // ---- KUE ULANG TAHUN ----
    cake: {
      eyebrow: "satu hal lagi",
      title: "Kuenya sudah siap. Tinggal kamu tiup.",
      hint: "Ketuk lilinnya satu per satu, atau tekan tombol di bawah.",
      candles: 5,                         // jumlah lilin (ubah sesuai umur kalau mau)
      blowButton: "🎂 Tiup lilinnya",
      micButton: "🎤 Tiup pakai mikrofon",
      micListening: "Tiup sekarang...",
      micFailed: "Mikrofon tidak bisa dipakai di sini. Ketuk lilinnya saja ya ❤️",
      wishPrompt: "Jangan lupa make a wish dulu...",
      successTitle: "Selamat Ulang Tahun",
      successSub: "Semoga semua yang kamu minta dalam hati tadi, dikabulkan.",

      // Foto dia yang muncul setelah lilin ditiup
      photo: "assets/foto/foto-1.jpg",
      photoCaption: "Orang favoritku, hari ini berulang tahun."
    },

    closingLines: [
      "Happy Birthday.",
      "Semoga tahun ini menjadi tahun terbaikmu.",
      "Aku akan selalu mendoakan yang terbaik untukmu."
    ],

    replayButton: "🔁 Ulang dari awal",
    galleryButton: "🖼️ Lihat foto kamu lagi",
    hugButton: "🤗 Minta peluk"
  }
};
