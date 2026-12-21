# Visi Produk

## 1. Gambaran Umum Produk

Proyek ini merupakan platform e-commerce dengan model bisnis **single-vendor** yang dibangun menggunakan arsitektur microservices.

Platform dirancang untuk menyediakan sistem backend yang terstruktur, aman, dan mudah dikembangkan. Sistem mencakup pengelolaan autentikasi pengguna, katalog produk, keranjang belanja, pemrosesan pesanan, dan transaksi pembayaran.

Proyek ini juga bertujuan untuk menunjukkan kemampuan pengembangan backend, penerapan arsitektur microservices, perancangan API, komunikasi antarservice, serta praktik pengembangan perangkat lunak yang baik.

## 2. Latar Belakang Masalah

Platform e-commerce membutuhkan beberapa fungsi bisnis yang saling terhubung.

Menggabungkan seluruh logika bisnis ke dalam satu aplikasi dapat menyulitkan pemeliharaan, pengembangan fitur, dan peningkatan kapasitas sistem seiring bertambahnya kebutuhan.

Proyek ini mengatasi tantangan tersebut dengan memisahkan fungsi bisnis ke dalam beberapa service yang memiliki tanggung jawab masing-masing.

## 3. Tujuan Produk

Tujuan utama pengembangan proyek ini:

- Membangun backend platform e-commerce single-vendor yang berfungsi.
- Menerapkan arsitektur microservices dengan batas tanggung jawab yang jelas.
- Mengimplementasikan autentikasi yang aman dan otorisasi berbasis peran.
- Mengembangkan REST API untuk setiap service.
- Menerapkan prinsip satu database untuk setiap service.
- Membangun komunikasi antarservice yang terstruktur.
- Mendukung alur pembayaran menggunakan lingkungan sandbox.
- Menyediakan dokumentasi API dan pengujian otomatis.

## 4. Target Pengguna

Platform memiliki dua jenis pengguna utama:

### Pelanggan (Customer)

- Melakukan registrasi dan login.
- Melihat katalog produk.
- Mengelola keranjang belanja.
- Membuat pesanan.
- Melakukan pembayaran melalui sistem sandbox.
- Melihat riwayat dan status pesanan.

### Administrator (Admin)

- Mengelola produk dan kategori.
- Mengelola persediaan produk.
- Melihat dan mengelola pesanan pelanggan.
- Memantau transaksi pembayaran.

## 5. Ruang Lingkup Versi Awal (MVP)

Versi awal sistem terdiri dari beberapa service berikut:

| Service | Tanggung Jawab |
|---|---|
| Auth Service | Registrasi, login, autentikasi JWT, dan RBAC |
| Product Service | Katalog produk, kategori, harga, dan persediaan |
| Cart Service | Pengelolaan keranjang belanja |
| Order Service | Checkout, pembuatan pesanan, dan status pesanan |
| Payment Service | Pemrosesan pembayaran sandbox dan pencatatan transaksi |
| API Gateway | Pintu masuk utama dan pengaturan routing permintaan |

## 6. Fitur di Luar Ruang Lingkup MVP

Fitur berikut belum menjadi prioritas pada versi awal:

- Integrasi payment gateway sungguhan.
- Fitur marketplace multi-vendor.
- Aplikasi frontend.
- Sistem rekomendasi produk tingkat lanjut.
- Message broker terdistribusi.
- Implementasi Saga dan Outbox secara menyeluruh.
- Deployment menggunakan Kubernetes.
- Sistem monitoring dan observability tingkat lanjut.

Fitur tersebut dapat dipertimbangkan pada tahap pengembangan berikutnya.

## 7. Prinsip Teknis Pengembangan

Proyek ini menerapkan prinsip berikut:

1. Setiap microservice memiliki logika bisnis dan database sendiri.
2. Komunikasi antarservice menggunakan REST API yang terdokumentasi.
3. Tidak ada service yang mengakses database milik service lain secara langsung.
4. Autentikasi menggunakan JSON Web Token (JWT).
5. Otorisasi menggunakan Role-Based Access Control (RBAC).
6. Format respons dan penanganan kesalahan API dibuat konsisten.
7. Konfigurasi dan informasi rahasia dikelola melalui environment variable.
8. Setiap service harus dapat dipelihara dan diuji secara mandiri.

## 8. Kriteria Keberhasilan

MVP dianggap berhasil apabila:

- Pelanggan dapat melakukan registrasi dan login.
- Endpoint yang dilindungi menerapkan autentikasi dan otorisasi.
- Admin dapat mengelola produk dan persediaan.
- Pelanggan dapat mengelola keranjang belanja.
- Pelanggan dapat membuat pesanan melalui proses checkout.
- Pesanan dapat memulai transaksi pembayaran sandbox.
- Antarservice dapat berkomunikasi melalui API yang terdokumentasi.
- Sistem memiliki pengujian otomatis dasar dan dokumentasi teknis.

## 9. Arah Pengembangan Proyek

Pengembangan proyek akan mengutamakan ketepatan fungsi, kemudahan pemeliharaan, keamanan, dan kejelasan batas tanggung jawab setiap service.

Arsitektur dapat berkembang seiring bertambahnya kebutuhan. Namun, penambahan teknologi atau infrastruktur hanya dilakukan apabila terdapat kebutuhan yang jelas.