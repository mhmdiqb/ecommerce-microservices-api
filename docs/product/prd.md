# Dokumen Kebutuhan Produk (PRD)

## 1. Informasi Proyek

| Informasi | Keterangan |
|---|---|
| Nama Proyek | E-Commerce Microservices API |
| Jenis Sistem | Backend E-Commerce |
| Model Bisnis | Single-Vendor |
| Arsitektur | Microservices |
| Antarmuka Komunikasi | REST API |
| Basis Data | MongoDB |
| Status | Dalam Pengembangan |

## 2. Tujuan Dokumen

Dokumen ini menjelaskan kebutuhan fungsional dan nonfungsional sistem e-commerce sebagai pedoman dalam proses pengembangan.

Dokumen ini juga menjadi acuan untuk menentukan tanggung jawab setiap service, alur bisnis, dan kriteria penerimaan fitur.

## 3. Gambaran Sistem

Sistem merupakan backend e-commerce yang membagi fungsi bisnis ke dalam beberapa service independen.

Setiap service bertanggung jawab atas fungsi bisnis dan data masing-masing. Komunikasi antarservice dilakukan melalui REST API.

API Gateway akan menjadi pintu masuk utama bagi permintaan dari client setelah tahap integrasi.

## 4. Aktor Sistem

### 4.1 Pelanggan (Customer)

Pelanggan merupakan pengguna yang melakukan aktivitas pembelian produk.

Hak akses:
- Registrasi dan login.
- Melihat daftar dan detail produk.
- Mengelola keranjang belanja.
- Membuat pesanan.
- Melakukan pembayaran sandbox.
- Melihat riwayat pesanan.

### 4.2 Administrator (Admin)

Administrator bertanggung jawab mengelola operasional toko.

Hak akses:
- Mengelola produk.
- Mengelola kategori.
- Mengelola persediaan produk.
- Melihat dan mengelola pesanan.
- Memantau transaksi pembayaran.

## 5. Kebutuhan Fungsional

### 5.1 Auth Service

- Pengguna dapat melakukan registrasi.
- Pengguna dapat melakukan login.
- Sistem menghasilkan JWT setelah autentikasi berhasil.
- Sistem memvalidasi JWT pada endpoint yang dilindungi.
- Sistem menerapkan otorisasi berdasarkan peran pengguna.
- Pengguna dapat melihat profilnya melalui endpoint terautentikasi.

**Kriteria penerimaan:**
- Email tidak boleh digunakan oleh lebih dari satu akun.
- Password disimpan dalam bentuk hash.
- Permintaan tanpa token yang valid ditolak.
- Pengguna dengan peran yang tidak sesuai tidak dapat mengakses endpoint tertentu.

### 5.2 Product Service

- Admin dapat menambahkan produk.
- Admin dapat memperbarui informasi produk.
- Admin dapat menghapus atau menonaktifkan produk.
- Admin dapat mengelola kategori.
- Admin dapat memperbarui jumlah persediaan.
- Pelanggan dapat melihat daftar produk.
- Pelanggan dapat melihat detail produk.

**Kriteria penerimaan:**
- Produk memiliki identitas unik.
- Harga dan jumlah persediaan harus valid.
- Produk yang tidak aktif tidak dapat dibeli.
- Perubahan persediaan hanya dilakukan melalui Product Service.

### 5.3 Cart Service

- Pelanggan dapat membuat keranjang belanja.
- Pelanggan dapat menambahkan produk ke keranjang.
- Pelanggan dapat memperbarui jumlah produk.
- Pelanggan dapat menghapus produk dari keranjang.
- Pelanggan dapat melihat isi keranjang.

**Kriteria penerimaan:**
- Keranjang hanya dapat diakses oleh pemiliknya.
- Jumlah produk harus lebih besar dari nol.
- Informasi produk dan harga diverifikasi melalui Product Service.
- Cart Service tidak mengakses database Product Service secara langsung.

### 5.4 Order Service

- Pelanggan dapat melakukan checkout.
- Sistem membuat pesanan berdasarkan isi keranjang.
- Sistem menyimpan rincian produk dan harga saat pesanan dibuat.
- Pelanggan dapat melihat riwayat pesanan.
- Sistem menyediakan informasi status pesanan.
- Admin dapat melihat dan mengelola pesanan.

**Kriteria penerimaan:**
- Pesanan memiliki nomor atau identitas unik.
- Harga pesanan dihitung berdasarkan data yang telah diverifikasi.
- Pesanan menyimpan snapshot nama produk, harga, dan jumlah.
- Kegagalan proses checkout harus ditangani secara konsisten.

### 5.5 Payment Service

- Sistem dapat membuat transaksi pembayaran sandbox.
- Sistem menyimpan informasi transaksi.
- Sistem menyediakan status pembayaran.
- Sistem memproses perubahan status pembayaran.
- Sistem memverifikasi callback atau webhook apabila digunakan.

**Kriteria penerimaan:**
- Setiap transaksi terhubung dengan pesanan.
- Status transaksi harus mengikuti alur yang valid.
- Callback harus diverifikasi.
- Pemrosesan callback tidak boleh menyebabkan transaksi yang sama diproses berulang kali.

### 5.6 API Gateway

- Menjadi pintu masuk utama permintaan client.
- Meneruskan permintaan ke service tujuan.
- Menangani routing API.
- Menyediakan penanganan kesalahan komunikasi dasar.
- Menjadi lokasi penerapan rate limiting pada tahap integrasi.

**Kriteria penerimaan:**
- Permintaan diteruskan ke service yang sesuai.
- Kesalahan service tidak menghasilkan respons yang menyesatkan.
- Endpoint internal tidak boleh diakses secara tidak semestinya dari luar.

## 6. Kebutuhan Nonfungsional

### 6.1 Keamanan

- Password harus di-hash sebelum disimpan.
- JWT harus diverifikasi sebelum akses endpoint terlindungi.
- Hak akses harus diperiksa berdasarkan peran.
- Informasi rahasia disimpan melalui environment variable.
- Validasi input diterapkan pada endpoint yang menerima data pengguna.

### 6.2 Kinerja

- API harus memberikan respons dalam waktu yang wajar.
- Query database perlu dirancang secara efisien.
- Komunikasi antarservice harus memiliki batas waktu (timeout).

### 6.3 Keandalan

- Kegagalan komunikasi antarservice harus ditangani.
- Sistem harus menghindari pemrosesan transaksi berulang.
- Data penting pesanan dan pembayaran harus dijaga konsistensinya.

### 6.4 Pemeliharaan

- Setiap service memiliki struktur kode yang terorganisasi.
- API memiliki dokumentasi.
- Konfigurasi dipisahkan dari kode sumber.
- Setiap service dapat diuji secara mandiri.

### 6.5 Pengujian

- Endpoint utama memiliki pengujian.
- Middleware autentikasi dan otorisasi diuji.
- Validasi input dan penanganan kesalahan diuji.
- Alur integrasi antarservice diuji secara bertahap.

## 7. Alur Bisnis Utama

1. Pelanggan melakukan registrasi atau login melalui Auth Service.
2. Pelanggan melihat produk melalui Product Service.
3. Pelanggan menambahkan produk ke Cart Service.
4. Pelanggan memulai checkout.
5. Order Service memvalidasi data produk dan persediaan melalui Product Service.
6. Order Service membuat pesanan.
7. Payment Service membuat transaksi pembayaran sandbox.
8. Status pembayaran diperbarui berdasarkan hasil transaksi.
9. Status pesanan disesuaikan dengan hasil pembayaran.

## 8. Batasan Sistem

- Sistem hanya mendukung satu penjual.
- Pembayaran pada versi awal menggunakan sandbox.
- Komunikasi antarservice menggunakan REST API.
- Setiap service mengelola database sendiri.
- Frontend bukan bagian dari ruang lingkup pengembangan MVP.
- Integrasi message broker dan Kubernetes ditunda ke tahap berikutnya.

## 9. Kriteria Penyelesaian MVP

MVP dinyatakan selesai apabila:

- Seluruh service utama telah tersedia.
- Fitur inti setiap service berjalan sesuai tanggung jawabnya.
- Autentikasi dan otorisasi berfungsi.
- Alur produk, keranjang, pesanan, dan pembayaran dapat dijalankan.
- Komunikasi antarservice berjalan melalui REST API.
- Pengujian dasar berhasil.
- Dokumentasi teknis tersedia dan sesuai dengan implementasi.