# Doa & Dzikir Segala Situasi (PWA)

Aplikasi web yang bisa dipasang di Android dan dibuka tanpa internet.
Isi: 241 doa (230 dari buku, 11 tambahan untuk bab Rezeki), disusun dari bangun tidur sampai tidur kembali, menurut situasi, dan menurut perasaan.

## Isi folder
- `index.html`, `app.css`, `app.js`: tampilan dan logika.
- `data.js`: seluruh data doa. Ini satu-satunya file isi.
- `manifest.webmanifest`, `sw.js`, `icons/`: yang membuatnya bisa dipasang dan jalan offline.
- `fonts/`: font Arab dan Latin yang ditanam, jadi tampilan sama saat offline.

## Uji di komputer
Jalankan `python3 -m http.server 8000` di folder ini, lalu buka http://localhost:8000 di Chrome.
(Service worker tidak jalan jika `index.html` dibuka langsung dari folder dengan klik dua kali.)

## Pasang online lewat GitHub Pages
1. Buat repository publik baru di GitHub, mis. `doa-dzikir`.
2. Unggah SEMUA isi folder ini ke repository (index.html harus berada di tingkat paling atas).
3. Buka Settings, lalu Pages. Pada "Build and deployment" pilih Source: "Deploy from a branch", branch `main`, folder `/ (root)`, lalu Save.
4. Tunggu beberapa menit. Alamatnya: https://NAMAKAMU.github.io/doa-dzikir/
5. Buka alamat itu di Chrome Android, lalu pilih menu titik tiga, "Pasang aplikasi" (Install app).

## Mengubah nama aplikasi
Ubah `name` dan `short_name` di `manifest.webmanifest`, dan teks di `<title>` pada `index.html`.

## Memperbarui isi
Ganti `data.js`, lalu ubah angka versi di baris pertama `sw.js` (mis. `doa-v2`) agar HP mengambil data baru.
