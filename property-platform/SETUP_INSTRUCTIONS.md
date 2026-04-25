# SETUP INSTRUCTIONS - Property Platform

## 📋 Prerequisites
Sebelum memulai, pastikan Anda telah install:
- **Node.js** (v16 atau lebih baru) - Download dari https://nodejs.org/
- **npm** (biasanya sudah include dengan Node.js)

## ✅ Verifikasi Instalasi

Buka Command Prompt atau PowerShell dan jalankan:

```bash
node --version
npm --version
```

Jika keduanya menampilkan versi, Anda siap melanjutkan.

## 🚀 Langkah-Langkah Setup

### 1. Buka Terminal di Project Folder
```bash
cd "d:\project\company profile\property-platform"
```

### 2. Install Semua Dependencies
Jalankan perintah ini untuk menginstall semua package yang diperlukan:

```bash
npm install
```

Tunggu proses selesai (biasanya 2-5 menit tergantung kecepatan internet).

### 3. Jalankan Development Server
```bash
npm run dev
```

Server akan berjalan di: **http://localhost:5173**

Browser seharusnya otomatis membuka halaman. Jika tidak, buka manual di alamat di atas.

## 📂 Project Structure

Project ini memiliki struktur berikut:

```
property-platform/
├── src/                    # Source code
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── layouts/           # Layout components
│   ├── context/           # State management
│   ├── api/               # API configuration
│   ├── utils/             # Utility functions
│   ├── styles/            # CSS files
│   ├── App.jsx            # Root component
│   └── main.jsx           # Entry point
├── public/                # Static files
├── index.html             # HTML template
├── package.json           # Dependencies list
├── vite.config.js         # Vite config
├── tailwind.config.js     # Tailwind CSS config
└── README.md              # Documentation
```

## 🎯 Fitur Utama

### Homepage
- Landing page dengan hero section
- Showcase fitur: Beli Putus, Lelang, Kredit, Asuransi
- Search bar untuk mencari properti

### Daftar Properti
- Filter berdasarkan lokasi, tipe, harga, tipe penjualan
- Sorting harga terendah/tertinggi
- Responsive grid layout

### Detail Properti
- Informasi lengkap properti
- Opsi asuransi yang dapat dipilih
- Action buttons untuk penawaran

### Authentication
- Halaman Login dengan form validation
- Halaman Register dengan password confirmation
- Persistent login dengan localStorage

### Dashboard Admin
- Dashboard home dengan statistik
- Manajemen Properti (CRUD operations)
- Manajemen Pengguna
- Manajemen Penjualan
- Manajemen Asuransi
- Responsive sidebar navigation

## 🔐 Testing Dashboard

Untuk test dashboard admin:
1. Klik "Daftar" di navbar
2. Isi form dengan data apapun:
   - Nama: John Doe
   - Email: john@example.com
   - Password: 123456
3. Klik "Daftar"
4. Anda akan redirect ke Dashboard

Atau gunakan menu "Masuk" untuk login kembali.

## 📝 Available Commands

```bash
# Development server dengan hot reload
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🎨 Styling

Project menggunakan:
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library (FaXxx icons)
- Custom CSS untuk animasi dan custom styles

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📚 Dependencies

### Main Dependencies
- **react** (v18.2.0) - UI Library
- **react-dom** (v18.2.0) - React DOM
- **react-router-dom** (v6.20.0) - Routing
- **axios** (v1.6.0) - HTTP Client
- **react-icons** (v4.12.0) - Icons
- **date-fns** (v2.30.0) - Date utilities

### Dev Dependencies
- **vite** (v5.0.0) - Build tool
- **@vitejs/plugin-react** - React plugin untuk Vite
- **tailwindcss** - CSS Framework
- **postcss** & **autoprefixer** - CSS processing

## 🔧 Customization

### Mengubah Warna Primary
Edit di `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    },
  },
}
```

### Menambah Route Baru
Edit di `src/App.jsx`:
```jsx
<Route path="/your-path" element={<YourComponent />} />
```

### Menambah Context Baru
Buat file baru di `src/context/YourContext.jsx`

## ⚠️ Troubleshooting

### Error: "npm is not recognized"
- Install Node.js dari https://nodejs.org/
- Restart computer setelah install

### Port 5173 sudah digunakan
- Jalankan: `npm run dev -- --port 5174`
- Atau kill proses yang menggunakan port 5173

### Module not found
- Pastikan sudah run `npm install`
- Hapus `node_modules` folder dan run `npm install` lagi
- Clear npm cache: `npm cache clean --force`

### Styling tidak tampil
- Ensure Tailwind CSS sudah di-import di `src/styles/index.css`
- Restart dev server

## 🚀 Deployment

Untuk deploy ke production:

1. Build project:
   ```bash
   npm run build
   ```

2. Upload folder `dist/` ke hosting (Vercel, Netlify, etc.)

## 📖 Dokumentasi Lengkap

Lihat `README.md` untuk dokumentasi lebih lengkap.

## 💡 Tips

1. **Hot Module Replacement**: Perubahan code akan otomatis refresh di browser
2. **React DevTools**: Install extension React DevTools di browser untuk debugging
3. **Network Tab**: Gunakan DevTools Network tab untuk monitor API calls
4. **Console**: Buka DevTools Console untuk debugging
5. **Responsive Design**: Test di berbagai ukuran layar (F12 → Device Toolbar)

## 🎓 Next Steps

1. Familiarize dengan folder structure
2. Buka berbagai halaman untuk explore features
3. Edit components untuk customize
4. Integrate dengan backend API (ganti mock data dengan API calls)
5. Deploy ke production

## ❓ Pertanyaan?

Jika ada pertanyaan atau error, check:
1. Browser console (F12)
2. Terminal output
3. README.md
4. Component files comments

---

**Happy Coding! 🚀**

Dibuat: April 2024
