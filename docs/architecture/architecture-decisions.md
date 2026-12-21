# Catatan Keputusan Arsitektur (ADR)

Dokumen ini mencatat keputusan arsitektur penting yang digunakan dalam pengembangan E-Commerce Microservices API.

Setiap keputusan mencakup konteks, keputusan yang dipilih, dan alasan pemilihannya.

## ADR-001: Menggunakan Arsitektur Microservices

**Status:** Diterima

### Konteks

Sistem e-commerce memiliki beberapa fungsi bisnis dengan tanggung jawab berbeda, seperti autentikasi, pengelolaan produk, keranjang, pesanan, dan pembayaran.

Menggabungkan seluruh fungsi tersebut dalam satu aplikasi dapat meningkatkan keterikatan antarbagian sistem.

### Keputusan

Menggunakan arsitektur microservices dengan membagi sistem menjadi beberapa service berdasarkan tanggung jawab bisnis.

### Alasan

- Memisahkan tanggung jawab setiap fungsi bisnis.
- Mempermudah pemeliharaan kode.
- Memungkinkan pengembangan service secara bertahap.
- Mengurangi ketergantungan langsung antarbagian sistem.

## ADR-002: Menggunakan MongoDB sebagai Basis Data Awal

**Status:** Diterima

### Konteks

Setiap service membutuhkan penyimpanan data yang sesuai dengan kebutuhan bisnisnya.

Proyek ini menggunakan MongoDB pada Auth Service dan membutuhkan pendekatan yang konsisten untuk pengembangan awal.

### Keputusan

Menggunakan MongoDB sebagai basis data awal untuk setiap service.

Setiap service memiliki database sendiri dan bertanggung jawab penuh atas data yang disimpannya.

### Alasan

- Memanfaatkan teknologi yang sudah digunakan pada Auth Service.
- Mendukung penyimpanan data berbasis dokumen.
- Mempermudah pengembangan awal.
- Mengikuti prinsip database per service.

## ADR-003: Menggunakan REST API untuk Komunikasi Antarservice

**Status:** Diterima

### Konteks

Setiap service perlu berkomunikasi untuk menjalankan proses bisnis yang melibatkan lebih dari satu service.

### Keputusan

Menggunakan REST API melalui HTTP sebagai mekanisme komunikasi antarservice pada tahap awal.

### Alasan

- Mudah dikembangkan dan diuji.
- Menggunakan standar HTTP yang umum.
- Mempermudah integrasi antarservice.
- Tidak membutuhkan infrastruktur message broker pada tahap awal.

## ADR-004: Menggunakan API Gateway sebagai Pintu Masuk Utama

**Status:** Diterima

### Konteks

Client membutuhkan satu jalur akses untuk berkomunikasi dengan beberapa service.

Mengakses setiap service secara langsung dapat membuat pengelolaan endpoint menjadi lebih kompleks.

### Keputusan

Menerapkan API Gateway sebagai pintu masuk utama bagi permintaan client.

### Alasan

- Menyediakan satu titik akses API.
- Memusatkan pengaturan routing.
- Mempermudah integrasi client.
- Menjadi lokasi penerapan rate limiting dan kebijakan akses.

**Catatan:** API Gateway merupakan bagian dari rancangan arsitektur dan akan diimplementasikan pada tahap integrasi.

## ADR-005: Menggunakan JWT untuk Autentikasi

**Status:** Diterima

### Konteks

Sistem membutuhkan mekanisme autentikasi yang dapat digunakan untuk mengakses endpoint terlindungi.

### Keputusan

Menggunakan JSON Web Token (JWT) sebagai mekanisme autentikasi.

Token diterbitkan oleh Auth Service setelah pengguna berhasil login.

### Alasan

- Mendukung autentikasi berbasis token.
- Dapat digunakan untuk mengakses beberapa service.
- Tidak membutuhkan penyimpanan session pada setiap service.
- Mendukung penerapan middleware autentikasi.

## ADR-006: Menggunakan RBAC untuk Otorisasi

**Status:** Diterima

### Konteks

Pelanggan dan administrator memiliki hak akses yang berbeda terhadap fitur sistem.

### Keputusan

Menggunakan Role-Based Access Control (RBAC) untuk membatasi akses berdasarkan peran pengguna.

Peran awal yang digunakan adalah `CUSTOMER` dan `ADMIN`.

### Alasan

- Memisahkan hak akses berdasarkan tanggung jawab pengguna.
- Mempermudah pengelolaan izin akses.
- Mengurangi risiko akses tidak sah terhadap fitur administratif.

## ADR-007: Menggunakan Sandbox untuk Pembayaran

**Status:** Diterima

### Konteks

Sistem membutuhkan alur pembayaran untuk menguji proses transaksi e-commerce.

Integrasi pembayaran sungguhan belum menjadi kebutuhan MVP.

### Keputusan

Menggunakan mekanisme pembayaran sandbox melalui Payment Service.

### Alasan

- Memungkinkan pengujian alur pembayaran tanpa transaksi uang sungguhan.
- Mengurangi kompleksitas integrasi awal.
- Memisahkan proses pembayaran dari Order Service.
- Menyiapkan struktur untuk integrasi payment gateway pada masa mendatang.

## ADR-008: Memisahkan Cart Service dan Product Service

**Status:** Diterima

### Konteks

Keranjang belanja dan katalog produk memiliki tanggung jawab bisnis yang berbeda.

### Keputusan

Membuat Cart Service sebagai service terpisah, sedangkan pengelolaan produk, kategori, harga, dan persediaan tetap berada dalam Product Service.

### Alasan

- Memisahkan pengelolaan keranjang dari katalog produk.
- Menjaga kepemilikan data setiap service.
- Mempermudah pengembangan fitur keranjang.
- Menghindari duplikasi tanggung jawab pengelolaan persediaan.

## ADR-009: Menggunakan Database per Service

**Status:** Diterima

### Konteks

Setiap service perlu memiliki batas kepemilikan data yang jelas agar tidak memiliki ketergantungan langsung terhadap database service lain.

### Keputusan

Menerapkan prinsip database per service.

Setiap service hanya dapat membaca dan mengubah data melalui database miliknya sendiri.

Pertukaran informasi dilakukan melalui API yang disediakan oleh service pemilik data.

### Alasan

- Menjaga independensi setiap service.
- Mengurangi keterikatan antarservice.
- Mempermudah perubahan struktur database.
- Menjaga batas tanggung jawab data.

## 10. Evaluasi Keputusan

Keputusan arsitektur dapat dievaluasi kembali apabila terdapat perubahan kebutuhan bisnis, kendala teknis, atau kebutuhan skalabilitas.

Perubahan keputusan harus disertai alasan dan dicatat dalam dokumen ini agar riwayat perkembangan arsitektur tetap jelas.