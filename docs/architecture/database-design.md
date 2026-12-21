# Desain Basis Data

## 1. Gambaran Umum

E-Commerce Microservices API menggunakan MongoDB sebagai basis data pada tahap MVP.

Sistem menerapkan prinsip database per service, yaitu setiap service memiliki basis data sendiri dan bertanggung jawab atas pengelolaan datanya.

Komunikasi dan pertukaran data antarservice dilakukan melalui REST API, bukan melalui akses langsung ke database service lain.

## 2. Pembagian Basis Data

| Service | Database | Collection |
|---|---|---|
| Auth Service | auth_db | users |
| Product Service | product_db | products, categories |
| Cart Service | cart_db | carts |
| Order Service | order_db | orders |
| Payment Service | payment_db | payments |
| API Gateway | Tidak ada | Tidak ada |

Pada lingkungan pengembangan, seluruh database dapat menggunakan satu instance MongoDB melalui Docker dengan pemisahan database secara logis.

## 3. Auth Service

**Database:** `auth_db`

### Collection: users

| Field | Tipe Data | Keterangan |
|---|---|---|
| _id | ObjectId | Identitas pengguna |
| name | String | Nama pengguna |
| email | String | Email unik pengguna |
| password | String | Password dalam bentuk hash |
| role | String | CUSTOMER atau ADMIN |
| createdAt | Date | Waktu pembuatan akun |
| updatedAt | Date | Waktu perubahan terakhir |

### Aturan Data

- Email wajib diisi dan bersifat unik.
- Password tidak boleh disimpan dalam bentuk teks biasa.
- Peran default pengguna adalah CUSTOMER.
- Password tidak boleh disertakan dalam respons API.

### Index

- Unique index pada `email`.

## 4. Product Service

**Database:** `product_db`

### Collection: categories

| Field | Tipe Data | Keterangan |
|---|---|---|
| _id | ObjectId | Identitas kategori |
| name | String | Nama kategori |
| slug | String | Identitas kategori berbasis teks |
| description | String | Deskripsi kategori |
| isActive | Boolean | Status kategori |
| createdAt | Date | Waktu pembuatan |
| updatedAt | Date | Waktu perubahan terakhir |

### Collection: products

| Field | Tipe Data | Keterangan |
|---|---|---|
| _id | ObjectId | Identitas produk |
| categoryId | ObjectId | Referensi kategori |
| name | String | Nama produk |
| slug | String | Identitas produk berbasis teks |
| sku | String | Kode unik produk |
| description | String | Deskripsi produk |
| price | Number | Harga produk dalam rupiah |
| stock | Number | Jumlah persediaan |
| isActive | Boolean | Status produk |
| createdAt | Date | Waktu pembuatan |
| updatedAt | Date | Waktu perubahan terakhir |

### Aturan Data

- SKU dan slug produk bersifat unik.
- Harga tidak boleh negatif dan disimpan sebagai bilangan bulat dalam rupiah.
- Persediaan harus berupa bilangan bulat nonnegatif.
- Produk harus memiliki kategori yang valid.
- Produk tidak aktif tidak dapat dibeli.
- Pengurangan persediaan harus dilakukan secara atomik untuk mencegah stok negatif.

### Index

- Unique index pada `categories.slug`.
- Unique index pada `products.slug`.
- Unique index pada `products.sku`.
- Index pada `products.categoryId`.

## 5. Cart Service

**Database:** `cart_db`

### Collection: carts

| Field | Tipe Data | Keterangan |
|---|---|---|
| _id | ObjectId | Identitas keranjang |
| userId | String | Referensi pengguna |
| items | Array | Daftar item keranjang |
| createdAt | Date | Waktu pembuatan |
| updatedAt | Date | Waktu perubahan terakhir |

### Struktur items

| Field | Tipe Data | Keterangan |
|---|---|---|
| productId | String | Referensi produk |
| quantity | Number | Jumlah produk |

### Aturan Data

- Setiap pelanggan memiliki satu keranjang aktif.
- Jumlah produk harus berupa bilangan bulat positif.
- Produk yang sama tidak boleh memiliki item terpisah dalam satu keranjang.
- Harga resmi diperoleh melalui Product Service.
- Keranjang hanya dapat diakses oleh pemiliknya.

### Index

- Unique index pada `userId`.

## 6. Order Service

**Database:** `order_db`

### Collection: orders

| Field | Tipe Data | Keterangan |
|---|---|---|
| _id | ObjectId | Identitas pesanan |
| orderNumber | String | Nomor unik pesanan |
| userId | String | Referensi pelanggan |
| items | Array | Rincian produk yang dipesan |
| totalAmount | Number | Total harga pesanan dalam rupiah |
| status | String | Status pesanan |
| createdAt | Date | Waktu pembuatan |
| updatedAt | Date | Waktu perubahan terakhir |

### Struktur items

| Field | Tipe Data | Keterangan |
|---|---|---|
| productId | String | Referensi produk |
| productName | String | Snapshot nama produk |
| price | Number | Snapshot harga satuan |
| quantity | Number | Jumlah produk |
| subtotal | Number | Harga dikalikan jumlah produk |

### Status Pesanan

| Status | Keterangan |
|---|---|
| PENDING_PAYMENT | Menunggu pembayaran |
| PAID | Pembayaran berhasil |
| PROCESSING | Pesanan sedang diproses |
| SHIPPED | Pesanan telah dikirim |
| COMPLETED | Pesanan selesai |
| CANCELLED | Pesanan dibatalkan |

### Aturan Data

- Nomor pesanan harus unik.
- Pesanan menyimpan snapshot nama dan harga produk.
- Perubahan harga pada Product Service tidak mengubah pesanan yang telah dibuat.
- Total pesanan dihitung oleh server.
- Perubahan status harus mengikuti alur yang valid.
- Pelanggan hanya dapat mengakses pesanan miliknya.

### Index

- Unique index pada `orderNumber`.
- Compound index pada `userId` dan `createdAt`.
- Index pada `status`.

## 7. Payment Service

**Database:** `payment_db`

### Collection: payments

| Field | Tipe Data | Keterangan |
|---|---|---|
| _id | ObjectId | Identitas pembayaran |
| orderId | String | Referensi pesanan |
| transactionId | String | Identitas unik transaksi |
| amount | Number | Nominal pembayaran dalam rupiah |
| method | String | Metode pembayaran sandbox |
| status | String | Status pembayaran |
| idempotencyKey | String | Kunci pencegahan transaksi berulang |
| paidAt | Date | Waktu pembayaran berhasil |
| createdAt | Date | Waktu pembuatan |
| updatedAt | Date | Waktu perubahan terakhir |

### Status Pembayaran

| Status | Keterangan |
|---|---|
| PENDING | Menunggu pembayaran |
| SUCCESS | Pembayaran berhasil |
| FAILED | Pembayaran gagal |
| EXPIRED | Pembayaran kedaluwarsa |
| CANCELLED | Pembayaran dibatalkan |

### Aturan Data

- Setiap transaksi memiliki identitas unik.
- Nominal pembayaran diperoleh dari data pesanan yang telah diverifikasi.
- Pemrosesan transaksi harus bersifat idempoten.
- Pembayaran yang berhasil tidak boleh diproses ulang.
- Satu pesanan dapat memiliki beberapa percobaan pembayaran, tetapi hanya boleh memiliki satu pembayaran berhasil.

### Index

- Unique index pada `transactionId`.
- Unique index pada `idempotencyKey`.
- Index pada `orderId`.
- Partial unique index pada `orderId` untuk transaksi berstatus SUCCESS.

## 8. Hubungan Data Antarservice

| Sumber | Referensi | Tujuan |
|---|---|---|
| Product | categoryId | Category |
| Cart | userId | Auth Service |
| Cart Item | productId | Product Service |
| Order | userId | Auth Service |
| Order Item | productId | Product Service |
| Payment | orderId | Order Service |

Referensi antarservice disimpan sebagai identitas data, bukan sebagai hubungan database langsung.

Validasi referensi antarservice dilakukan melalui REST API.

## 9. Strategi Konsistensi Data

- Setiap service bertanggung jawab atas konsistensi database miliknya.
- Operasi yang melibatkan beberapa service tidak menggunakan transaksi database lintas service.
- Pengurangan persediaan dilakukan secara atomik pada Product Service.
- Kegagalan checkout harus memiliki mekanisme kompensasi apabila persediaan telah dikurangi.
- Pembayaran yang berhasil harus disinkronkan dengan status pesanan.
- Permintaan berulang pada operasi penting harus ditangani secara idempoten.
- Detail reservasi persediaan, kompensasi, dan pemulihan kegagalan ditentukan pada tahap integrasi.

## 10. Keamanan Basis Data

- Konfigurasi koneksi database disimpan melalui environment variable.
- Kredensial database tidak disimpan dalam repository Git.
- Setiap service hanya memiliki akses ke database yang menjadi tanggung jawabnya.
- Input pengguna divalidasi sebelum disimpan.
- Informasi sensitif tidak ditampilkan dalam respons API.
- Volume penyimpanan MongoDB digunakan untuk menjaga persistensi data pada lingkungan Docker.

## 11. Catatan Implementasi

Struktur data dalam dokumen ini merupakan rancangan awal MVP.

Collection users mengacu pada model yang telah digunakan oleh Auth Service. Struktur collection lainnya merupakan rancangan yang akan diimplementasikan secara bertahap.

Perubahan struktur data, index, dan aturan bisnis harus disesuaikan dengan kebutuhan implementasi serta dicatat dalam dokumentasi.