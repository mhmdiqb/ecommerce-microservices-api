# Backlog Pengembangan

## 1. Tujuan

Dokumen ini berisi daftar tugas pengembangan E-Commerce Microservices API berdasarkan prioritas, kebutuhan bisnis, dan ketergantungan antarfitur.

Backlog digunakan sebagai acuan pelaksanaan pengembangan secara bertahap.

## 2. Tingkat Prioritas

| Prioritas | Keterangan |
|---|---|
| P0 | Kebutuhan kritis yang wajib diselesaikan untuk MVP |
| P1 | Kebutuhan penting untuk kualitas dan kelengkapan MVP |
| P2 | Peningkatan yang dapat dilakukan setelah fitur utama selesai |
| P3 | Pengembangan lanjutan di luar MVP |

## 3. Status Tugas

| Status | Keterangan |
|---|---|
| TODO | Belum dikerjakan |
| IN PROGRESS | Sedang dikerjakan |
| REVIEW | Dalam pemeriksaan atau pengujian |
| DONE | Selesai dan telah diverifikasi |
| BLOCKED | Terhambat oleh ketergantungan atau kendala teknis |

## 4. Dokumentasi dan Perencanaan

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| DOC-001 | Menentukan visi produk | P0 | DONE |
| DOC-002 | Menyusun kebutuhan produk | P0 | DONE |
| DOC-003 | Merancang arsitektur sistem | P0 | DONE |
| DOC-004 | Mendokumentasikan keputusan arsitektur | P0 | DONE |
| DOC-005 | Menentukan batas tanggung jawab service | P0 | DONE |
| DOC-006 | Merancang basis data | P0 | DONE |
| DOC-007 | Menentukan pola komunikasi antarservice | P0 | DONE |
| DOC-008 | Merancang kontrak API | P0 | DONE |
| DOC-009 | Menentukan standar pengembangan kode | P0 | DONE |
| DOC-010 | Menyusun roadmap | P0 | DONE |
| DOC-011 | Menyusun backlog | P0 | DONE |


## 5. Auth Service

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| AUTH-001 | Inisialisasi Auth Service | P0 | DONE |
| AUTH-002 | Konfigurasi koneksi MongoDB | P0 | DONE |
| AUTH-003 | Membuat model pengguna | P0 | DONE |
| AUTH-004 | Implementasi registrasi | P0 | DONE |
| AUTH-005 | Implementasi login dan JWT | P0 | DONE |
| AUTH-006 | Implementasi middleware autentikasi | P0 | DONE |
| AUTH-007 | Implementasi endpoint profil | P0 | DONE |
| AUTH-008 | Implementasi RBAC | P0 | DONE |
| AUTH-009 | Implementasi health check | P0 | DONE |
| AUTH-010 | Evaluasi validasi input dan penanganan kesalahan | P0 | DONE |
| AUTH-011 | Verifikasi konfigurasi environment | P0 | DONE |
| AUTH-012 | Menyediakan .env.example | P0 | DONE |
| AUTH-013 | Pengujian otomatis registrasi dan login | P1 | DONE |
| AUTH-014 | Pengujian otomatis autentikasi dan RBAC | P1 | DONE |
| AUTH-015 | Dokumentasi endpoint Auth Service | P1 | DONE |
| AUTH-016 | Pengujian unit konfigurasi environment | P1 | DONE |

### 5.1 Ringkasan Penyelesaian

Seluruh tugas fungsional Auth Service yang tercantum
dalam backlog telah diselesaikan.

Hasil pengujian otomatis:

- Integration test: 46 dari 46 pengujian berhasil.
- Unit test: 24 dari 24 pengujian berhasil.
- Total pengujian: 70.
- Pengujian gagal: 0.

Dokumentasi kontrak API telah diselaraskan dengan implementasi.

Peningkatan keamanan, pengujian tambahan, containerisasi,
dan dokumentasi OpenAPI akan dilakukan pada tahap berikutnya.

## 6. Product Service

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| PROD-001 | Inisialisasi Product Service | P0 | TODO |
| PROD-002 | Konfigurasi database product_db | P0 | TODO |
| PROD-003 | Membuat model kategori | P0 | TODO |
| PROD-004 | Implementasi CRUD kategori | P0 | TODO |
| PROD-005 | Membuat model produk | P0 | TODO |
| PROD-006 | Implementasi CRUD produk | P0 | TODO |
| PROD-007 | Implementasi autentikasi dan RBAC | P0 | TODO |
| PROD-008 | Implementasi pengelolaan persediaan | P0 | TODO |
| PROD-009 | Implementasi status aktif produk | P0 | TODO |
| PROD-010 | Implementasi pencarian produk | P1 | TODO |
| PROD-011 | Implementasi pagination dan filter | P1 | TODO |
| PROD-012 | Implementasi endpoint validasi produk | P0 | TODO |
| PROD-013 | Implementasi alokasi persediaan atomik | P0 | TODO |
| PROD-014 | Implementasi pengembalian persediaan idempoten | P0 | TODO |
| PROD-015 | Implementasi health check | P0 | TODO |
| PROD-016 | Pengujian Product Service | P1 | TODO |

## 7. Cart Service

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| CART-001 | Inisialisasi Cart Service | P0 | TODO |
| CART-002 | Konfigurasi database cart_db | P0 | TODO |
| CART-003 | Membuat model keranjang | P0 | TODO |
| CART-004 | Implementasi autentikasi pelanggan | P0 | TODO |
| CART-005 | Implementasi pengambilan keranjang | P0 | TODO |
| CART-006 | Implementasi penambahan produk | P0 | TODO |
| CART-007 | Implementasi perubahan jumlah produk | P0 | TODO |
| CART-008 | Implementasi penghapusan produk | P0 | TODO |
| CART-009 | Implementasi pengosongan keranjang | P0 | TODO |
| CART-010 | Integrasi dengan Product Service | P0 | TODO |
| CART-011 | Validasi kepemilikan keranjang | P0 | TODO |
| CART-012 | Implementasi endpoint internal keranjang | P0 | TODO |
| CART-013 | Implementasi health check | P0 | TODO |
| CART-014 | Pengujian Cart Service | P1 | TODO |

## 8. Order Service

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| ORD-001 | Inisialisasi Order Service | P0 | TODO |
| ORD-002 | Konfigurasi database order_db | P0 | TODO |
| ORD-003 | Membuat model pesanan | P0 | TODO |
| ORD-004 | Implementasi autentikasi dan otorisasi | P0 | TODO |
| ORD-005 | Integrasi dengan Cart Service | P0 | TODO |
| ORD-006 | Integrasi dengan Product Service | P0 | TODO |
| ORD-007 | Implementasi checkout | P0 | TODO |
| ORD-008 | Implementasi snapshot produk dan harga | P0 | TODO |
| ORD-009 | Implementasi perhitungan total pesanan | P0 | TODO |
| ORD-010 | Implementasi alokasi persediaan | P0 | TODO |
| ORD-011 | Implementasi transisi status pesanan | P0 | TODO |
| ORD-012 | Implementasi riwayat dan detail pesanan | P0 | TODO |
| ORD-013 | Implementasi pembatalan pesanan | P0 | TODO |
| ORD-014 | Implementasi pengelolaan pesanan oleh admin | P0 | TODO |
| ORD-015 | Implementasi idempotensi checkout | P0 | TODO |
| ORD-016 | Implementasi kompensasi persediaan | P0 | TODO |
| ORD-017 | Implementasi health check | P0 | TODO |
| ORD-018 | Pengujian Order Service | P1 | TODO |

## 9. Payment Service

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| PAY-001 | Inisialisasi Payment Service | P0 | TODO |
| PAY-002 | Konfigurasi database payment_db | P0 | TODO |
| PAY-003 | Membuat model pembayaran | P0 | TODO |
| PAY-004 | Implementasi pembuatan transaksi sandbox | P0 | TODO |
| PAY-005 | Implementasi simulasi pembayaran | P0 | TODO |
| PAY-006 | Implementasi status pembayaran | P0 | TODO |
| PAY-007 | Implementasi idempotensi pembayaran | P0 | TODO |
| PAY-008 | Validasi nominal dan kepemilikan pembayaran | P0 | TODO |
| PAY-009 | Integrasi pembuatan pembayaran dengan Order Service | P0 | TODO |
| PAY-010 | Implementasi pemberitahuan hasil pembayaran | P0 | TODO |
| PAY-011 | Implementasi sinkronisasi status pesanan | P0 | TODO |
| PAY-012 | Penanganan pembayaran gagal dan kedaluwarsa | P0 | TODO |
| PAY-013 | Implementasi daftar transaksi untuk admin | P0 | TODO |
| PAY-014 | Implementasi health check | P0 | TODO |
| PAY-015 | Pengujian Payment Service | P1 | TODO |

## 10. API Gateway dan Integrasi

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| GW-001 | Inisialisasi API Gateway | P0 | TODO |
| GW-002 | Konfigurasi routing Auth Service | P0 | TODO |
| GW-003 | Konfigurasi routing Product Service | P0 | TODO |
| GW-004 | Konfigurasi routing Cart Service | P0 | TODO |
| GW-005 | Konfigurasi routing Order Service | P0 | TODO |
| GW-006 | Konfigurasi routing Payment Service | P0 | TODO |
| GW-007 | Pembatasan akses endpoint internal | P0 | TODO |
| GW-008 | Implementasi rate limiting | P1 | TODO |
| GW-009 | Implementasi request ID | P1 | TODO |
| INT-001 | Implementasi autentikasi antarservice | P0 | TODO |
| INT-002 | Implementasi timeout komunikasi | P0 | TODO |
| INT-003 | Implementasi retry yang aman | P1 | TODO |
| INT-004 | Penanganan kegagalan antarservice | P0 | TODO |
| INT-005 | Pengujian integrasi checkout dan pembayaran | P0 | TODO |
| INT-006 | Pengujian pemulihan kegagalan dan kompensasi | P0 | TODO |

Autentikasi antarservice dan timeout harus diterapkan sejak endpoint internal mulai digunakan, bukan ditunda hingga seluruh service selesai.


## 11. Pengujian dan Kualitas

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| QA-001 | Menentukan framework pengujian | P1 | DONE |
| QA-002 | Menyediakan database khusus pengujian | P1 | IN PROGRESS |
| QA-003 | Menyelesaikan unit test | P1 | IN PROGRESS |
| QA-004 | Menyelesaikan integration test | P1 | IN PROGRESS |
| QA-005 | Pengujian alur bisnis utama | P0 | TODO |
| QA-006 | Pengujian keamanan endpoint | P0 | IN PROGRESS |
| QA-007 | Pengujian validasi input | P0 | IN PROGRESS |
| QA-008 | Pemeriksaan keamanan dependensi | P1 | TODO |
| QA-009 | Pemeriksaan konsistensi kontrak API | P1 | IN PROGRESS |

Pengujian dilakukan sepanjang proses pengembangan,
bukan hanya pada tahap akhir.

### 11.1 Standar Pengujian

- Vitest sebagai framework pengujian.
- Supertest untuk pengujian HTTP API.
- V8 sebagai penyedia laporan code coverage.
- Database pengujian terpisah dari database pengembangan.

### 11.2 Progres Pengujian per Service

| Service | Integration Test | Unit Test | Status |
|---|---:|---:|---|
| Auth Service | 46 | 24 | LULUS |
| Product Service | - | - | TODO |
| Cart Service | - | - | TODO |
| Order Service | - | - | TODO |
| Payment Service | - | - | TODO |
| API Gateway | - | - | TODO |

Database auth_test_db telah tersedia dan digunakan
untuk pengujian Auth Service.


## 12. DevOps dan Kesiapan Portofolio

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| OPS-001 | Menyediakan Dockerfile setiap service | P1 | TODO |
| OPS-002 | Melengkapi konfigurasi Docker Compose | P1 | TODO |
| OPS-003 | Menyediakan konfigurasi environment setiap service | P0 | TODO |
| OPS-004 | Mengatur jaringan internal container | P0 | TODO |
| OPS-005 | Memverifikasi persistensi database | P0 | TODO |
| OPS-006 | Implementasi CI menggunakan GitHub Actions | P1 | TODO |
| PORT-001 | Menyediakan dokumentasi OpenAPI atau Swagger | P1 | TODO |
| PORT-002 | Menyempurnakan README | P1 | TODO |
| PORT-003 | Menyediakan panduan instalasi | P1 | TODO |
| PORT-004 | Menyediakan panduan pengujian API | P1 | TODO |
| PORT-005 | Menyediakan demonstrasi alur bisnis | P1 | TODO |
| PORT-006 | Menyelaraskan dokumentasi dan implementasi | P1 | TODO |
| PORT-007 | Membuat rilis MVP v1.0.0 | P1 | TODO |

## 13. Pengembangan Lanjutan

| ID | Tugas | Prioritas | Status |
|---|---|---|---|
| FUT-001 | Implementasi refresh token | P3 | TODO |
| FUT-002 | Implementasi pengelolaan sesi | P3 | TODO |
| FUT-003 | Implementasi Redis caching | P3 | TODO |
| FUT-004 | Integrasi message broker | P3 | TODO |
| FUT-005 | Implementasi event-driven architecture | P3 | TODO |
| FUT-006 | Implementasi Saga Pattern | P3 | TODO |
| FUT-007 | Implementasi Transactional Outbox | P3 | TODO |
| FUT-008 | Implementasi circuit breaker | P3 | TODO |
| FUT-009 | Implementasi distributed tracing | P3 | TODO |
| FUT-010 | Implementasi monitoring | P3 | TODO |
| FUT-011 | Deployment menggunakan Kubernetes | P3 | TODO |
| FUT-012 | Integrasi payment gateway eksternal | P3 | TODO |

Seluruh tugas pengembangan lanjutan berada di luar ruang lingkup MVP.


## 14. Urutan Pengerjaan Terdekat

Tahap pengembangan Auth Service telah diselesaikan
berdasarkan ruang lingkup tugas fungsional yang direncanakan.

Pengembangan berikutnya difokuskan pada Product Service.

1. PROD-001 — Inisialisasi Product Service.
2. PROD-002 — Konfigurasi database product_db.
3. PROD-003 — Membuat model kategori.
4. PROD-005 — Membuat model produk.
5. PROD-007 — Implementasi autentikasi dan RBAC.
6. PROD-004 — Implementasi CRUD kategori.
7. PROD-006 — Implementasi CRUD produk.
8. PROD-008 — Implementasi pengelolaan persediaan.
9. PROD-009 — Implementasi status aktif produk.
10. PROD-010 — Implementasi pencarian produk.
11. PROD-011 — Implementasi pagination dan filter.
12. PROD-012 — Implementasi endpoint validasi produk.
13. PROD-013 — Implementasi alokasi persediaan atomik.
14. PROD-014 — Implementasi pengembalian persediaan idempoten.
15. PROD-015 — Implementasi health check.
16. PROD-016 — Pengujian Product Service.

Pengujian dilakukan secara bertahap selama implementasi.

Tugas dikerjakan satu per satu sesuai kebutuhan
dan ketergantungannya.


## 15. Aturan Pengelolaan Backlog

- Setiap tugas memiliki identitas unik.
- Prioritas ditentukan berdasarkan kebutuhan dan ketergantungan.
- Tugas yang sedang dikerjakan diberi status IN PROGRESS.
- Tugas yang selesai diimplementasikan masuk ke status REVIEW.
- Status DONE diberikan setelah perubahan diverifikasi.
- Kendala teknis dicatat dengan status BLOCKED.
- Tugas baru dapat ditambahkan apabila terdapat kebutuhan yang jelas.
- Perubahan status harus mencerminkan kondisi implementasi sebenarnya.
- Commit Git dapat mencantumkan identitas tugas apabila diperlukan.

## 16. Definisi Penyelesaian Tugas

Tugas dianggap selesai apabila:

- Implementasi memenuhi kebutuhan.
- Validasi dan keamanan telah diperiksa.
- Pengujian yang relevan berhasil.
- Tidak merusak fitur yang sudah berjalan.
- Perubahan kode telah ditinjau.
- Dokumentasi diperbarui apabila diperlukan.
- Perubahan dicatat melalui Git.

Backlog merupakan dokumen dinamis yang diperbarui sepanjang pengembangan proyek.