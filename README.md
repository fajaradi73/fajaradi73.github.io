# Portfolio — Fajar Adi Prasetyo

Website portofolio modular (HTML, CSS, dan JavaScript terpisah tanpa build step) yang siap langsung di-host gratis di **GitHub Pages** pada alamat `https://fajaradi73.github.io`.

## Struktur Proyek
```text
portfolio-fajar/
├── index.html          # Struktur UI utama (markup HTML bersih)
├── css/
│   ├── variables.css   # Design tokens & tema Light/Dark mode
│   ├── base.css        # Reset, tipografi, layout dasar, tombol & tag
│   └── components.css  # Styling komponen (Navbar, Hero, Projects, Skills, Experience, Contact)
├── js/
│   ├── data.js         # Data proyek, skill, pengalaman, pendidikan, dan kontak
│   ├── i18n.js         # Kamus terjemahan Bahasa Inggris (EN) & Indonesia (ID)
│   ├── render.js       # Renderer komponen UI dinamis dari data.js
│   └── main.js         # Controller state (ganti bahasa, dark mode, filter proyek)
├── assets/
│   ├── photo.jpg
│   ├── CV_Fajar_Adi_Prasetyo_EN.pdf
│   └── CV_Fajar_Adi_Prasetyo_ID.pdf
└── README.md
```

> **Tips edit:** Jika nanti ingin menambah proyek baru atau memperbarui pengalaman kerja, cukup edit file `js/data.js` tanpa perlu mengubah struktur HTML.

---

## Cara Upload Gratis ke GitHub Pages (`https://fajaradi73.github.io`)

### Langkah 1: Buat Repository di GitHub
1. Login ke akun GitHub Anda: **https://github.com/fajaradi73**
2. Klik tombol **+** di kanan atas → **New repository**.
3. Isi **Repository name** persis seperti ini:
   ```text
   fajaradi73.github.io
   ```
4. Pilih **Public**, lalu klik **Create repository**.

---

### Langkah 2: Upload File (Pilih Salah Satu Cara)

#### Cara A — Paling Mudah lewat Browser (Tanpa Terminal)
1. Di halaman repo baru `fajaradi73.github.io`, klik **uploading an existing file**.
2. Buka folder `D:\Documents\fajarproject\portfolio-fajar` di Windows Explorer.
3. Drag & drop semua file dan folder (`index.html`, `README.md`, `css`, `js`, `assets`) ke halaman GitHub.
4. Klik tombol hijau **Commit changes**.

#### Cara B — Lewat Terminal / PowerShell (Git CLI)
Buka PowerShell di folder `D:\Documents\fajarproject\portfolio-fajar`, lalu jalankan:
```powershell
git init
git add .
git commit -m "Initial modular portfolio release"
git branch -M main
git remote add origin https://github.com/fajaradi73/fajaradi73.github.io.git
git push -u origin main
```

---

### Langkah 3: Aktifkan GitHub Pages & Cek Website
1. Masuk ke tab **Settings** → menu **Pages** (sidebar kiri).
2. Pada bagian **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → klik **Save**.
3. Tunggu 1–2 menit, lalu buka:
   **https://fajaradi73.github.io**
"# portofolio" 
