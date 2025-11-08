# Aplikasi Manajemen Buku Pribadi

## Deskripsi Aplikasi
**Aplikasi Manajemen Buku Pribadi** adalah aplikasi React sederhana untuk mencatat dan mengelola koleksi buku pribadi.  
Pengguna dapat menambahkan buku yang dimiliki, sedang dibaca, atau ingin dibeli — lengkap dengan fitur **edit**, **hapus**, **filter**, dan **pencarian**.  
Data disimpan otomatis menggunakan **localStorage**, sehingga tidak hilang meskipun browser ditutup.

Aplikasi ini dibuat menggunakan **React + Vite** dengan tampilan bergaya **pink pastel**, karena pengembang menyukai warna pink.

---

## Instruksi Instalasi dan Menjalankan

1. Buka folder proyek melalui terminal atau VS Code.
2. Jalankan perintah berikut untuk menginstal dependensi:
   ```bash
   npm install
   ```
3. Jalankan aplikasi dalam mode pengembangan:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses alamat:
   ```
   http://localhost:5173
   ```

---

## Screenshot Antarmuka

- **Tampilan Beranda:** menampilkan daftar buku lengkap dengan statusnya.  
  ![Tampilan Beranda](screenshot/Beranda.png)

- **Halaman Tambah Buku:** formulir untuk menambah atau mengedit data buku.  
  ![Halaman Tambah Buku](screenshot/TambahBuku.png)

- **Fitur Filter dan Pencarian:** memudahkan pengguna menyaring buku berdasarkan kategori.  
  ![Fitur Filter dan Pencarian](screenshot/FilterPencarian.png)

- **Halaman Statistik:** menampilkan jumlah buku yang sudah dibaca, dimiliki, dan yang ingin dibeli.  
  ![Halaman Statistik](screenshot/Statistik.png)

---

## Penjelasan Fitur React yang Digunakan

Aplikasi ini memanfaatkan berbagai fitur penting dari React:

- **useState** dan **useEffect**  
  Untuk mengelola state daftar buku serta menyimpan otomatis ke localStorage.

- **Context API**  
  Untuk membuat state global (`BookProvider`) agar data buku dapat diakses di berbagai komponen.

- **React Router**  
  Untuk navigasi antar halaman seperti *Home* dan *Statistik*.

- **Custom Hooks**  
  - `useLocalStorage`: menyimpan dan memuat data dari localStorage.  
  - `useBookStats`: menghitung statistik buku yang telah dibaca, dimiliki, dan yang ingin dibeli.

- **Komponen Reusable**  
  Komponen seperti `BookForm`, `BookList`, dan `BookFilter` digunakan ulang di berbagai halaman.

- **Error Handling & Validasi**  
  Formulir memeriksa input agar tidak ada data kosong sebelum disimpan.

---

## Laporan Testing

Pengujian dilakukan menggunakan **Jest** dan **React Testing Library (RTL)** untuk memastikan aplikasi berjalan dengan benar dan semua komponen utama berfungsi sesuai harapan.

### 🔧 Menjalankan Pengujian
Untuk menjalankan seluruh test:
```bash
npm test
```

### Daftar Pengujian Berdasarkan File `AppFull.test.jsx`

| No | Deskripsi Pengujian | Tujuan |
|----|----------------------|--------|
| 1 | **Render App di dalam `BookProvider` tanpa error** | Memastikan konteks global berfungsi dengan benar |
| 2 | **Render komponen App tanpa error** | Menjamin komponen utama dapat dimuat |
| 3 | **Menampilkan teks utama aplikasi** | Memastikan judul "Aplikasi Manajemen Buku Pribadi" tampil di UI |
| 4 | **Tombol “Tambah” dapat diklik dan menampilkan pesan sukses** | Menguji event handler dan perubahan state |
| 5 | **Komponen `Greeting` menerima props dengan benar** | Memvalidasi mekanisme props React |
| 6 | **Snapshot Test** | Memastikan tampilan UI tidak berubah tanpa alasan |

### Hasil Pengujian
Semua pengujian berhasil dijalankan tanpa error:
```
Test Suites: 1 passed, 1 total
Tests:       6 passed, 6 total
Snapshots:   1 passed, 1 total
```

Tangkapan layar hasil pengujian:
![Halaman Testing](screenshot/HasilTesting.png)

---

## Struktur Folder Proyek

```
src/
├── components/
│   ├── BookForm/
│   ├── BookList/
│   └── BookFilter/
├── pages/
│   ├── Home/
│   └── Stats/
├── hooks/
│   ├── useLocalStorage.js
│   └── useBookStats.js
├── context/
│   └── BookContext.js
└── App.jsx
```

---

## Kesimpulan

**Aplikasi Manajemen Buku Pribadi** membantu pengguna mencatat dan memantau koleksi buku secara efisien.  
Melalui penerapan **React Hooks**, **Context API**, **Routing**, **Custom Hooks**, dan **Testing**, proyek ini menunjukkan pemahaman mendalam terhadap pengembangan aplikasi React modern.  