# Property Platform

Platform penjualan properti dengan sistem lelang, beli putus, dan kredit dengan asuransi terintegrasi.

## Fitur Utama

### Frontend (Company Profile)
- **Homepage** - Presentasi platform dan produk
- **Daftar Properti** - List properti dengan filter dan search
- **Detail Properti** - Informasi lengkap properti dengan opsi asuransi
- **Sistem Autentikasi** - Login dan Register
- **Responsif** - Mobile-friendly design

### Tipe Penjualan
- **Beli Putus** - Pembelian langsung dengan harga tetap
- **Lelang** - Sistem lelang properti transparan
- **Kredit** - Cicilan dengan tenor panjang dan bunga kompetitif

### Integrasi Asuransi
- Asuransi Kebakaran
- Asuransi Gempa Bumi
- Asuransi Perlindungan Hukum
- Opsi asuransi yang dapat dipilih saat pembelian

### Dashboard Admin
- **Manajemen Properti** - Tambah, edit, hapus properti
- **Manajemen Pengguna** - Kelola user dan role
- **Manajemen Penjualan** - Track semua transaksi penjualan
- **Manajemen Asuransi** - Kelola paket asuransi
- **Dashboard Statistik** - Analytics dan reporting

## Tech Stack

### Frontend
- **React 18** - UI Framework
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **Axios** - HTTP Client
- **Vite** - Build tool

### Development Tools
- **Node.js** - Runtime
- **npm/yarn** - Package manager

## Instalasi

### Prerequisites
- Node.js v16+ 
- npm atau yarn

### Setup

1. **Install Node.js**
   - Download dari https://nodejs.org/
   - Pilih LTS version
   - Install dengan default settings

2. **Navigate ke project directory**
   ```bash
   cd "d:\project\company profile\property-platform"
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   Project akan berjalan di http://localhost:5173

## Scripts

```bash
# Development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Folder Structure

```
property-platform/
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard/       # Dashboard components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── PropertyCard.jsx
│   │   └── PropertyFilter.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── PropertyList.jsx
│   │   ├── PropertyDetail.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── Dashboard/       # Dashboard pages
│   ├── layouts/             # Layout components
│   │   ├── MainLayout.jsx
│   │   └── DashboardLayout.jsx
│   ├── context/             # Context API
│   │   ├── AuthContext.jsx
│   │   └── PropertyContext.jsx
│   ├── api/                 # API configuration
│   │   ├── config.js
│   │   └── client.js
│   ├── utils/               # Utility functions
│   │   └── formatters.js
│   ├── styles/              # CSS files
│   │   └── index.css
│   ├── App.jsx              # Main App component
│   └── main.jsx             # Entry point
├── public/                  # Static files
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
└── .gitignore
```

## Fitur yang Tersedia

### Halaman Publik
- ✅ Homepage dengan hero section dan feature showcase
- ✅ Daftar properti dengan filtering
- ✅ Detail properti dengan opsi asuransi
- ✅ Login dan Register
- ✅ Header dan Footer responsif

### Dashboard Admin
- ✅ Dashboard Home dengan statistik
- ✅ Manajemen Properti (CRUD)
- ✅ Manajemen Pengguna
- ✅ Manajemen Penjualan
- ✅ Manajemen Asuransi
- ✅ Responsive sidebar navigation

### Context & State Management
- ✅ Authentication Context
- ✅ Property Context dengan mock data
- ✅ Local storage persistence

## Fitur yang Akan Ditambahkan

- [ ] Integrasi API backend
- [ ] Payment gateway integration (e.g., Midtrans)
- [ ] Real-time notification
- [ ] Email notification
- [ ] Advanced analytics & reporting
- [ ] Chat/Support system
- [ ] Property review & rating
- [ ] Image gallery & video tour
- [ ] Advanced search filters
- [ ] Mobile app version

## Environment Variables

Buat file `.env` di root project:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## API Endpoints (untuk future development)

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout

GET    /api/properties
GET    /api/properties/:id
POST   /api/properties
PUT    /api/properties/:id
DELETE /api/properties/:id

GET    /api/users
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id

GET    /api/sales
POST   /api/sales

GET    /api/insurance
POST   /api/insurance
```

## Testing Credentials

Untuk testing dashboard admin:
- Email: `admin@example.com`
- Password: `admin123`

Halaman login terletak di `/login`
Dashboard terletak di `/dashboard`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Lisensi

MIT

## Kontak & Support

Untuk support atau pertanyaan, silakan hubungi team development.

---

**Created:** April 2024  
**Version:** 1.0.0
