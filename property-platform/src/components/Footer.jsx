const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">PropertyHub</h3>
            <p className="text-gray-400">Platform penjualan properti terpercaya dengan sistem lelang, beli putus, dan kredit.</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Produk</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Jual Lelang</a></li>
              <li><a href="#" className="hover:text-white">Beli Putus</a></li>
              <li><a href="#" className="hover:text-white">Kredit Properti</a></li>
              <li><a href="#" className="hover:text-white">Asuransi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Karir</a></li>
              <li><a href="#" className="hover:text-white">Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-white">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-white">Kebijakan Cookie</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 PropertyHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
