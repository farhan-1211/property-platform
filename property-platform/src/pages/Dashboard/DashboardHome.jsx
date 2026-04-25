import { FaBox, FaUsers, FaChartBar, FaShoppingCart } from 'react-icons/fa'
import { useProperty } from '../../context/PropertyContext'

const DashboardHome = () => {
  const { properties } = useProperty()

  const stats = [
    {
      title: 'Total Properti',
      value: properties.length,
      icon: FaBox,
      color: 'bg-blue-600'
    },
    {
      title: 'Total Pengguna',
      value: 1250,
      icon: FaUsers,
      color: 'bg-green-600'
    },
    {
      title: 'Total Penjualan',
      value: 45,
      icon: FaShoppingCart,
      color: 'bg-purple-600'
    },
    {
      title: 'Pendapatan',
      value: 'Rp 2.5 M',
      icon: FaChartBar,
      color: 'bg-orange-600'
    }
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-white p-4 rounded-lg`}>
                  <Icon className="text-2xl" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Penjualan Bulanan</h2>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Chart placeholder - Gunakan library Chart.js atau Recharts</p>
          </div>
        </div>

        {/* Sales by Type */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Penjualan per Tipe</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Beli Putus</span>
              <div className="w-48 bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <span className="text-gray-800 font-semibold">60%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Lelang</span>
              <div className="w-48 bg-gray-200 rounded-full h-2">
                <div className="bg-orange-600 h-2 rounded-full" style={{ width: '25%' }}></div>
              </div>
              <span className="text-gray-800 font-semibold">25%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Kredit</span>
              <div className="w-48 bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
              <span className="text-gray-800 font-semibold">15%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6 mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Aktivitas Terbaru</h2>
        <div className="space-y-4">
          <div className="flex items-center border-b pb-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mr-4"></div>
            <div className="flex-1">
              <p className="text-gray-800 font-semibold">Properti baru ditambahkan</p>
              <p className="text-gray-600 text-sm">Rumah mewah di Senayan</p>
            </div>
            <span className="text-gray-500 text-sm">2 jam lalu</span>
          </div>
          <div className="flex items-center border-b pb-3">
            <div className="w-2 h-2 bg-green-600 rounded-full mr-4"></div>
            <div className="flex-1">
              <p className="text-gray-800 font-semibold">Pengguna baru mendaftar</p>
              <p className="text-gray-600 text-sm">John Doe (john@example.com)</p>
            </div>
            <span className="text-gray-500 text-sm">5 jam lalu</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-orange-600 rounded-full mr-4"></div>
            <div className="flex-1">
              <p className="text-gray-800 font-semibold">Penawaran diterima</p>
              <p className="text-gray-600 text-sm">Apartemen di Jakarta Pusat - Rp 450 juta</p>
            </div>
            <span className="text-gray-500 text-sm">1 hari lalu</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome
