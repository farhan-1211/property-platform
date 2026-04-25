import { useState } from 'react'
import { FaEye, FaCheck } from 'react-icons/fa'

const SalesManagement = () => {
  const [sales] = useState([
    { id: 1, property: 'Rumah Mewah di Senayan', buyer: 'John Doe', type: 'Direct', amount: 'Rp 5 M', date: '2024-03-15', status: 'Completed' },
    { id: 2, property: 'Apartemen Jakarta Pusat', buyer: 'Jane Smith', type: 'Credit', amount: 'Rp 450 Jt', date: '2024-03-10', status: 'Pending' },
    { id: 3, property: 'Ruko Kemang', buyer: 'Bob Johnson', type: 'Auction', amount: 'Rp 2.5 M', date: '2024-03-05', status: 'Completed' },
  ])

  const getStatusColor = (status) => {
    return status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'Direct': return 'bg-blue-100 text-blue-800'
      case 'Auction': return 'bg-orange-100 text-orange-800'
      case 'Credit': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manajemen Penjualan</h1>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Properti</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Pembeli</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Tipe</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Nominal</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Tanggal</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-800 font-semibold">{sale.property}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{sale.buyer}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(sale.type)}`}>
                    {sale.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-800 font-semibold">{sale.amount}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{sale.date}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(sale.status)}`}>
                    {sale.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-600 hover:text-blue-700">
                    <FaEye />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default SalesManagement
