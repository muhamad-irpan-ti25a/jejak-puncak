# Jejak Puncak — Arsip Pendakian Pribadi

Website statis multi-halaman (HTML, CSS, JavaScript murni). Tanpa build, tanpa install, langsung jalan di GitHub Pages.

## Halaman

| File | Isi |
|---|---|
| `index.html` | Beranda: hero sinematik bergantian, marquee, slider ekspedisi, angka, "sekitar hari ini" |
| `ekspedisi.html` | Daftar editorial dengan pratinjau yang mengikuti kursor; bisa beralih ke tampilan kisi |
| `gunung.html?g=semeru` | Halaman detail otomatis untuk tiap gunung: profil ketinggian, lembar data, galeri |
| `galeri.html` | Mosaik foto dengan filter per gunung dan lightbox |
| `linimasa.html` | Linimasa dari tahun ke tahun |
| `jurnal.html` | Daftar catatan dan mode baca layar penuh |
| `peta.html` | Peta interaktif (butuh internet) |
| `statistik.html` | Angka dan grafik, dihitung otomatis |
| `tentang.html` | Profil, perlengkapan, kontak |

## Mengganti data (hanya satu file)

Buka `js/data.js`:

1. Ubah `SITE` dan `PROFILE` (nama, bio, kutipan, perlengkapan, tautan).
2. Ubah atau tambah blok di `HIKES`. Satu gunung = satu blok `{ ... }`. Petunjuk tiap kolom ada di komentar file.
3. Foto: taruh di folder `img/`, lalu isi `photos: ["img/semeru-1.jpg", "img/semeru-2.jpg"]` dan (opsional) `captions`.
   Foto pertama jadi sampul gunung. Jika `photos` kosong, situs menampilkan ilustrasi pemandangan otomatis.
4. `checkpoints` (nama pos, mdpl, km) dipakai untuk grafik profil ketinggian. Hapus jika tidak ingin grafik.

Semua halaman, peta, statistik, linimasa, dan pencarian ikut berubah otomatis. Gunung baru langsung punya halaman detail sendiri.

> Semua isi di `data.js` saat ini adalah **contoh**, termasuk angka pos dan kilometer. Ganti dengan datamu sebelum dipublikasikan.

## Cek di komputer

Klik dua kali `index.html`. Font dan peta memerlukan internet. Tanpa internet, tampilan tetap jalan dengan font bawaan, hanya peta yang tidak termuat.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, mis. `jejak-puncak`.
2. Upload seluruh isi folder ini (jangan folder luarnya), atau lewat terminal:
   ```bash
   git init
   git add .
   git commit -m "Arsip pendakian pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/jejak-puncak.git
   git push -u origin main
   ```
3. Di GitHub: **Settings → Pages → Build and deployment**. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Situs tampil di `https://USERNAME.github.io/jejak-puncak/`.

Setiap kali `data.js` atau foto berubah lalu di-`push`, situs otomatis diperbarui.

## Tips

- Kompres foto ke lebar sekitar 1800 px (JPG/WebP) agar cepat dimuat.
- Tekan `/` atau `Ctrl+K` untuk pencarian, `Esc` untuk menutup apa pun.
- Pengguna yang mengaktifkan "kurangi gerakan" di sistemnya otomatis mendapat versi tanpa animasi berat.
