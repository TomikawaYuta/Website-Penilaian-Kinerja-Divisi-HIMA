# HRIS HIMA - Sistem Informasi Sumber Daya Manusia Himpunan Mahasiswa

Aplikasi web modern yang dirancang untuk membantu pengurus Himpunan Mahasiswa (HIMA) dalam mengelola data anggota, kegiatan, absensi, dan penilaian kinerja secara efisien.

## ✨ Fitur Utama

- **Dashboard Analitik**: Visualisasikan data penting seperti jumlah anggota, statistik status anggota (Aman, Pantau, Bahaya), dan rata-rata kinerja organisasi secara real-time.
- **Manajemen Anggota (CRUD)**: Tambah, lihat, edit, dan hapus data fungsionaris dengan mudah.
- **Manajemen Kegiatan (CRUD)**: Kelola semua acara, rapat, atau program kerja yang akan atau telah dilaksanakan.
- **Penilaian & Absensi**: Lakukan penilaian kinerja dan catat kehadiran anggota untuk setiap kegiatan yang ada.
- **Riwayat Absensi**: Lihat kembali riwayat kehadiran anggota pada setiap kegiatan yang telah dilaksanakan untuk keperluan evaluasi.
- **Desain Responsif**: Antarmuka yang dapat menyesuaikan diri dengan berbagai ukuran layar, baik desktop maupun mobile.
- **Pencarian & Filter**: Lakukan pencarian atau filter anggota berdasarkan divisi untuk mempercepat manajemen.

## 🚀 Teknologi yang Digunakan

- **Frontend**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Ikon**: [Lucide React](https://lucide.dev/)

## 🛠️ Instalasi & Setup

Untuk menjalankan proyek ini di lingkungan lokal Anda, ikuti langkah-langkah berikut:

1.  **Clone Repository**
    ```bash
    git clone <URL_REPOSITORY_ANDA>
    cd nama-folder-proyek
    ```

2.  **Install Dependencies**
    Gunakan `npm` untuk menginstall semua paket yang dibutuhkan oleh proyek.
    ```bash
    npm install
    ```

3.  **Jalankan Development Server**
    Perintah ini akan menjalankan aplikasi dalam mode development.
    ```bash
    npm run dev
    ```
    Buka [http://localhost:5173](http://localhost:5173) (atau port lain yang tersedia) di browser Anda untuk melihat aplikasi.

## 📖 Cara Penggunaan

- **Navigasi**: Gunakan sidebar di sisi kiri untuk berpindah antar menu utama (Dashboard, Data Anggota, Penilaian, dll).
- **CRUD**:
  - Di halaman "Data Anggota" dan "Kelola Kegiatan", gunakan tombol **"Tambah Anggota/Kegiatan"** untuk membuat data baru.
  - Gunakan tombol **Edit** (ikon pensil) dan **Hapus** (ikon tempat sampah) pada setiap item untuk memodifikasi atau menghapusnya.
- **Penilaian**:
  - Masuk ke tab "Penilaian".
  - Pilih kegiatan dari dropdown.
  - Centang kotak "Kehadiran" untuk anggota yang hadir.
  - Geser slider untuk memberikan skor kinerja.
  - Klik **"Simpan Penilaian & Absensi"** untuk merekam data.
- **Melihat Absensi**:
  - Masuk ke tab "Riwayat Absensi".
  - Klik tombol **"Lihat Absensi"** pada salah satu kegiatan untuk melihat daftar anggota yang hadir dan tidak hadir.

---
*README ini dibuat secara otomatis.*