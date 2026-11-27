# FocusFlow

**FocusFlow** adalah aplikasi web Pomodoro Timer & Daily Task Tracker minimalis untuk membantu menjaga fokus kerja maupun belajar, lengkap dengan target sesi harian dan pelacakan progres di `localStorage`.

## Fitur Utama

- **3 Mode Timer:** Fokus (default 25 menit), Istirahat Pendek (5 menit), dan Istirahat Panjang (15 menit) dengan transisi aksen warna lembut per mode.
- **Akurat di Background Tab:** Penghitungan waktu berbasis timestamp target sehingga tetap akurat meskipun tab browser tidak aktif, disertai pembaruan dinamis `document.title` (`(MM:SS) FocusFlow`).
- **Daftar Tugas Harian:** Tambah tugas dengan estimasi jumlah sesi Pomodoro, pilih tugas sebagai **Fokus Saat Ini**, tandai selesai, atau hapus tugas.
- **Progres & Alarm Otomatis:** Saat sesi Fokus berakhir, aplikasi membunyikan alarm lembut berbasis **Web Audio API** (tanpa file audio eksternal), menambah progres sesi pada tugas aktif, dan memperbarui statistik harian.
- **Statistik Harian (`localStorage`):** Menampilkan jumlah sesi fokus, total durasi fokus, dan tugas selesai hari ini (otomatis reset saat perganti hari).
- **Pengaturan & Tema:** Modal kustomisasi durasi per mode, tombol tes suara alarm, serta dukungan **Dark Mode / Light Mode**.

## Tech Stack

- React + Vite
- Tailwind CSS v4
- Lucide React
- Web Audio API & `localStorage`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```
