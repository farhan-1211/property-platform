import { Link } from 'react-router-dom'
import { FaSearch, FaGavel, FaFileContract, FaHandshake, FaShieldAlt } from 'react-icons/fa'

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Temukan Properti Impianmu</h1>
            <p className="text-xl mb-8">Platform jual beli properti terpercaya dengan berbagai pilihan pembayaran</p>
            
            {/* Search Bar */}
            <div className="flex max-w-2xl mx-auto bg-white rounded-lg p-2">
              <input
                type="text"
                placeholder="Cari lokasi properti..."
                className="flex-1 px-4 py-2 text-gray-800 focus:outline-none"
              />
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                <FaSearch />
                <span>Cari</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Cara Membeli Properti Kami</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Beli Putus */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <FaHandshake className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Beli Putus</h3>
              <p className="text-gray-600">Beli properti langsung tanpa cicilan dengan harga yang telah disepakati.</p>
            </div>

            {/* Lelang */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <FaGavel className="text-4xl text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Lelang</h3>
              <p className="text-gray-600">Dapatkan properti dengan harga terbaik melalui sistem lelang yang transparan.</p>
            </div>

            {/* Kredit */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <FaFileContract className="text-4xl text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Kredit</h3>
              <p className="text-gray-600">Cicil properti dengan tenor panjang dan bunga yang kompetitif.</p>
            </div>

            {/* Asuransi */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <FaShieldAlt className="text-4xl text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Asuransi</h3>
              <p className="text-gray-600">Lindungi investasi propertimu dengan berbagai pilihan asuransi terintegrasi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Siap Mencari Properti Impianmu?</h2>
          <p className="text-xl mb-8">Jelajahi ribuan properti pilihan kami sekarang juga</p>
          <Link
            to="/properties"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block"
          >
            Lihat Semua Properti
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">10K+</div>
              <p className="text-gray-600 mt-2">Properti Tersedia</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">50K+</div>
              <p className="text-gray-600 mt-2">Pengguna Aktif</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">1M+</div>
              <p className="text-gray-600 mt-2">Transaksi Sukses</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">15+</div>
              <p className="text-gray-600 mt-2">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
