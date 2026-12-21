# Standar Pengembangan Kode

## 1. Tujuan Dokumen

Dokumen ini mendefinisikan standar penulisan kode, struktur proyek, keamanan, pengujian, dan pengelolaan perubahan pada E-Commerce Microservices API.

Standar ini bertujuan menjaga kualitas, konsistensi, keterbacaan, dan kemudahan pemeliharaan kode.

## 2. Teknologi Utama

| Teknologi | Penggunaan |
|---|---|
| Node.js | Runtime JavaScript |
| Express.js | Framework REST API |
| JavaScript | Bahasa pemrograman |
| ES Modules | Sistem modul |
| MongoDB | Basis data |
| Mongoose | Pemodelan data MongoDB |
| JWT | Autentikasi |
| bcryptjs | Hashing password |
| Docker | Lingkungan pengembangan |
| Git | Pengelolaan versi kode |

Penambahan dependensi baru harus memiliki alasan teknis yang jelas.

## 3. Struktur Service

Struktur berikut merupakan acuan untuk pengembangan service baru:

```text
service-name/
├── config/
├── controllers/
├── services/
├── models/
├── routes/
├── middlewares/
├── validators/
├── clients/
├── utils/
├── tests/
├── .env.example
├── package.json
├── package-lock.json
└── server.js
```

Direktori hanya dibuat apabila dibutuhkan.

### Tanggung Jawab Setiap Direktori

| Direktori | Tanggung Jawab |
|---|---|
| config | Konfigurasi aplikasi dan database |
| controllers | Menangani request dan response HTTP |
| services | Menjalankan logika bisnis |
| models | Mendefinisikan struktur data |
| routes | Mendefinisikan endpoint API |
| middlewares | Autentikasi, otorisasi, dan pemrosesan request |
| validators | Validasi input |
| clients | Komunikasi dengan service lain |
| utils | Fungsi pendukung |
| tests | Pengujian otomatis |

## 4. Pemisahan Tanggung Jawab Kode

Alur pemrosesan permintaan mengikuti pola:

```mermaid
flowchart LR
    A[Request] --> B[Route]
    B --> C[Middleware]
    C --> D[Controller]
    D --> E[Service]
    E --> F[Model]
    F --> G[(Database)]
```

Aturan utama:

- Route mendefinisikan endpoint dan middleware.
- Middleware menangani kebutuhan lintas endpoint.
- Controller menangani request dan response HTTP.
- Service menangani logika bisnis.
- Model mendefinisikan struktur dan operasi data.
- Client menangani komunikasi dengan service lain.
- Logika bisnis yang kompleks tidak ditempatkan pada route.
- Service tidak mengakses database milik service lain.

Pemisahan lapisan diterapkan sesuai kebutuhan tanpa menambahkan abstraksi yang tidak diperlukan.

## 5. Konvensi Penamaan

| Komponen | Konvensi | Contoh |
|---|---|---|
| Variabel | camelCase | userId |
| Fungsi | camelCase | createProduct |
| Class | PascalCase | ProductService |
| Model | PascalCase | Product |
| Konstanta | UPPER_SNAKE_CASE | MAX_RETRY |
| File controller | kebab-case | product.controller.js |
| File middleware | kebab-case | auth.middleware.js |
| File service | kebab-case | product.service.js |
| Direktori service | kebab-case | product-service |
| Field JSON | camelCase | totalAmount |
| Environment variable | UPPER_SNAKE_CASE | MONGODB_URI |

Nama variabel dan fungsi harus menggambarkan tujuan penggunaannya.

## 6. Standar JavaScript

- Menggunakan ES Modules dengan import dan export.
- Menggunakan const apabila nilai tidak perlu ditetapkan ulang.
- Menggunakan let apabila nilai perlu ditetapkan ulang.
- Menghindari penggunaan var.
- Menggunakan async/await untuk operasi asinkron.
- Menggunakan strict equality.
- Menghindari duplikasi kode yang tidak diperlukan.
- Menghindari fungsi yang memiliki terlalu banyak tanggung jawab.
- Menghapus kode yang tidak digunakan.
- Menggunakan indentasi dua spasi.

## 7. Standar REST API

- Endpoint mengikuti kontrak API yang telah ditentukan.
- Metode HTTP digunakan sesuai tujuan operasi.
- Kode status HTTP harus sesuai dengan hasil permintaan.
- Input pengguna harus divalidasi.
- Respons API harus konsisten.
- Informasi sensitif tidak boleh disertakan dalam respons.
- Identitas pengguna diperoleh dari token yang telah diverifikasi.
- Logika bisnis tidak boleh bergantung pada data client yang belum divalidasi.

## 8. Penanganan Kesalahan

- Kesalahan harus ditangani secara eksplisit.
- Operasi asinkron harus memiliki mekanisme penanganan kegagalan.
- Kesalahan validasi dibedakan dari kesalahan internal.
- Pesan kesalahan harus mudah dipahami.
- Detail stack trace tidak ditampilkan kepada client pada lingkungan produksi.
- Middleware penanganan kesalahan terpusat digunakan sesuai kebutuhan service.
- Kegagalan komunikasi antarservice harus menghasilkan respons yang sesuai.

## 9. Standar Keamanan

- Password wajib disimpan dalam bentuk hash.
- JWT harus diverifikasi sebelum mengakses endpoint terlindungi.
- Hak akses diperiksa menggunakan RBAC.
- Kepemilikan data pengguna harus divalidasi.
- Informasi rahasia tidak boleh ditulis langsung dalam kode.
- File .env tidak boleh dimasukkan ke repository.
- Input pengguna tidak boleh langsung digunakan sebagai filter database tanpa validasi.
- Endpoint internal harus memiliki autentikasi antarservice.
- Dependensi harus diperiksa secara berkala.
- Informasi sensitif tidak boleh ditampilkan dalam log.

## 10. Standar Konfigurasi

Konfigurasi aplikasi disimpan melalui environment variable.

Contoh:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRES_IN=1h
```

Setiap service menyediakan file .env.example yang berisi daftar konfigurasi tanpa kredensial atau informasi rahasia.

Konfigurasi wajib harus diperiksa ketika service dijalankan.

## 11. Standar Basis Data

- Setiap service hanya mengakses database miliknya sendiri.
- Model data mengikuti dokumen desain basis data.
- Field wajib harus memiliki validasi.
- Index digunakan sesuai kebutuhan query.
- Unique index digunakan untuk menjaga keunikan data.
- Operasi persediaan harus dilakukan secara atomik.
- Harga disimpan sebagai bilangan bulat dalam rupiah.
- Perubahan struktur data harus mempertimbangkan kompatibilitas data yang sudah tersedia.

## 12. Standar Logging

Log aplikasi dapat mencakup:

- Informasi startup service.
- Status koneksi database.
- Kesalahan internal.
- Kegagalan komunikasi antarservice.
- Identitas permintaan apabila tersedia.

Log tidak boleh memuat:

- Password.
- JWT lengkap.
- Kredensial database.
- API key.
- Informasi rahasia lainnya.

## 13. Standar Pengujian

Pengujian dilakukan secara bertahap sesuai fitur yang dikembangkan.

Jenis pengujian:

- Unit test untuk logika bisnis.
- Integration test untuk endpoint dan database.
- Pengujian autentikasi dan otorisasi.
- Pengujian validasi input.
- Pengujian komunikasi antarservice.
- Pengujian alur bisnis utama.

Setiap fitur baru harus diverifikasi sebelum dianggap selesai.

Framework pengujian otomatis akan ditentukan pada tahap implementasi.

## 14. Standar Git

Setiap commit harus memiliki tujuan yang jelas dan perubahan yang terfokus.

Format pesan commit mengikuti Conventional Commits.

| Prefix | Penggunaan |
|---|---|
| feat | Penambahan fitur |
| fix | Perbaikan kesalahan |
| docs | Perubahan dokumentasi |
| refactor | Perubahan struktur kode tanpa mengubah perilaku |
| test | Penambahan atau perubahan pengujian |
| chore | Pemeliharaan proyek |
| build | Perubahan proses build |
| ci | Perubahan konfigurasi CI/CD |

Contoh:

```text
feat(auth): implement user registration
feat(product): add product category model
fix(cart): validate item quantity
test(auth): add authentication tests
docs: update API contracts
```

Sebelum melakukan commit:

1. Periksa perubahan menggunakan git status.
2. Periksa perubahan kode menggunakan git diff.
3. Jalankan pengujian yang relevan.
4. Pastikan tidak ada informasi rahasia.
5. Gunakan pesan commit yang menggambarkan perubahan.

## 15. Penggunaan AI dalam Pengembangan

AI coding assistant digunakan sebagai alat bantu pengembangan, bukan sebagai pengganti pemahaman teknis.

Aturan penggunaan:

- Setiap tugas memiliki ruang lingkup yang jelas.
- AI hanya memeriksa file yang relevan dengan tugas.
- Perubahan kode harus ditinjau sebelum diterapkan.
- AI tidak boleh mengubah arsitektur tanpa persetujuan.
- AI tidak boleh menambahkan dependensi tanpa alasan yang jelas.
- AI tidak boleh menghapus database, volume, atau data tanpa persetujuan.
- AI tidak boleh mengakses atau menampilkan informasi rahasia.
- Pengujian dilakukan setelah perubahan kode.
- Commit dan push dilakukan setelah perubahan diverifikasi.

## 16. Definisi Penyelesaian Fitur

Sebuah fitur dianggap selesai apabila:

- Memenuhi kebutuhan fungsional.
- Mengikuti kontrak API.
- Memiliki validasi input.
- Memiliki penanganan kesalahan.
- Memenuhi kebutuhan keamanan.
- Telah diuji sesuai ruang lingkup fitur.
- Tidak merusak fitur yang sudah berjalan.
- Dokumentasi diperbarui apabila diperlukan.
- Perubahan telah ditinjau dan dicatat melalui Git.

## 17. Prinsip Pengembangan

Pengembangan proyek mengutamakan:

- Ketepatan fungsi.
- Keamanan.
- Kesederhanaan.
- Konsistensi.
- Kemudahan pemeliharaan.
- Pemisahan tanggung jawab.
- Pengembangan bertahap.
- Penghindaran kompleksitas yang tidak diperlukan.

Standar ini dapat diperbarui berdasarkan kebutuhan dan hasil evaluasi selama pengembangan proyek.