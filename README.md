# ETS — Mini Project REST API (Express.js + MySQL + Prisma)

- **Nama:** Rara Apriliana
- **Program Studi:** Teknik Informatika — Universitas Mataram
- **Mata Kuliah:** Pemrograman Web Lanjut (2026)
- **Repository:** `pwl26-mini-project`
- **Link Video Presentasi:** *(isi link YouTube Unlisted atau Google Drive sebelum dikumpulkan)*

## Deskripsi Singkat
REST API manajemen buku (`books`), kategori (`categories`), dan peminjaman (`loans`) yang dibangun menggunakan Express.js, MySQL/MariaDB (via XAMPP), dan Prisma ORM dengan struktur berlapis (`routes`, `controllers`, `services`, `data`, `validators`, `middleware`). Endpoint `POST /loans` menjalankan pembuatan peminjaman dan pengurangan `stock` buku secara atomik menggunakan `prisma.$transaction`.

## Struktur Folder
- `prisma/`: `schema.prisma`, `prisma/migrations`, dan `seed.js` (`upsert` agar dapat dijalankan berulang).
- `src/config/`: konfigurasi variabel lingkungan (`env.js`).
- `src/routes/`: definisi routing endpoint.
- `src/controllers/`: penanganan request & response HTTP.
- `src/services/`: logika bisnis dan validasi aturan domain.
- `src/data/`: akses database Prisma & transaksi.
- `src/validators/`: skema validasi Joi.
- `src/middleware/`: `logger.js`, `validate.js`, dan `errorHandler.js` terpusat.
- `screenshot/`: tangkapan layar hasil pengujian API (sukses dan gagal).

## Cara Menjalankan Project
1. Clone repository:
   ```bash
   git clone [https://github.com/Raraapriliana17/pwl26-mini-project.git](https://github.com/Raraapriliana17/pwl26-mini-project.git)
   cd pwl26-mini-projects