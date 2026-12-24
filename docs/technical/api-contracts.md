# Kontrak API

## 1. Tujuan Dokumen

Dokumen ini mendefinisikan rancangan kontrak REST API pada E-Commerce Microservices API.

Kontrak API menjadi pedoman dalam pengembangan, integrasi, dokumentasi, dan pengujian setiap service.

## 2. Standar Umum API

| Komponen | Standar |
|---|---|
| Arsitektur API | REST |
| Protokol | HTTP/HTTPS |
| Format data | JSON |
| Autentikasi | Bearer Token JWT |
| Otorisasi | RBAC |
| Penamaan endpoint | Huruf kecil dan kebab-case |
| Penamaan field JSON | camelCase |
| Format waktu | ISO 8601 |
| Mata uang | IDR |

## 3. Autentikasi dan Otorisasi

Endpoint yang membutuhkan autentikasi menggunakan header berikut:

```http
Authorization: Bearer <access_token>
```

Hak akses dibagi menjadi empat kelompok:

| Hak Akses | Keterangan |
|---|---|
| PUBLIC | Dapat diakses tanpa autentikasi |
| CUSTOMER | Membutuhkan autentikasi sebagai pelanggan |
| ADMIN | Membutuhkan autentikasi sebagai administrator |
| INTERNAL | Hanya dapat diakses oleh service yang terautentikasi |

Endpoint yang mengakses data pribadi harus memvalidasi kepemilikan data selain memeriksa peran pengguna.


## 4. Auth Service

Status: Telah diimplementasikan.

Base URL lokal: `http://localhost:3002`

Base path: `/api/auth`

| Metode | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | /register | PUBLIC | Registrasi pengguna |
| POST | /login | PUBLIC | Login pengguna |
| GET | /me | CUSTOMER/ADMIN | Mengambil profil pengguna |
| GET | /admin | ADMIN | Pengujian akses administrator |

### 4.1 Registrasi

**Endpoint:** `POST /api/auth/register`

**Content-Type:** `application/json`

**Autentikasi:** Tidak diperlukan.

Contoh request:

```json
{
  "name": "Pelanggan Baru",
  "email": "customer@example.com",
  "password": "ExamplePassword123!"
}
```

Aturan validasi:

| Field | Tipe | Aturan |
|---|---|---|
| name | String | Wajib, tidak kosong, maksimal 100 karakter setelah trim |
| email | String | Wajib, format email valid, maksimal 254 karakter |
| password | String | Wajib, minimal 8 karakter dan maksimal 72 byte |

Aturan bisnis:

- Email dinormalisasi menjadi huruf kecil.
- Email harus unik.
- Password disimpan menggunakan bcrypt dengan cost factor 12.
- Pengguna baru mendapatkan role CUSTOMER.
- Client tidak dapat menentukan role saat registrasi.
- Password tidak disertakan dalam respons.

Contoh respons berhasil (201):

```json
{
  "message": "Registrasi berhasil",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Pelanggan Baru",
    "email": "customer@example.com",
    "role": "CUSTOMER"
  }
}
```

Contoh respons gagal (409):

```json
{
  "message": "Email sudah terdaftar"
}
```

Kode status:

| Kode | Keterangan |
|---|---|
| 201 | Registrasi berhasil |
| 400 | Data registrasi tidak valid |
| 409 | Email sudah terdaftar |
| 500 | Kesalahan internal server |

### 4.2 Login

**Endpoint:** `POST /api/auth/login`

**Content-Type:** `application/json`

**Autentikasi:** Tidak diperlukan.

Contoh request:

```json
{
  "email": "customer@example.com",
  "password": "ExamplePassword123!"
}
```

Aturan validasi:

- Email wajib berupa string dengan format valid.
- Panjang email maksimal 254 karakter.
- Password wajib berupa string yang tidak kosong.
- Password maksimal 72 byte.

Aturan bisnis:

- Password diverifikasi menggunakan bcrypt.
- JWT menggunakan algoritma HS256.
- Subject JWT berisi ID pengguna.
- Payload JWT memuat role pengguna.
- Masa berlaku JWT mengikuti JWT_EXPIRES_IN.
- Masa berlaku default adalah 1 jam.

Contoh respons berhasil (200):

```json
{
  "message": "Login berhasil",
  "token": "ACCESS_TOKEN",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Pelanggan Baru",
    "email": "customer@example.com",
    "role": "CUSTOMER"
  }
}
```

Contoh respons gagal (401):

```json
{
  "message": "Email atau password salah"
}
```

Kode status:

| Kode | Keterangan |
|---|---|
| 200 | Login berhasil |
| 400 | Input tidak valid |
| 401 | Kredensial tidak valid |
| 500 | Kesalahan internal server |

### 4.3 Profil Pengguna

**Endpoint:** `GET /api/auth/me`

**Autentikasi:** Diperlukan.

**Akses:** CUSTOMER dan ADMIN.

Request header:

```http
Authorization: Bearer <access_token>
```

Endpoint tidak membutuhkan request body.

Identitas pengguna diperoleh dari subject JWT yang telah diverifikasi.

Contoh respons berhasil (200):

```json
{
  "message": "Data pengguna berhasil diambil",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Pelanggan Baru",
    "email": "customer@example.com",
    "role": "CUSTOMER"
  }
}
```

Contoh respons gagal (401):

```json
{
  "message": "Token autentikasi tidak ditemukan"
}
```

Kode status:

| Kode | Keterangan |
|---|---|
| 200 | Profil berhasil diambil |
| 401 | Token tidak tersedia atau tidak valid |
| 404 | Pengguna tidak ditemukan |
| 500 | Kesalahan internal server |

### 4.4 Akses Administrator

**Endpoint:** `GET /api/auth/admin`

**Autentikasi:** Diperlukan.

**Akses:** ADMIN.

Request header:

```http
Authorization: Bearer <access_token>
```

Endpoint digunakan untuk memverifikasi implementasi Role-Based Access Control (RBAC).

Contoh respons berhasil (200):

```json
{
  "message": "Admin access granted",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "role": "ADMIN"
  }
}
```

Contoh respons gagal (403):

```json
{
  "message": "Anda tidak memiliki izin untuk mengakses resource ini"
}
```

Kode status:

| Kode | Keterangan |
|---|---|
| 200 | Akses administrator diberikan |
| 401 | Autentikasi tidak valid |
| 403 | Pengguna tidak memiliki hak akses ADMIN |
| 500 | Kesalahan internal server |

### 4.5 Validasi Token JWT

Middleware autentikasi melakukan pemeriksaan:

- Format Authorization menggunakan Bearer Token.
- Tanda tangan JWT valid.
- Algoritma JWT sesuai dengan HS256.
- Token belum kedaluwarsa.
- Subject JWT merupakan ObjectId MongoDB yang valid.
- Role JWT merupakan CUSTOMER atau ADMIN.

Middleware otorisasi memeriksa kesesuaian role pengguna dengan hak akses endpoint.

Perubahan role pengguna tidak otomatis memperbarui role pada token yang telah diterbitkan. Pengguna perlu memperoleh token baru.

### 4.6 Penanganan Kesalahan

Auth Service menggunakan middleware penanganan kesalahan terpusat.

| Kode | Kondisi |
|---|---|
| 400 | Format JSON tidak valid |
| 404 | Endpoint tidak ditemukan |
| 413 | Ukuran request JSON melebihi 100 KB |
| 500 | Kesalahan internal server |

Contoh respons JSON tidak valid:

```json
{
  "message": "Format JSON tidak valid"
}
```

Informasi rahasia dan detail internal server tidak disertakan dalam respons kesalahan.

### 4.7 Konfigurasi Environment

| Variabel | Keterangan |
|---|---|
| PORT | Port HTTP antara 1 dan 65535 |
| MONGODB_URI | URI koneksi MongoDB |
| JWT_SECRET | Secret JWT minimal 32 karakter |
| JWT_EXPIRES_IN | Durasi token, default 1h |

Konfigurasi diperiksa sebelum koneksi database dan HTTP server dijalankan.

Aplikasi berhenti dengan exit code 1 apabila konfigurasi tidak valid.

Template konfigurasi tersedia pada file `.env.example`.


## 5. Product Service

**Base path:** `/api/products`

| Metode | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | /api/products | PUBLIC | Mengambil daftar produk |
| GET | /api/products/:id | PUBLIC | Mengambil detail produk |
| POST | /api/products | ADMIN | Membuat produk |
| PATCH | /api/products/:id | ADMIN | Memperbarui produk |
| DELETE | /api/products/:id | ADMIN | Menonaktifkan produk |
| PATCH | /api/products/:id/stock | ADMIN | Memperbarui persediaan |
| GET | /api/categories | PUBLIC | Mengambil daftar kategori |
| GET | /api/categories/:id | PUBLIC | Mengambil detail kategori |
| POST | /api/categories | ADMIN | Membuat kategori |
| PATCH | /api/categories/:id | ADMIN | Memperbarui kategori |
| DELETE | /api/categories/:id | ADMIN | Menonaktifkan kategori |

### 5.1 Membuat Produk

**Endpoint:** `POST /api/products`

Contoh request:

```json
{
  "name": "Keyboard Mechanical",
  "slug": "keyboard-mechanical",
  "sku": "KB-001",
  "description": "Keyboard mechanical untuk penggunaan sehari-hari",
  "categoryId": "CATEGORY_ID",
  "price": 450000,
  "stock": 20
}
```

Harga menggunakan bilangan bulat dalam rupiah.

### 5.2 Daftar Produk

**Endpoint:** `GET /api/products`

Parameter query yang direncanakan:

| Parameter | Keterangan |
|---|---|
| page | Nomor halaman |
| limit | Jumlah data per halaman |
| search | Kata kunci pencarian |
| categoryId | Filter kategori |
| minPrice | Harga minimum |
| maxPrice | Harga maksimum |

Endpoint publik hanya menampilkan produk aktif.

## 6. Cart Service

**Base path:** `/api/cart`

| Metode | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | /api/cart | CUSTOMER | Mengambil keranjang |
| POST | /api/cart/items | CUSTOMER | Menambahkan produk |
| PATCH | /api/cart/items/:productId | CUSTOMER | Memperbarui jumlah produk |
| DELETE | /api/cart/items/:productId | CUSTOMER | Menghapus produk |
| DELETE | /api/cart | CUSTOMER | Mengosongkan keranjang |

### 6.1 Menambahkan Produk

**Endpoint:** `POST /api/cart/items`

Contoh request:

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

Aturan:

- Identitas pelanggan diperoleh dari JWT.
- Produk harus tersedia dan aktif.
- Jumlah produk harus berupa bilangan bulat positif.
- Harga resmi diperoleh dari Product Service.
- Penambahan produk tidak langsung mengurangi persediaan.

## 7. Order Service

**Base path:** `/api/orders`

| Metode | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | /api/orders/checkout | CUSTOMER | Membuat pesanan |
| GET | /api/orders | CUSTOMER | Mengambil riwayat pesanan sendiri |
| GET | /api/orders/:id | CUSTOMER/ADMIN | Mengambil detail pesanan |
| POST | /api/orders/:id/cancel | CUSTOMER | Membatalkan pesanan |
| GET | /api/admin/orders | ADMIN | Mengambil seluruh pesanan |
| PATCH | /api/admin/orders/:id/status | ADMIN | Memperbarui status operasional pesanan |

### 7.1 Checkout

**Endpoint:** `POST /api/orders/checkout`

Header yang direncanakan:

```http
Authorization: Bearer <access_token>
Idempotency-Key: <unique_key>
```

Isi keranjang diperoleh melalui Cart Service.

Harga dan persediaan diverifikasi melalui Product Service.

Total pesanan dihitung oleh server dan tidak boleh ditentukan oleh client.

### 7.2 Status Pesanan

Status yang didukung:

- PENDING_PAYMENT
- PAID
- PROCESSING
- SHIPPED
- COMPLETED
- CANCELLED

Perubahan status harus mengikuti aturan transisi yang valid.

Status PAID hanya dapat ditetapkan berdasarkan hasil pembayaran yang telah diverifikasi.

## 8. Payment Service

**Base path:** `/api/payments`

| Metode | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | /api/payments/:id | CUSTOMER/ADMIN | Mengambil detail pembayaran |
| GET | /api/payments/order/:orderId | CUSTOMER/ADMIN | Mengambil pembayaran berdasarkan pesanan |
| POST | /api/payments/:id/simulate | CUSTOMER | Menjalankan simulasi pembayaran |
| GET | /api/admin/payments | ADMIN | Mengambil daftar transaksi |

Endpoint simulasi hanya tersedia pada lingkungan sandbox.

Pelanggan hanya dapat mengakses pembayaran yang berkaitan dengan pesanannya sendiri.

Nominal pembayaran ditentukan berdasarkan data Order Service, bukan berdasarkan input client.

### 8.1 Status Pembayaran

Status yang didukung:

- PENDING
- SUCCESS
- FAILED
- EXPIRED
- CANCELLED

Perubahan status pembayaran harus mengikuti aturan bisnis dan tidak boleh menghasilkan pembayaran berhasil secara berulang untuk pesanan yang sama.

## 9. Endpoint Internal Antarservice

Endpoint internal tidak boleh diteruskan oleh API Gateway kepada client publik.

| Service Tujuan | Metode | Endpoint | Keterangan |
|---|---|---|---|
| Product Service | POST | /internal/products/validate | Validasi produk, harga, dan persediaan |
| Product Service | POST | /internal/inventory/allocate | Alokasi persediaan |
| Product Service | POST | /internal/inventory/release | Pengembalian persediaan |
| Cart Service | GET | /internal/carts/:userId | Mengambil isi keranjang |
| Payment Service | POST | /internal/payments | Membuat transaksi pembayaran |
| Order Service | POST | /internal/orders/:id/payment-result | Menerima hasil pembayaran |

Endpoint internal membutuhkan autentikasi antarservice.

Operasi alokasi persediaan, pengembalian persediaan, pembuatan pembayaran, dan penerimaan hasil pembayaran harus mendukung idempotensi.


## 10. Health Check

Setiap service direncanakan menyediakan endpoint:

```http
GET /health
```

### 10.1 Health Check Auth Service

Status: Telah diimplementasikan.

Autentikasi: Tidak diperlukan.

Contoh respons ketika database terhubung (200):

```json
{
  "service": "auth-service",
  "status": "healthy",
  "database": "connected"
}
```

Contoh respons ketika database tidak terhubung (503):

```json
{
  "service": "auth-service",
  "status": "unhealthy",
  "database": "disconnected"
}
```

Endpoint digunakan untuk mengetahui kondisi dasar service dan koneksi database.

Informasi sensitif tidak boleh disertakan.

Health check pada service lainnya akan diimplementasikan secara bertahap.


## 11. Standar Respons API

Format respons berikut merupakan target standardisasi untuk pengembangan service berikutnya.

Auth Service saat ini menggunakan format respons aktual berupa
message, user, dan token sesuai kebutuhan endpoint.

Format success, data, error, dan meta di bawah merupakan
target standardisasi untuk pengembangan service berikutnya,
bukan format respons yang telah diterapkan pada Auth Service.


### Respons Berhasil

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "data": {}
}
```

### Respons Gagal

```json
{
  "success": false,
  "message": "Permintaan tidak valid",
  "error": {
    "code": "VALIDATION_ERROR"
  }
}
```

### Respons Pagination

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "data": [],
  "meta": {
    "page": 1,
    "limit": 10,
    "totalItems": 50,
    "totalPages": 5
  }
}
```

## 12. Kode Status HTTP

| Kode | Keterangan |
|---|---|
| 200 | Permintaan berhasil |
| 201 | Data berhasil dibuat |
| 204 | Permintaan berhasil tanpa isi respons |
| 400 | Permintaan tidak valid |
| 401 | Autentikasi tidak valid |
| 403 | Akses ditolak |
| 404 | Data tidak ditemukan |
| 409 | Konflik data atau status |
| 413 | Ukuran request melebihi batas yang diizinkan |
| 429 | Batas permintaan terlampaui |
| 500 | Kesalahan internal |
| 502 | Respons service tujuan tidak valid |
| 503 | Service tidak tersedia |
| 504 | Waktu tunggu service tujuan habis |

## 13. Aturan Validasi

- Setiap input harus divalidasi oleh service tujuan.
- Identitas pengguna diperoleh dari token yang telah diverifikasi.
- Harga dan total transaksi tidak boleh dipercaya dari input client.
- Persediaan tidak boleh bernilai negatif.
- Jumlah produk harus berupa bilangan bulat positif.
- Informasi sensitif tidak boleh dikembalikan dalam respons.
- Pesan kesalahan tidak boleh membocorkan detail internal sistem.

## 14. Dokumentasi dan Pengujian API

Kontrak API akan dikembangkan menjadi dokumentasi OpenAPI atau Swagger setelah endpoint terkait diimplementasikan.

Pengujian API mencakup:

- Permintaan berhasil.
- Input tidak valid.
- Autentikasi tidak valid.
- Hak akses tidak sesuai.
- Pelanggaran kepemilikan data.
- Konflik data.
- Kegagalan komunikasi antarservice.
- Permintaan berulang pada operasi idempoten.

### 14.1 Pengujian Auth Service

Framework pengujian:

- Vitest.
- Supertest.
- V8 Code Coverage.

Database pengujian menggunakan auth_test_db yang terpisah
dari database pengembangan.

| Kelompok Pengujian | Jumlah Skenario | Hasil |
|---|---:|---|
| Health check | 1 | Lulus |
| Registrasi | 14 | Lulus |
| Login | 10 | Lulus |
| Profil pengguna | 7 | Lulus |
| Akses administrator | 4 | Lulus |
| Validasi JWT payload | 7 | Lulus |
| Penanganan kesalahan | 3 | Lulus |
| Validasi environment | 24 | Lulus |
| Total | 70 | Lulus |

Perintah menjalankan pengujian:

```bash
npm test
```

Perintah menjalankan laporan code coverage:

```bash
npm run test:coverage
```

Hasil pengujian terakhir:

- Test files: 2 lulus.
- Total pengujian: 70.
- Pengujian berhasil: 70.
- Pengujian gagal: 0.
- Durasi: 7,93 detik.

Hasil tersebut merupakan hasil pengujian pada tahap
finalisasi Auth Service, bukan jaminan seluruh kemungkinan
kesalahan sistem telah tercakup.



## 15. Status Implementasi

| Service | Status |
|---|---|
| Auth Service | Telah diimplementasikan |
| Product Service | Direncanakan |
| Cart Service | Direncanakan |
| Order Service | Direncanakan |
| Payment Service | Direncanakan |
| API Gateway | Direncanakan |

### 15.1 Auth Service

Fitur yang telah diimplementasikan:

- Registrasi pengguna.
- Login pengguna.
- Password hashing menggunakan bcrypt.
- Autentikasi JWT.
- Pengambilan profil pengguna.
- Role-Based Access Control.
- Validasi input.
- Penanganan kesalahan terpusat.
- Health check.
- Validasi environment.
- Template environment.
- Integration testing.
- Unit testing konfigurasi.

Sebanyak 70 skenario pengujian otomatis telah berhasil.

### 15.2 Pengembangan Berikutnya

Endpoint service lainnya masih merupakan rancangan target MVP.

Format respons standar, parameter query, endpoint internal,
dan mekanisme autentikasi antarservice akan difinalisasi
secara bertahap saat implementasi.

Perubahan kontrak API harus diperbarui dalam dokumentasi ini.
