# Academic Health System (AHS)

Website kesehatan akademik dengan chatbot AI berbasis Gemini untuk memberikan informasi kesehatan yang akurat dan profesional.

## Fitur Utama

- **Chatbot Publik**: Akses chatbot di `/chat` untuk konsultasi kesehatan umum
- **Dashboard Admin**: Panel admin untuk mengelola data dan uji coba chatbot
- **API Backend**: Server Express.js dengan autentikasi admin dan integrasi Gemini AI
- **WordPress Plugin**: Plugin untuk embed chatbot di situs WordPress

## Teknologi

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **Backend**: Node.js, Express.js, Prisma (opsional)
- **AI**: Google Gemini API
- **Database**: JSON files (untuk demo), bisa diintegrasikan dengan PostgreSQL

## Instalasi

1. **Backend**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Konfigurasi**:
   - Set `GEMINI_API_KEY` di `backend/.env`
   - Akses di `http://localhost:3000`

## Penggunaan

- **Chatbot**: Kunjungi `/chat` untuk berinteraksi dengan AI kesehatan
- **Admin**: Login di `/admin/login` untuk akses dashboard
- **WordPress**: Gunakan shortcode `[ahs_gemini_chatbot]` di halaman WP

## Catatan

Chatbot memberikan informasi umum kesehatan dan selalu menyarankan konsultasi dengan profesional medis untuk nasihat spesifik.