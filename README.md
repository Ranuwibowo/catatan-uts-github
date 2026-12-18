# Catatan UTS — Workspace Belajar (9 Matkul)

Web catatan kuliah dengan tampilan 3 panel ala Evernote dan pengelompokan folder matkul ala Google Drive. Dibuat statis (HTML/CSS/JS murni) agar bisa di-deploy gratis di **GitHub Pages**.

## Struktur Folder

```text
├── index.html              # Halaman utama aplikasi
├── css/
│   └── styles.css          # Tampilan (mode terang/gelap & responsif HP/laptop)
├── data/
│   ├── folders.js          # Daftar folder matkul & data toolbar Font Word
│   ├── notes-kti-c.js      # Catatan KTI C (Bu Gifari)
│   ├── notes-digcit.js     # Catatan Digital Citizenship (Bu Meta)
│   └── notes-others.js     # Konsep TI A, PBED, Matematika, Algo 1A/1B/1C, KTI B, Fisika
└── js/
    └── app.js              # Logika pencarian, filter, progres, & catatan pribadi
```

## Cara Menambah atau Mengubah Materi

1. **Tambah folder matkul baru:** Buka `data/folders.js`, tambahkan `{ id: 'kode-matkul', name: 'Nama Matkul' }`.
2. **Tambah/edit catatan:** Buat file baru di `data/` (atau edit file yang sudah ada), lalu daftarkan `<script src="./data/nama-file.js"></script>` di bagian bawah `index.html` sebelum `js/app.js`. Materi ISBD (Bu Sri), Bab I–VIII, tersedia di `data/notes-isbd.js`.

## Cara Deploy Gratis ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `catatan-uts`).
2. Upload seluruh isi folder ini (`index.html`, `README.md`, `css/`, `data/`, `js/`) ke repository tersebut.
3. Buka **Settings → Pages** di repository GitHub.
4. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`, klik **Save**.
5. Tunggu ±1 menit hingga URL `https://username.github.io/catatan-uts/` aktif dan siap dibuka dari HP maupun laptop.
