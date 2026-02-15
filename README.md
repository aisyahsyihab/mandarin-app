# 学中文 - Mandarin Learning App

Web app untuk belajar Bahasa Mandarin HSK 1-2 dengan fitur lengkap dan interaktif.

## ✨ Fitur

### 🃏 Flashcard
- Kartu kosakata bolak-balik (Hanzi → Pinyin → Arti)
- Navigasi mudah antar kartu
- Progress tracking otomatis
- Audio pronunciation dengan Web Speech API

### ❓ Quiz
- Soal pilihan ganda untuk test kosakata
- 3 tipe pertanyaan:
  - Hanzi ke Arti Indonesia
  - Arti Indonesia ke Hanzi
  - Pinyin ke Hanzi
- Real-time feedback jawaban benar/salah
- Tracking akurasi dan skor

### ✍️ Stroke Order
- Animasi urutan penulisan karakter menggunakan Hanzi Writer
- Mode latihan interaktif - tulis sendiri karakternya
- Feedback real-time untuk setiap stroke
- Audio pronunciation

### 📊 Progress
- Tracking flashcard yang sudah dipelajari
- Tracking quiz yang sudah dikerjakan
- Statistik karakter yang sudah dikuasai
- Akurasi quiz dengan visualisasi grafik
- Level pembelajaran dengan progress bar
- Opsi reset progress

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool & dev server
- **Tailwind CSS 4** - Styling
- **Hanzi Writer** - Stroke order animations
- **Web Speech API** - Text-to-speech untuk pronunciation
- **LocalStorage** - Progress persistence

## 📦 Instalasi

```bash
# Install dependencies
NODE_ENV=development npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Cara Menjalankan

1. Pastikan Node.js sudah terinstall (v18+)
2. Clone/download project ini
3. Buka terminal di folder project
4. Jalankan: `NODE_ENV=development npm install`
5. Jalankan: `npm run dev`
6. Buka browser ke: `http://localhost:5173`

## 📚 Data Kosakata

App ini dilengkapi dengan **60 kosakata HSK 1** yang mencakup:
- Kata ganti (我, 你, 他, 她)
- Angka (一 sampai 十)
- Kata kerja umum (吃, 喝, 看, 学, dst)
- Kata sifat (大, 小, 好, 高, dst)
- Kata tanya (什么, 谁, 哪, dst)

## 🎯 Cara Penggunaan

### Flashcard
1. Klik kartu untuk flip dari Hanzi → Pinyin → Arti
2. Gunakan tombol "Selanjutnya" untuk pindah ke kartu berikutnya
3. Klik icon 🔊 untuk mendengar pronunciation

### Quiz
1. Pilih salah satu dari 4 opsi jawaban
2. Sistem akan langsung memberikan feedback benar/salah
3. Lihat penjelasan lengkap setelah menjawab
4. Klik "Pertanyaan Selanjutnya" untuk lanjut

### Stroke Order
1. Klik "Tunjukkan Urutan" untuk melihat animasi cara menulis
2. Klik "Latihan Menulis" untuk mode interaktif
3. Tulis di canvas dengan mouse/touch mengikuti urutan yang benar
4. Sistem akan validasi setiap stroke

### Progress
1. Lihat statistik lengkap pembelajaran
2. Monitor akurasi quiz
3. Track berapa karakter yang sudah dikuasai
4. Reset progress jika ingin mulai dari awal

## 🎨 Fitur UI/UX

- ✅ Fully responsive - works on mobile & desktop
- ✅ Dark theme modern dengan gradient colors
- ✅ Smooth animations & transitions
- ✅ Interactive hover effects
- ✅ Progress bars & visual feedback
- ✅ Clean, minimal design

## 📱 Mobile Support

App ini fully responsive dan mobile-friendly. Semua fitur bisa digunakan dengan touch gestures di smartphone/tablet.

## 💾 Data Persistence

Progress belajar disimpan di browser LocalStorage, jadi tidak akan hilang meskipun browser ditutup. Data yang disimpan:
- Jumlah flashcard yang dipelajari
- Jumlah quiz yang dikerjakan
- Jawaban benar/salah
- Daftar karakter yang sudah dikuasai

## 🔧 Troubleshooting

**Dependencies tidak terinstall?**
```bash
NODE_ENV=development npm install
```

**Port 5173 sudah digunakan?**
Vite akan otomatis menggunakan port lain (5174, 5175, dst)

**Audio tidak berfungsi?**
Pastikan browser support Web Speech API (Chrome, Edge, Safari)

## 📝 License

MIT

## 🙏 Credits

- Hanzi data from HSK standard vocabulary
- Stroke order data from [Hanzi Writer](https://hanziwriter.org/)
- Built with ❤️ for Mandarin learners

---

加油! Selamat belajar Bahasa Mandarin! 🇨🇳
