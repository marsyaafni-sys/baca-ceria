# BacaCeria

Aplikasi web edukasi interaktif berbasis mobile-first untuk membantu anak belajar membaca Bahasa Indonesia secara menyenangkan—mulai dari mengenal huruf, mengeja suku kata, membaca kata, hingga menyusun kalimat sederhana.

## 👥 Tim Pengembang

**Nama Kelompok:** Kelompok 4

| No | Nama Anggota | NPM | 
| ----- | ----- | ----- | 
| 1 | AFIFAH ACHMAD NURZAKI  | 202343501536  | 
| 2 | SHABRINA NURUL FATAH | 202343501539 | 
| 3 | MARSYA NUR AFNI  | 202343501545  | 
| 4 | LAQISYA NAELA PUTERI SANTOSA | 202343501564  | 
| 5 | MIFTAHUL ZANAH AZZAHRA  | 202343501573  | 
| 6 | CANTIK ALYA ISNAENI  | 202343501574 | 

## ✨ Fitur Utama

* **4 Kategori Belajar Bertahap**

  * **Alfabet**: Pengenalan huruf vokal dan konsonan A–Z lengkap dengan fonetik Bahasa Indonesia, ilustrasi emoji, dan contoh kata.

  * **Suku Kata**: Belajar mengeja dan menggabungkan huruf menjadi 1, 2, hingga 3 suku kata dengan animasi sorotan (*highlight*) berurutan.

  * **Kata**: Latihan membaca dari 1 kata hingga frasa 4 kata.

  * **Kalimat**: Kuis interaktif menyusun dan melengkapi kalimat sederhana.

* **Kuis Interaktif (10 Soal per Sesi)**

  * Pilihan ganda (kenali huruf, huruf awal, gabung suku kata, hitung suku kata, lengkapi kata/kalimat, cocokkan gambar).

  * *Drag & drop* sekaligus *tap-to-arrange* untuk soal **Susun Kata** dan **Susun Kalimat**.

  * Umpan balik instan, efek konfeti, skor bintang (1–3 ⭐), serta ulasan jawaban yang salah.

* **Audio & Narasi Ramah Anak**

  * *Text-to-Speech* Bahasa Indonesia (`Web Speech API`) dengan pilihan suara perangkat dan pengaturan tempo (**Pelan** / **Normal**).

  * Efek suara interaktif (`Web Audio API`) tanpa perlu file audio eksternal.

* **Profil & Penyimpanan Lokal**

  * Login/profil sederhana (nama panggilan dan pilihan ikon karakter).

  * Progres bintang tersimpan otomatis di browser menggunakan `localStorage`.

  * Fitur reset progres belajar melalui modal pengaturan.

* **Tampilan Responsif**

  * Dioptimalkan untuk layar ponsel dan tampil seperti bingkai *mobile app* saat dibuka di layar desktop.

## 🛠️ Teknologi yang Digunakan

* **HTML5**

* **CSS3** (animasi kustom, tombol 3D, tampilan responsif)

* **Tailwind CSS** (utility classes)

* **JavaScript (Vanilla ES6+)**

* **Web Speech API** (suara baca Bahasa Indonesia)

* **Web Audio API** (efek suara tombol & kuis)

* **localStorage** (penyimpanan profil & progres bintang)

## 📂 Struktur Proyek

```
├── index.html      # Struktur utama halaman, splash screen, & modal
├── style.css       # Gaya kustom, palet warna, animasi, & layout mobile shell
├── script.js       # Data materi, logika kuis, drag & drop, audio, & render UI
└── README.md       # Dokumentasi proyek

```

## 🚀 Cara Menjalankan secara Lokal

1. **Clone** atau unduh repositori ini:

   ```
   git clone https://github.com/username/bacaceria.git
   
   ```

2. Masuk ke folder proyek:

   ```
   cd bacaceria
   
   ```

3. Buka file `index.html` langsung di browser modern (Chrome, Edge, Safari, atau Firefox), atau jalankan menggunakan ekstensi **Live Server** di VS Code.

> **Catatan Suara**: Untuk kualitas pelafalan Bahasa Indonesia terbaik, gunakan browser **Google Chrome** atau **Microsoft Edge** karena dukungan suara `id-ID` pada Web Speech API biasanya lebih lengkap.

## 📄 Lisensi

Proyek ini dibuat untuk tujuan edukasi dan dapat dikembangkan lebih lanjut sesuai kebutuhan.