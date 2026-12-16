# Laporan Pengujian Black-Box Testing

**Nama Aplikasi:** Nusantara.explore — Katalog Wisata & Kuliner Lokal (`katalog-wisata-ui`)  
**Nama Penguji:** Fajar A  
**NIM:** 2406047  
**Tanggal Pengujian:** 16 Desember 2026  

---

## 1. Tujuan Pengujian
Pengujian ini dilakukan menggunakan metode **Black-Box Testing** untuk memastikan seluruh elemen antarmuka, tombol navigasi, halaman katalog lengkap beserta fitur filter kategori, kartu destinasi wisata dan kuliner, animasi interaksi, serta penanganan rute halaman pada aplikasi web **Nusantara.explore** berjalan sesuai spesifikasi fungsional.

## 2. Tabel Skenario & Hasil Pengujian (Test Case)

| ID | Fitur Diuji | Skenario & Data Uji (Positif / Negatif) | Hasil yang Diharapkan (Expected Result) | Hasil Aktual (Actual Result) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Halaman Utama / Beranda *(Positif)* | Membuka URL utama aplikasi (`http://localhost:3000/`) melalui browser. | Halaman beranda **Nusantara.explore** tampil lengkap beserta *hero section*, tombol navigasi utama, dan daftar **Destinasi Populer** (*Kawah Putih Ciwidey*, *Kuliner Malam Jalan Braga*, *Tebing Keraton Dago*). | Seluruh elemen halaman beranda termuat dengan rapi tanpa error tampilan. | **PASS** |
| **TC-02** | Navigasi Tombol Jelajahi Katalog *(Positif)* | Menekan tombol **Jelajahi Katalog** dan **Rekomendasi Kuliner** pada bagian *hero section* di halaman beranda. | Sistem mengarahkan pengguna ke halaman `/katalog` (**Daftar Wisata & Rekomendasi Kuliner**) yang menampilkan seluruh 8 destinasi wisata dan kuliner. | Browser berhasil berpindah ke `http://localhost:3000/katalog` dan menampilkan daftar lengkap 8 destinasi beserta tombol filter kategori. | **PASS** |
| **TC-03** | Filter Kategori di Halaman Katalog *(Positif)* | Menekan tombol filter **Semua**, **Wisata Alam**, dan **Kuliner** pada halaman `/katalog`. | Daftar kartu destinasi tersaring secara otomatis sesuai kategori yang dipilih (misal: *Kawah Putih Ciwidey* & *Situ Patenggang* untuk Wisata Alam, *Sate Maranggi Purwakarta* untuk Kuliner). | Fitur penyaringan kategori berfungsi dengan akurat dan langsung memperbarui kartu yang tampil. | **PASS** |
| **TC-04** | Fitur Peta Destinasi *(Positif)* | Menekan tombol **Peta Destinasi** pada bagian pojok kanan atas *navbar*. | Sistem membuka tampilan atau halaman peta persebaran destinasi wisata lokal. | Halaman/tampilan peta destinasi berhasil dibuka sesuai aksi klik. | **PASS** |
| **TC-05** | Detail Lokasi Destinasi *(Positif)* | Menekan tautan/tombol **Lihat Detail Lokasi** pada salah satu kartu destinasi. | Sistem menampilkan informasi detail lokasi destinasi wisata yang dipilih. | Informasi detail lokasi berhasil ditampilkan dengan akurat. | **PASS** |
| **TC-06** | Interaksi Animasi Kartu & Responsivitas UI *(Positif)* | Mengarahkan kursor (*hover*) ke atas kartu destinasi serta mengubah ukuran layar browser (Desktop ke Mobile). | Kartu menampilkan efek animasi *hover* secara halus dan tata letak katalog menyesuaikan ukuran layar tanpa terpotong. | Efek animasi *hover* berjalan lancar dan tampilan tetap responsif di berbagai ukuran layar. | **PASS** |
| **TC-07** | Akses Rute Halaman Tidak Valid *(Negatif)* | Mengakses URL halaman yang tidak terdaftar secara langsung pada browser (misal: `http://localhost:3000/halaman-tidak-ada`). | Aplikasi tidak mengalami *crash* dan menampilkan halaman informasi kesalahan **404 Not Found**. | Aplikasi tetap stabil dan menampilkan halaman 404 dengan jelas. | **PASS** |

---

## 3. Ringkasan Hasil Pengujian
- **Total Skenario Pengujian:** 7 Test Case (6 Skenario Positif, 1 Skenario Negatif)
- **Jumlah Lulus (PASS):** 7
- **Jumlah Gagal (FAIL):** 0
- **Persentase Keberhasilan:** 100%

## 4. Kesimpulan
Berdasarkan hasil pengujian fungsional menggunakan metode Black-Box Testing, seluruh fitur antarmuka, navigasi antarhalaman (`/katalog`), penyaringan kategori, serta penanganan rute pada aplikasi web **Nusantara.explore (Katalog Wisata & Kuliner Lokal)** telah berjalan dengan baik sesuai spesifikasi rancangan[cite: 1, 7].