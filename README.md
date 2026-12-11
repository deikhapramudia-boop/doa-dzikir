# Doa & Dzikir Segala Situasi (PWA)

Aplikasi web yang bisa dipasang di Android dan dibuka tanpa internet.
Isi: 241 doa (230 dari buku, 11 tambahan untuk bab Rezeki), disusun dari bangun tidur sampai tidur kembali, menurut situasi, dan menurut perasaan.

## Tampilan
- Halaman awal: 3 thumbnail bagian, kartu "Terakhir dibuka", dan tombol "Favorit".
- Klik sebuah bagian untuk melihat thumbnail seksinya, lalu klik seksi untuk membuka doanya.
- Ketuk bintang di pojok kanan atas sebuah doa untuk menyimpannya ke Favorit.
- Favorit dan "Terakhir dibuka" tersimpan di HP (penyimpanan lokal), tidak dikirim ke mana pun.

## Isi folder
- `index.html`, `app.css`, `app.js`: tampilan dan logika.
- `data.js`: seluruh data doa.
- `manifest.webmanifest`, `sw.js`, `icons/`: agar bisa dipasang dan jalan offline.
- `cek.html`: halaman diagnosis pemasangan (buka di HP untuk melihat file mana yang hilang).
- `fonts/`: font Arab dan Latin yang ditanam, supaya tampilan sama saat offline.

## Pasang online lewat GitHub Pages
1. Buka repository `doa-dzikir`, klik Add file, lalu Upload files.
2. Seret SEMUA isi folder ini (termasuk folder `fonts` dan `icons`), lalu Commit changes.
   Untuk pembaruan, cukup unggah file yang berubah; file bernama sama akan diganti.
3. Tunggu 1-2 menit. Buka `https://NAMA-GITHUB.github.io/doa-dzikir/cek.html` untuk memastikan semua file bertanda centang.

## Memperbarui isi
Ganti `data.js`. Versi cache di `sw.js` ikut berubah otomatis saat paket dibangun ulang, sehingga HP mengambil data baru.

## Catatan ketepatan teks
Lihat `periksa_arab.md` (diberikan terpisah) untuk daftar doa yang spasi teks Arabnya masih perlu dibaca ulang.
