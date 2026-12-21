# Pola Komunikasi Antarservice

## 1. Tujuan Dokumen

Dokumen ini mendefinisikan mekanisme komunikasi antarservice dalam E-Commerce Microservices API.

Pola komunikasi dirancang untuk menjaga independensi service, mengurangi ketergantungan langsung, dan mendukung keandalan proses bisnis.

## 2. Strategi Komunikasi

Pada tahap MVP, sistem menggunakan komunikasi sinkron melalui REST API dengan protokol HTTP dan format pertukaran data JSON.

Komunikasi asinkron menggunakan message broker belum menjadi bagian dari implementasi awal.

Pemilihan REST API bertujuan mengurangi kompleksitas infrastruktur serta mempermudah pengembangan, pengujian, dan integrasi antarservice.

## 3. Jenis Komunikasi

### 3.1 Komunikasi Eksternal

Komunikasi antara client dan sistem dilakukan melalui API Gateway setelah komponen tersebut diimplementasikan.

API Gateway bertanggung jawab meneruskan permintaan kepada service tujuan.

### 3.2 Komunikasi Internal

Komunikasi antarservice dilakukan melalui endpoint internal yang disediakan oleh masing-masing service.

Setiap service hanya dapat memperoleh atau mengubah data milik service lain melalui API yang telah ditentukan.

## 4. Hubungan Komunikasi Antarservice

| Service Pemanggil | Service Tujuan | Tujuan Komunikasi |
|---|---|---|
| API Gateway | Auth Service | Autentikasi dan profil pengguna |
| API Gateway | Product Service | Pengelolaan dan akses produk |
| API Gateway | Cart Service | Pengelolaan keranjang |
| API Gateway | Order Service | Checkout dan akses pesanan |
| API Gateway | Payment Service | Akses pembayaran |
| Cart Service | Product Service | Validasi produk |
| Order Service | Cart Service | Mengambil isi keranjang |
| Order Service | Product Service | Validasi harga dan persediaan |
| Order Service | Payment Service | Membuat transaksi pembayaran |
| Payment Service | Order Service | Menyampaikan hasil pembayaran |

## 5. Alur Autentikasi

```mermaid
sequenceDiagram
    participant C as Client
    participant G as API Gateway
    participant A as Auth Service
    participant D as Auth Database

    C->>G: Permintaan login
    G->>A: Teruskan permintaan
    A->>D: Cari pengguna
    D-->>A: Data pengguna
    A->>A: Verifikasi password
    A->>A: Terbitkan JWT
    A-->>G: Respons autentikasi
    G-->>C: JWT dan informasi pengguna
```

JWT digunakan oleh client untuk mengakses endpoint yang membutuhkan autentikasi.

Setiap service yang menyediakan endpoint terlindungi bertanggung jawab memvalidasi token dan hak akses yang diperlukan.

## 6. Alur Penambahan Produk ke Keranjang

```mermaid
sequenceDiagram
    participant C as Client
    participant G as API Gateway
    participant K as Cart Service
    participant P as Product Service
    participant D as Cart Database

    C->>G: Tambahkan produk
    G->>K: Teruskan permintaan
    K->>P: Validasi produk
    P-->>K: Informasi produk
    K->>D: Simpan item keranjang
    D-->>K: Hasil penyimpanan
    K-->>G: Respons keranjang
    G-->>C: Hasil permintaan
```

Penambahan produk ke keranjang tidak secara langsung mengurangi persediaan.

Ketersediaan produk dan harga harus diperiksa kembali ketika pelanggan melakukan checkout.

## 7. Alur Checkout

```mermaid
sequenceDiagram
    participant C as Client
    participant G as API Gateway
    participant O as Order Service
    participant K as Cart Service
    participant P as Product Service
    participant B as Payment Service

    C->>G: Permintaan checkout
    G->>O: Teruskan permintaan
    O->>K: Ambil isi keranjang
    K-->>O: Data keranjang
    O->>P: Validasi harga dan persediaan
    P-->>O: Hasil validasi
    O->>O: Buat pesanan
    O->>P: Alokasikan persediaan
    P-->>O: Hasil alokasi
    O->>B: Buat transaksi sandbox
    B-->>O: Informasi pembayaran
    O-->>G: Informasi pesanan
    G-->>C: Hasil checkout
```

Diagram tersebut menggambarkan alur checkout ketika seluruh operasi berhasil.

Order Service bertanggung jawab mengoordinasikan proses checkout dan menangani kegagalan pada setiap tahap.

Alokasi persediaan harus bersifat atomik. Jika alokasi gagal, pesanan tidak boleh dilanjutkan ke tahap pembayaran.

Jika pembuatan pembayaran gagal, sistem harus menangani pesanan dan persediaan melalui mekanisme kompensasi atau pemulihan yang sesuai.

## 8. Alur Pembayaran

```mermaid
sequenceDiagram
    participant C as Client
    participant G as API Gateway
    participant P as Payment Service
    participant O as Order Service

    C->>G: Permintaan pembayaran sandbox
    G->>P: Teruskan permintaan
    P->>P: Validasi transaksi
    P->>P: Perbarui status pembayaran
    P->>O: Sampaikan hasil pembayaran
    O->>O: Perbarui status pesanan
    O-->>P: Konfirmasi
    P-->>G: Informasi pembayaran
    G-->>C: Hasil pembayaran
```

Payment Service bertanggung jawab atas status transaksi pembayaran.

Order Service bertanggung jawab atas status pesanan berdasarkan hasil pembayaran yang diterima.

Pemberitahuan pembayaran harus dapat diproses secara idempoten.

## 9. Standar Komunikasi HTTP

| Metode | Penggunaan |
|---|---|
| GET | Mengambil data |
| POST | Membuat data atau menjalankan operasi bisnis |
| PATCH | Memperbarui sebagian data |
| PUT | Mengganti data secara menyeluruh |
| DELETE | Menghapus data |

### Header Komunikasi

| Header | Fungsi |
|---|---|
| Content-Type | Menentukan format data |
| Authorization | Membawa token autentikasi |
| X-Request-ID | Identitas permintaan untuk pelacakan |
| Idempotency-Key | Mencegah pemrosesan operasi berulang |

Penggunaan header disesuaikan dengan kebutuhan setiap endpoint.

## 10. Penanganan Kesalahan

Setiap service harus menggunakan kode status HTTP yang sesuai.

| Status HTTP | Keterangan |
|---|---|
| 200 | Permintaan berhasil |
| 201 | Data berhasil dibuat |
| 400 | Permintaan tidak valid |
| 401 | Autentikasi diperlukan atau tidak valid |
| 403 | Akses ditolak |
| 404 | Data tidak ditemukan |
| 409 | Konflik data atau status |
| 429 | Terlalu banyak permintaan |
| 500 | Kesalahan internal service |
| 502 | Respons service tujuan tidak valid |
| 503 | Service tidak tersedia |
| 504 | Waktu tunggu service tujuan habis |

Kesalahan internal tidak boleh membocorkan informasi sensitif, kredensial, atau detail konfigurasi sistem.

## 11. Timeout dan Retry

Setiap permintaan antarservice harus memiliki batas waktu agar kegagalan satu service tidak menyebabkan permintaan menunggu tanpa batas.

Konfigurasi awal yang diusulkan:

| Konfigurasi | Nilai Awal |
|---|---|
| Timeout permintaan internal | 5 detik |
| Maksimum retry | 2 kali |
| Strategi retry | Exponential backoff |

Retry hanya diterapkan pada kegagalan sementara dan operasi yang aman untuk diulang.

Operasi yang mengubah data tidak boleh diulang secara otomatis tanpa mekanisme idempotensi.

Nilai konfigurasi dapat disesuaikan berdasarkan hasil pengujian.

## 12. Idempotensi

Idempotensi digunakan untuk mencegah efek bisnis yang berulang ketika permintaan yang sama dikirim lebih dari satu kali.

Operasi yang membutuhkan perhatian khusus:

- Pembuatan pesanan.
- Alokasi persediaan.
- Pengembalian persediaan.
- Pembuatan transaksi pembayaran.
- Pemrosesan hasil pembayaran.

Setiap operasi tersebut perlu memiliki identitas permintaan atau mekanisme pemeriksaan yang sesuai.

## 13. Mekanisme Kompensasi

Sistem tidak menggunakan transaksi database lintas service.

Apabila suatu proses bisnis gagal setelah perubahan data dilakukan, service yang mengoordinasikan proses harus menjalankan mekanisme kompensasi.

Contoh:

- Mengembalikan persediaan apabila checkout dibatalkan.
- Membatalkan pesanan apabila pembayaran tidak dapat dilanjutkan.
- Melakukan sinkronisasi ulang status pesanan apabila pemberitahuan pembayaran gagal.

Kegagalan kompensasi harus dicatat dan dapat diproses ulang secara aman.

## 14. Keamanan Komunikasi

- Endpoint terlindungi harus memvalidasi autentikasi dan otorisasi.
- Endpoint internal tidak boleh diekspos secara langsung kepada client.
- Komunikasi internal harus memiliki mekanisme autentikasi antarservice.
- Informasi identitas pengguna tidak boleh dipercaya hanya berdasarkan header yang dikirim client.
- URL service dan konfigurasi rahasia dikelola melalui environment variable.
- HTTPS digunakan pada lingkungan produksi.

## 15. Pengembangan Lanjutan

Setelah kebutuhan MVP terpenuhi, pola komunikasi dapat dikembangkan menggunakan:

- Message broker.
- Event-driven architecture.
- Circuit breaker.
- Saga Pattern.
- Transactional Outbox Pattern.
- Distributed tracing.
- Service discovery.

Teknologi tersebut hanya ditambahkan apabila terdapat kebutuhan yang jelas.

## 16. Catatan Implementasi

Dokumen ini merupakan rancangan komunikasi target sistem.

Diagram menggambarkan kondisi arsitektur setelah integrasi API Gateway dan seluruh service selesai.

Implementasi komunikasi antarservice, idempotensi, kompensasi, dan autentikasi internal akan dilakukan secara bertahap sesuai roadmap proyek.