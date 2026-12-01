# ☕ Katalog Kopi Nusantara & Barista Virtual AI

Aplikasi web full-stack katalog biji kopi khas Nusantara yang dilengkapi asisten **Barista Virtual berbasis AI** untuk membantu pengguna menemukan profil rasa, metode seduh, hingga rekomendasi kopi sesuai selera.

🌐 **Live Demo:** [kopi.sumestawsome.xyz](https://kopi.sumestawsome.xyz)  
🔌 **Production API:** [api-kopi.sumestawsome.xyz/api/coffees](https://api-kopi.sumestawsome.xyz/api/coffees)

---

## ✨ Fitur Utama

- **Eksplorasi Katalog Kopi Nusantara:** Informasi lengkap meliputi daerah asal (*origin*), proses pascapanen, *roast level*, *tasting notes*, hingga rekomendasi metode seduh.
- **Pencarian & Filter Cepat:** Pencarian real-time berdasarkan nama kopi, profil rasa, maupun kategori.
- **Barista Virtual AI (Groq LLM):** Chatbot interaktif dengan basis pengetahuan kopi (*context-aware knowledge*) serta proteksi terhadap *prompt injection* agar respons tetap fokus pada topik kopi.
- **Arsitektur Decoupled Monorepo:** Pemisahan penuh antara REST API backend dan antarmuka frontend modern yang responsif.

---

## 🛠️ Teknologi yang Digunakan

### Backend (`/backend`)
- **Framework:** Laravel (PHP 8.3)
- **Database:** MySQL
- **AI Integration:** Groq Cloud API (LLM Inference)
- **API & Security:** Laravel Sanctum, CORS Configuration, Prompt Guardrails

### Frontend (`/frontend`)
- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Deployment:** Cloudflare Pages (Frontend) & cPanel Hosting (Backend API)

---

## 📁 Struktur Direktori

```text
katalog-kopi/
├── backend/          # Laravel REST API, database migrations, seeder katalog, & AI ChatController
├── frontend/         # Aplikasi SPA Vite + React + Tailwind CSS
└── .gitignore
