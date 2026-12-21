# Batas Tanggung Jawab Service

## 1. Tujuan Dokumen

Dokumen ini mendefinisikan batas tanggung jawab, kepemilikan data, dan ketergantungan setiap service dalam E-Commerce Microservices API.

Pemisahan tanggung jawab bertujuan menjaga independensi service, mengurangi keterikatan antarservice, dan mempermudah pemeliharaan sistem.

## 2. Auth Service

### Tanggung Jawab

- Registrasi pengguna.
- Autentikasi pengguna.
- Penerbitan JWT.
- Pengelolaan profil pengguna.
- Pengelolaan peran pengguna.
- Otorisasi berbasis peran.

### Kepemilikan Data

- Identitas pengguna.
- Nama pengguna.
- Email.
- Password dalam bentuk hash.
- Peran pengguna.

### Database

`auth_db`

### Di Luar Tanggung Jawab

- Pengelolaan produk.
- Pengelolaan keranjang.
- Pemrosesan pesanan.
- Pemrosesan pembayaran.

## 3. Product Service

### Tanggung Jawab

- Pengelolaan katalog produk.
- Pengelolaan kategori.
- Pengelolaan harga.
- Pengelolaan persediaan.
- Validasi ketersediaan produk.
- Pengurangan dan pengembalian persediaan.
- Pengelolaan status aktif produk.

### Kepemilikan Data

- Produk.
- Kategori.
- Harga produk.
- Jumlah persediaan.
- Status produk.

### Database

`product_db`

### Di Luar Tanggung Jawab

- Autentikasi pengguna.
- Penyimpanan keranjang pelanggan.
- Pembuatan pesanan.
- Pemrosesan pembayaran.

## 4. Cart Service

### Tanggung Jawab

- Pengelolaan keranjang pelanggan.
- Penambahan produk ke keranjang.
- Perubahan jumlah produk dalam keranjang.
- Penghapusan produk dari keranjang.
- Penyediaan data keranjang untuk proses checkout.

### Kepemilikan Data

- Identitas keranjang.
- Identitas pemilik keranjang.
- Referensi identitas produk.
- Jumlah produk dalam keranjang.

### Database

`cart_db`

### Ketergantungan

- Product Service untuk memperoleh informasi dan memvalidasi produk.

### Di Luar Tanggung Jawab

- Menentukan harga resmi produk.
- Mengubah persediaan produk.
- Membuat pesanan.
- Memproses pembayaran.

## 5. Order Service

### Tanggung Jawab

- Pemrosesan checkout.
- Pembuatan pesanan.
- Perhitungan total pesanan berdasarkan harga yang telah diverifikasi.
- Penyimpanan snapshot informasi produk.
- Pengelolaan status pesanan.
- Penyediaan riwayat pesanan.
- Koordinasi proses checkout dengan service terkait.

### Kepemilikan Data

- Identitas pesanan.
- Identitas pelanggan.
- Rincian pesanan.
- Snapshot nama dan harga produk.
- Jumlah produk yang dipesan.
- Total harga pesanan.
- Status pesanan.

### Database

`order_db`

### Ketergantungan

- Cart Service untuk memperoleh isi keranjang.
- Product Service untuk validasi harga dan persediaan.
- Payment Service untuk memulai transaksi pembayaran.

### Di Luar Tanggung Jawab

- Pengelolaan katalog produk.
- Perubahan persediaan secara langsung melalui database.
- Pengelolaan kredensial pengguna.
- Pemrosesan transaksi pembayaran secara langsung.

## 6. Payment Service

### Tanggung Jawab

- Pembuatan transaksi pembayaran sandbox.
- Pengelolaan status pembayaran.
- Pencatatan transaksi pembayaran.
- Verifikasi callback atau webhook apabila digunakan.
- Pencegahan pemrosesan transaksi berulang.
- Penyediaan informasi hasil pembayaran kepada Order Service.

### Kepemilikan Data

- Identitas transaksi.
- Referensi identitas pesanan.
- Nominal pembayaran.
- Metode pembayaran.
- Status pembayaran.
- Waktu transaksi.
- Referensi transaksi sandbox.

### Database

`payment_db`

### Di Luar Tanggung Jawab

- Pengelolaan produk.
- Pengelolaan keranjang.
- Pembuatan pesanan.
- Perubahan status pesanan secara langsung melalui database Order Service.

## 7. API Gateway

### Tanggung Jawab

- Menjadi pintu masuk utama permintaan client.
- Meneruskan permintaan ke service tujuan.
- Mengatur routing API.
- Menerapkan rate limiting.
- Menangani kesalahan komunikasi dasar.
- Meneruskan informasi autentikasi yang diperlukan.

### Kepemilikan Data

API Gateway tidak memiliki database bisnis tersendiri pada tahap MVP.

### Di Luar Tanggung Jawab

- Menjalankan logika bisnis utama.
- Mengakses database service secara langsung.
- Mengelola produk.
- Membuat pesanan.
- Memproses pembayaran.

## 8. Ringkasan Kepemilikan Data

| Data | Service Pemilik | Database |
|---|---|---|
| Pengguna | Auth Service | auth_db |
| Peran pengguna | Auth Service | auth_db |
| Produk | Product Service | product_db |
| Kategori | Product Service | product_db |
| Harga produk | Product Service | product_db |
| Persediaan | Product Service | product_db |
| Keranjang | Cart Service | cart_db |
| Item keranjang | Cart Service | cart_db |
| Pesanan | Order Service | order_db |
| Rincian pesanan | Order Service | order_db |
| Transaksi pembayaran | Payment Service | payment_db |

## 9. Aturan Interaksi Antarservice

1. Setiap service hanya mengakses database miliknya sendiri.
2. Pertukaran data antarservice dilakukan melalui REST API.
3. Service tidak boleh mengubah data milik service lain secara langsung.
4. Setiap data bisnis memiliki satu service pemilik sebagai sumber kebenaran utama.
5. Referensi antarservice menggunakan identitas data yang relevan.
6. Setiap service bertanggung jawab atas validasi data dan aturan bisnis dalam domainnya.
7. Kegagalan komunikasi antarservice harus ditangani secara eksplisit.
8. Informasi yang disalin ke service lain tidak menggantikan kepemilikan data asli.

## 10. Evaluasi Batas Tanggung Jawab

Batas tanggung jawab service dapat dievaluasi kembali apabila terdapat perubahan kebutuhan bisnis atau kendala teknis.

Pemisahan service tambahan hanya dilakukan apabila terdapat alasan teknis atau kebutuhan bisnis yang jelas.

Dokumen ini mendefinisikan rancangan target MVP, bukan pernyataan bahwa seluruh service telah diimplementasikan.