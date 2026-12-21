# Arsitektur Sistem

## 1. Gambaran Arsitektur

E-Commerce Microservices API menggunakan pendekatan arsitektur microservices. Sistem dibagi menjadi beberapa service berdasarkan tanggung jawab dan fungsi bisnis masing-masing.

Setiap service memiliki logika bisnis, API, dan database sendiri. Komunikasi antarservice dilakukan menggunakan REST API.

API Gateway direncanakan sebagai pintu masuk utama untuk menghubungkan client dengan service yang tersedia.

## 2. Komponen Utama Sistem

Sistem terdiri dari komponen berikut:

| Komponen | Tanggung Jawab |
|---|---|
| API Gateway | Menerima permintaan client dan meneruskannya ke service tujuan |
| Auth Service | Mengelola registrasi, login, JWT, dan hak akses pengguna |
| Product Service | Mengelola produk, kategori, harga, dan persediaan |
| Cart Service | Mengelola keranjang belanja pelanggan |
| Order Service | Mengelola checkout, pesanan, dan status pesanan |
| Payment Service | Mengelola transaksi pembayaran sandbox |

## 3. Diagram Arsitektur

```mermaid
flowchart TD
    Client["Client / API Consumer"]
    Gateway["API Gateway"]

    Auth["Auth Service"]
    Product["Product Service"]
    Cart["Cart Service"]
    Order["Order Service"]
    Payment["Payment Service"]

    AuthDB[("Auth Database")]
    ProductDB[("Product Database")]
    CartDB[("Cart Database")]
    OrderDB[("Order Database")]
    PaymentDB[("Payment Database")]

    Client --> Gateway

    Gateway --> Auth
    Gateway --> Product
    Gateway --> Cart
    Gateway --> Order
    Gateway --> Payment

    Auth --> AuthDB
    Product --> ProductDB
    Cart --> CartDB
    Order --> OrderDB
    Payment --> PaymentDB

    Cart -. "REST API" .-> Product
    Order -. "REST API" .-> Product
    Order -. "REST API" .-> Cart
    Order -. "REST API" .-> Payment
```

Diagram tersebut menggambarkan rancangan arsitektur yang dituju. Implementasi API Gateway dan integrasi antarservice dilakukan secara bertahap.

## 4. Prinsip Database per Service

Setiap service memiliki database yang menjadi tanggung jawabnya sendiri.

| Service | Database | Kepemilikan Data |
|---|---|---|
| Auth Service | auth_db | Pengguna, kredensial, dan peran |
| Product Service | product_db | Produk, kategori, dan persediaan |
| Cart Service | cart_db | Keranjang dan item keranjang |
| Order Service | order_db | Pesanan dan rincian pesanan |
| Payment Service | payment_db | Transaksi dan status pembayaran |

Service lain tidak diperbolehkan mengakses database milik service tersebut secara langsung.

## 5. Pola Komunikasi

Komunikasi antarservice pada tahap awal menggunakan REST API melalui HTTP.

Contoh komunikasi:

- Cart Service meminta informasi produk kepada Product Service.
- Order Service memvalidasi produk dan persediaan melalui Product Service.
- Order Service berkomunikasi dengan Payment Service untuk memulai pembayaran.
- API Gateway meneruskan permintaan client ke service yang sesuai.

Setiap komunikasi perlu memperhatikan validasi respons, timeout, dan penanganan kegagalan.

## 6. Alur Permintaan Client

1. Client mengirimkan permintaan ke API Gateway.
2. API Gateway menentukan service tujuan berdasarkan endpoint.
3. Service tujuan memproses permintaan.
4. Service mengakses database miliknya jika diperlukan.
5. Service mengembalikan respons kepada API Gateway.
6. API Gateway meneruskan respons kepada client.

## 7. Keamanan Sistem

Keamanan sistem menerapkan beberapa mekanisme:

- JWT untuk autentikasi pengguna.
- RBAC untuk pembatasan hak akses.
- Validasi input pada setiap service.
- Password disimpan dalam bentuk hash.
- Environment variable untuk konfigurasi dan informasi rahasia.
- Komunikasi antarservice memiliki penanganan kesalahan.

## 8. Rencana Pengembangan Arsitektur

Pengembangan arsitektur dilakukan secara bertahap:

1. Menyelesaikan fungsi inti setiap service.
2. Mengintegrasikan komunikasi REST antarservice.
3. Mengimplementasikan API Gateway.
4. Menambahkan pengujian integrasi.
5. Menambahkan mekanisme penanganan kegagalan komunikasi.
6. Mempertimbangkan message broker dan pola komunikasi asinkron pada pengembangan lanjutan.
7. Mempertimbangkan deployment menggunakan container orchestration.

## 9. Catatan Implementasi

Dokumen ini merupakan rancangan arsitektur sistem. Detail implementasi dapat berubah mengikuti kebutuhan dan hasil pengembangan.

Setiap perubahan besar terhadap keputusan arsitektur perlu dicatat dalam dokumen Architecture Decision Records (ADR).