# Panduan Lengkap Prompts Web Desa (Pemisahan Backend & Frontend)

Untuk aplikasi yang kompleks (seperti Web Desa dengan fitur CRUD lengkap dan Login), memisahkan Backend (API/Database) dan Frontend (UI) adalah cara terbaik. Model AI ekonomis akan lebih mudah memproses kode jika fokus pada satu sisi (Backend saja atau Frontend saja) dalam satu waktu.

Berikut adalah susunan *prompts* lengkap yang sangat spesifik, di mana kita menggunakan **Express.js (Node.js)** untuk Backend dan **React.js (Vite)** untuk Frontend.

---

## BAGIAN A: BACKEND (Node.js, Express, Prisma, MySQL)

Pastikan untuk menjalankan *prompts* ini di *chat* atau *session* yang berfokus pada pengerjaan Backend terlebih dahulu.

### Prompt 1: Setup Backend & Database
> "Saya ingin membuat REST API (Backend) untuk aplikasi Web Desa menggunakan Node.js, Express.js, Prisma ORM, dan database MySQL.
> 1. Berikan langkah-langkah terminal untuk inisialisasi *project* (`npm init`), dan instalasi *dependencies* yang dibutuhkan (express, cors, dotenv, prisma, @prisma/client).
> 2. Buatkan konfigurasi awal server Express di `index.js` dengan `cors` dan *JSON body parser*.
> 3. Buatkan skema database `schema.prisma` untuk 2 tabel:
>    - `User`: id, username, password (hashed), role (admin/pegawai).
>    - `Penduduk`: id, nik (unique), nama_lengkap, tempat_lahir, tanggal_lahir, jenis_kelamin, alamat, agama, status_perkawinan, pekerjaan."

### Prompt 2: Autentikasi API (JWT)
> "Lanjutkan project Backend sebelumnya. Saya butuh sistem Autentikasi.
> 1. Instal library `jsonwebtoken` dan `bcrypt`.
> 2. Buatkan file `controllers/authController.js` yang memiliki fungsi `login` (mencocokkan username & password, lalu mengembalikan token JWT).
> 3. Buatkan file *middleware* `middlewares/authMiddleware.js` untuk memvalidasi token JWT di setiap request API yang bersifat privat.
> 4. Daftarkan *route* `/api/login` di `index.js`."

### Prompt 3: API CRUD Data Penduduk
> "Sekarang buatkan fitur CRUD untuk data Penduduk di Backend.
> 1. Buat `controllers/pendudukController.js` yang berisi 5 fungsi:
>    - `getAllPenduduk` (mengambil semua data).
>    - `getPendudukById` (mengambil data spesifik).
>    - `createPenduduk` (menambah data baru).
>    - `updatePenduduk` (mengedit data berdasarkan ID).
>    - `deletePenduduk` (menghapus data berdasarkan ID).
> 2. Buat `routes/pendudukRoutes.js` yang menghubungkan fungsi-fungsi tersebut ke *endpoint* `/api/penduduk`.
> 3. Lindungi semua *routes* tersebut menggunakan `authMiddleware` yang sudah dibuat sebelumnya."

### Prompt 4: API Statistik (Untuk Dashboard)
> "Buatkan 1 endpoint khusus untuk *Dashboard*.
> Di `controllers/dashboardController.js`, buatkan fungsi untuk menghitung statistik penduduk menggunakan Prisma:
> 1. Total seluruh penduduk.
> 2. Total penduduk berdasarkan `jenis_kelamin` (Laki-laki dan Perempuan).
> Buat route `/api/dashboard/statistik` dan lindungi dengan *middleware* JWT."

---

## BAGIAN B: FRONTEND (React.js, Vite, TailwindCSS)

Setelah Backend selesai dan berjalan di port tertentu (misal: `http://localhost:5000`), gunakan *prompts* ini untuk membangun Frontend.

### Prompt 5: Setup Frontend & Routing
> "Sekarang saya ingin membuat Frontend menggunakan React.js (Vite) dan TailwindCSS. 
> 1. Berikan perintah terminal untuk membuat *project* Vite-React dan menginstal TailwindCSS serta `react-router-dom` dan `axios`.
> 2. Buatkan struktur file `App.jsx` yang berisi pengaturan *routing* (React Router) untuk halaman-halaman berikut:
>    - `/login` (Halaman Login)
>    - `/dashboard` (Halaman Utama Dashboard)
>    - `/dashboard/penduduk` (Daftar Penduduk)
>    - `/dashboard/penduduk/tambah` (Form Tambah)"

### Prompt 6: Halaman Login & State Auth
> "Buatkan komponen Halaman Login di Frontend (`src/pages/Login.jsx`).
> 1. Buat form dengan input username, password, dan tombol submit bergaya TailwindCSS.
> 2. Saat disubmit, gunakan `axios` untuk melakukan POST request ke `http://localhost:5000/api/login`.
> 3. Jika sukses, simpan token JWT yang didapat ke `localStorage` dan gunakan *hook* `useNavigate` untuk memindahkan *user* ke halaman `/dashboard`.
> 4. Berikan juga penanganan *error* jika username/password salah."

### Prompt 7: Layout Dashboard & Proteksi Halaman
> "Buatkan komponen layout utama untuk area admin (`src/layouts/DashboardLayout.jsx`).
> 1. Layout ini harus mengecek apakah token JWT ada di `localStorage`. Jika tidak ada, arahkan paksa (redirect) ke halaman `/login`.
> 2. Buatkan **Sidebar** di sebelah kiri (menu: Beranda, Data Penduduk) dan **Header** dengan tombol Logout (yang menghapus token dari `localStorage`).
> 3. Sediakan slot (`<Outlet />` dari react-router) di bagian konten utama agar halamannya bisa berganti-ganti di dalam layout ini."

### Prompt 8: Menampilkan Tabel Penduduk
> "Buatkan halaman `src/pages/DataPenduduk.jsx` yang akan dirender di dalam DashboardLayout.
> 1. Gunakan `useEffect` untuk memanggil *endpoint* GET `/api/penduduk` menggunakan `axios`. Jangan lupa menyisipkan token JWT di *header* `Authorization: Bearer <token>`.
> 2. Tampilkan datanya dalam bentuk *Tabel* bergaya TailwindCSS (menampilkan NIK, Nama, Jenis Kelamin, dan Alamat).
> 3. Sediakan tombol 'Tambah Data' di atas tabel, dan tombol 'Edit' serta 'Hapus' di setiap baris tabel."

### Prompt 9: Form Tambah & Edit Penduduk
> "Buatkan halaman `src/pages/FormPenduduk.jsx` untuk menambah atau mengedit data.
> 1. Buat form panjang yang berisi input lengkap untuk: NIK, Nama Lengkap, Tempat Lahir, Tanggal Lahir, Jenis Kelamin (dropdown), Alamat, Agama (dropdown), Status Perkawinan (dropdown), dan Pekerjaan.
> 2. Buat fungsi submit dengan axios POST `/api/penduduk` untuk menambah data, atau PUT `/api/penduduk/:id` jika sedang mode edit.
> 3. Gunakan *styling* Tailwind yang rapi."

---

## BAGIAN C: FITUR TAMBAHAN (Opsional)

Jika ingin lebih canggih, Anda bisa menambahkan fitur layanan desa.

### Prompt 10: Layanan Surat Pengantar
> "Saya ingin menambahkan fitur Cetak Surat Pengantar.
> 1. **Di Backend:** Buatkan endpoint `/api/surat/:id_penduduk` yang mengembalikan data spesifik penduduk digabung dengan format teks surat RT/RW.
> 2. **Di Frontend:** Tambahkan tombol 'Cetak Surat' di tabel penduduk. Saat diklik, arahkan ke komponen baru `CetakSurat.jsx` yang menampilkan desain surat siap cetak (gunakan `window.print()`)."

---

## Open Questions
- Apakah arsitektur **Express.js (Backend)** dan **React Vite (Frontend)** ini yang Anda maksud dengan pemisahan Frontend dan Backend?
- Apakah struktur ini sudah cukup detail untuk Anda *copy-paste* ke AI yang lain? 
- Jika Anda mau, saya bisa menginstal dan membuatkan kerangka (boilerplate) untuk Backend dan Frontend-nya di komputer Anda saat ini. Apakah Anda ingin saya men-generate kodenya secara langsung?
