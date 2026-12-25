# Membuat APK "Doa & Dzikir Segala Situasi"

Semua langkah dilakukan di website GitHub. Tidak perlu memasang program apa pun.
Repository yang dipakai: `doa-dzikir` milik `deikhapramudia-boop`.

Nama aplikasi : Doa & Dzikir Segala Situasi
ID paket      : io.github.deikhapramudiaboop.doadzikir

## Langkah 1. Tambahkan file ke repository
1. Ekstrak `doa-apk-proyek.zip`.
2. Buka https://github.com/deikhapramudia-boop/doa-dzikir
3. Klik **Add file**, lalu **Upload files**.
4. Seret semua isi folder hasil ekstrak, KECUALI folder `.github` (folder berawalan titik sering gagal terseret). Termasuk folder `assets`, `icons`, dan `fonts`.
   File dengan nama yang sama akan diganti. Itu memang diinginkan.
5. Klik **Commit changes**.

## Langkah 2. Buat file workflow (pembangun APK)
1. Masih di repository: **Add file**, lalu **Create new file**.
2. Pada kotak nama, ketik persis: `.github/workflows/build-apk.yml`
   (saat mengetik tanda `/`, GitHub otomatis membuat folder.)
3. Buka file `build-apk.yml` dari paket ini di editor teks, salin SELURUH isinya, lalu tempel ke kotak besar di GitHub.
4. Klik **Commit changes**, lalu **Commit changes** lagi pada jendela yang muncul.

## Langkah 3. Isi 4 kunci rahasia
Kunci ini dipakai agar APK bertanda tangan resmi dan versi barunya nanti bisa menimpa versi lama di HP orang.
1. Di repository: **Settings**, lalu **Secrets and variables**, lalu **Actions**.
2. Klik **New repository secret** sebanyak 4 kali. Isi nama dan nilainya dari file `KUNCI-RAHASIA-apk.txt`:
   KEYSTORE_PASSWORD, KEY_PASSWORD, KEY_ALIAS, KEYSTORE_BASE64
3. Salin nilai persis seperti di file (tanpa spasi tambahan di awal atau akhir).
4. Simpan `KUNCI-RAHASIA-apk.txt` di tempat aman. Jangan unggah ke GitHub dan jangan bagikan.

## Langkah 4. Jalankan pembangunan APK
1. Buka tab **Actions** di repository.
2. Di daftar kiri pilih **Bangun APK**, lalu klik **Run workflow**, lalu tombol hijau **Run workflow**.
3. Tunggu sampai ada centang hijau (yang pertama kali bisa lebih lama).
4. Kalau muncul tanda silang merah: klik prosesnya, klik langkah yang bertanda merah, lalu kirim tulisan galatnya ke saya.

## Langkah 5. Ambil dan bagikan APK
- Halaman unduhan (aman dibagikan):
  https://github.com/deikhapramudia-boop/doa-dzikir/releases/latest
- Tautan langsung ke berkas APK:
  https://github.com/deikhapramudia-boop/doa-dzikir/releases/latest/download/Doa-Dzikir-Segala-Situasi.apk

## Cara memasang di HP penerima
1. Buka tautan, unduh file .apk.
2. Buka file tersebut. Jika Android menolak, pilih **Pengaturan** pada pesan yang muncul dan izinkan pemasangan dari sumber ini (browser atau pengelola berkas yang dipakai).
3. Ketuk **Pasang**. Peringatan keamanan muncul karena aplikasi tidak berasal dari Play Store.

## Memperbarui aplikasi nanti
Ubah file di repository (mis. `data.js`), lalu ulangi Langkah 4. Nomor versi naik otomatis. APK baru bisa dipasang menimpa yang lama selama kunci rahasianya sama.
