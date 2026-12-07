Product Requirements Document (PRD)

YazidDEV — Website Portofolio Personal Interaktif
Spesifikasi Produk untuk Personal Branding & Aplikasi Kerja Junior Web Developer

1. Informasi Dasar & Ringkasan (Overview)
Atribut	Detail
Nama Produk	YazidDEV
Jenis Produk	Website Portofolio Personal Interaktif (Personal Branding)
Pemilik Produk	Yazid (Junior Web Developer)
Tanggal Pembuatan	8 Desember 2026
Status Dokumen	Draft v1.0
Latar Belakang
Sebagai kandidat Junior Web Developer, diperlukan sebuah wadah digital yang tidak hanya menampilkan daftar riwayat hidup secara statis, tetapi juga mendemonstrasikan kemampuan teknis dan estetika secara langsung melalui elemen interaktif.

Tujuan & Metrik Keberhasilan (Goals & Objectives)
Tujuan Utama: Membangun citra profesional (personal branding) yang kuat untuk menarik perhatian perekrut dan mempermudah proses lamaran kerja atau magang di bidang pengembangan web.
Metrik Keberhasilan:
Skor performa Google Lighthouse minimal 90+ untuk kategori Performance, Accessibility, dan Best Practices.
Perekrut dapat mengakses informasi inti (profil, keahlian, proyek, dan kontak) dalam waktu kurang dari 2 menit.
Tersedianya akses unduh CV atau pengiriman pesan langsung tanpa hambatan.
2. Target Pengguna & Skenario (User Persona & Use Cases)
Target Pengguna
HRD / Recruiter: Mencari kandidat Junior Web Developer yang memiliki dasar teknis kuat, komunikasi visual yang baik, serta informasi kontak dan CV yang mudah diakses.
Tim Teknis / Pencari Anak Magang (Tech Lead / Hiring Manager): Ingin melihat bukti nyata kemampuan coding, struktur proyek, demo langsung (live preview), dan repositori kode (GitHub).
PRD — YazidDEV Personal Portfolio Website
Page 1 of 4
User Stories
Sebagai HRD, saya ingin langsung melihat ringkasan profil dan tombol unduh CV di bagian awal halaman, agar saya bisa menilai kecocokan kandidat dengan cepat.
Sebagai pencari anak magang / Tech Lead, saya ingin berinteraksi dengan daftar teknologi dan mencoba langsung demo proyek yang pernah dibuat, agar saya yakin dengan kemampuan teknis kandidat.
Sebagai pengunjung, saya ingin menghubungi pemilik portofolio melalui formulir atau tautan kontak langsung dari perangkat apa pun, agar proses komunikasi berjalan lancar.
3. Ruang Lingkup (Scope)
In-Scope (Fitur Rilis v1.0)	Out-of-Scope (Non-Goals)
Halaman utama (Single Page Application / halaman bergulir mulus) dengan 5 bagian berurutan: Hero Section, About Me, Tech Stack / Skills, Projects Showcase, dan Contact Person.
Elemen interaktif pada setiap bagian (animasi mikro, filter proyek, pratinjau tech stack, dan formulir kontak interaktif).
Desain responsif penuh (Desktop, Mobile, dan iOS).
Perlindungan data pribadi dasar dan keamanan formulir.
Sistem manajemen konten (CMS / Admin Dashboard) kompleks dengan login multi-pengguna (konten dikelola langsung melalui kode atau file konfigurasi statis).
Fitur blog atau artikel panjang pada versi rilis pertama.
Sistem obrolan langsung (live chat) real-time.
4. Kebutuhan Fungsional (Functional Requirements)
Alur Pengguna (User Flow)
Pengunjung menelusuri halaman secara berurutan dari atas ke bawah dengan bantuan bilah navigasi sticky di bagian atas untuk melompat antar-bagian:

1. Hero Section → 2. About Me → 3. Tech Stack (Keahlian) → 4. Projects (Contoh Proyek) → 5. Contact Person
4.1. Hero Section
Tampilan: Nama lengkap / jenama YazidDEV, peran (Junior Web Developer), kalimat perkenalan singkat yang menarik, serta ilustrasi atau elemen visual interaktif (efek kursor, animasi teks mengetik, atau objek SVG ringan).
Aksi Utama (Call to Action): Tombol "Lihat Proyek" (menggulir halus ke bagian proyek) dan tombol "Unduh CV" (mengunduh file PDF CV terbaru).
PRD — YazidDEV Personal Portfolio Website
Page 2 of 4
4.2. About Me
Konten: Ringkasan latar belakang pendidikan, minat di bidang web development, nilai kerja, serta tujuan karier sebagai Junior Web Developer.
Interaktivitas: Tab atau kartu interaktif (peralihan antara Ringkasan, Pendidikan, dan Pengalaman/Sertifikasi) agar tampilan tetap ringkas namun informatif.
4.3. Keahlian Teknologi (Tech Stack & Skills)
Konten: Daftar bahasa pemrograman, framework, dan alat pengembangan yang dikuasai (HTML, CSS, JavaScript, React/Next.js, Tailwind CSS, Git, dan lainnya).
Interaktivitas: Kategori filter (Frontend, Backend, Tools) serta efek hover atau klik pada ikon teknologi yang menampilkan tingkat penguasaan atau pengalaman penggunaan singkat dalam proyek.
4.4. Contoh Proyek (Projects Showcase)
Konten: Daftar proyek pilihan beserta gambar pratinjau (thumbnail), deskripsi masalah & solusi, tech stack yang digunakan, tautan Live Demo, dan tautan Source Code (GitHub).
Interaktivitas: Filter proyek berdasarkan teknologi yang digunakan serta Modal / Pop-up detail proyek saat kartu diklik untuk melihat penjelasan fitur lebih rinci tanpa meninggalkan halaman.
4.5. Contact Person
Konten: Tautan langsung ke profil profesional (LinkedIn, GitHub, Email) dan formulir kirim pesan cepat.
Interaktivitas & Validasi: Fitur one-click copy untuk menyalin alamat email beserta notifikasi toast ("Email berhasil disalin"), serta formulir kontak (Nama, Email, Subjek, Pesan) dengan validasi input langsung (real-time validation) dan umpan balik status pengiriman.
5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
5.1. Performa & Kecepatan Muat (Fast Load)
Target Kecepatan: First Contentful Paint (FCP) di bawah 1,5 detik dan Largest Contentful Paint (LCP) di bawah 2,5 detik.
Optimasi Aset: Kompresi gambar menggunakan format modern (WebP atau AVIF), penerapan lazy loading untuk gambar proyek di bawah layar, serta code splitting dan minifikasi aset CSS/JS.
Animasi Ringan: Animasi interaktif wajib menggunakan properti CSS yang terakselerasi GPU (transform dan opacity) agar tidak menyebabkan lag atau pergeseran tata letak (Cumulative Layout Shift < 0,1).
PRD — YazidDEV Personal Portfolio Website
Page 3 of 4
5.2. Perlindungan Data & Keamanan
Privasi Informasi Pribadi: Tidak menampilkan nomor telepon pribadi atau alamat rumah secara terbuka di halaman publik guna mencegah scraping dan spam. Komunikasi diarahkan melalui formulir atau email profesional.
Keamanan Formulir Kontak: Penerapan sanitasi input untuk mencegah serangan Cross-Site Scripting (XSS), perlindungan anti-spam (honeypot field atau Cloudflare Turnstile / reCAPTCHA ringan), serta pembatasan pengiriman (rate limiting).
Enkripsi & Kredensial: Pengiriman data wajib menggunakan protokol HTTPS terenkripsi, serta kunci API layanan email disimpan di sisi server (environment variables) tanpa terekspos di kode frontend.
5.3. Kompatibilitas Lintas Perangkat (Desktop, Mobile, & iOS)
Desain Responsif: Mendukung penuh berbagai ukuran layar mulai dari ponsel pintar (360px), tablet (768px), hingga layar desktop lebar (1440px+).
Optimasi Khusus iOS (Safari & Chrome iOS):
Menggunakan unit tinggi layar modern (100dvh alih-alih 100vh) pada Hero Section agar tata letak tidak terpotong oleh bilah alamat dinamis Safari iOS.
Memastikan semua elemen interaktif (tombol, kartu, filter) merespons sentuhan dengan baik tanpa hambatan efek hover yang macet (sticky hover di layar sentuh).
Ukuran font input formulir minimal 16px untuk mencegah Safari iOS melakukan auto-zoom paksa saat pengguna mengetik di kolom kontak.
6. Rencana Peluncuran & Ketergantungan (Release Plan & Dependencies)
Fase	Estimasi Waktu	Target Keluaran (Deliverables)
Fase 1: Desain & Wireframing	Minggu 1	Pembuatan tata letak UI/UX responsif (Desktop & Mobile) dan pemilihan aset visual.
Fase 2: Pengembangan Frontend	Minggu 2–3	Pembuatan komponen 5 bagian utama, implementasi animasi ringan, dan integrasi formulir kontak.
Fase 3: Pengujian & Audit	Minggu 4	Uji kecepatan Lighthouse, uji tampilan pada perangkat iOS/Android/Desktop, serta audit keamanan input.
Fase 4: Deployment	Akhir Minggu 4	Publikasi ke hosting (Vercel atau Netlify) dengan domain khusus dan penautan ke profil LinkedIn/CV.
Ketergantungan (Dependencies)
Aset Konten: Foto profil profesional, file CV terbaru (PDF), daftar proyek beserta deskripsi, tangkapan layar proyek, dan tautan repositori GitHub.
Layanan Pihak Ketiga: Integrasi pengiriman pesan formulir kontak (seperti Resend, EmailJS, atau Formspree).



7. larangan     : jangan  