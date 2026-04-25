import { useState } from 'react'
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa'

const InsuranceManagement = () => {
  const [insurances] = useState([
    { id: 1, name: 'Asuransi Kebakaran Properti', provider: 'Asuransi XYZ', premium: 'Rp 500K/tahun', coverage: 'Rp 500 Jt', active: true },
    { id: 2, name: 'Asuransi Gempa Bumi', provider: 'Asuransi ABC', premium: 'Rp 750K/tahun', coverage: 'Rp 1 M', active: true },
    { id: 3, name: 'Asuransi Perlindungan Hukum', provider: 'Asuransi DEF', premium: 'Rp 300K/tahun', coverage: 'Unlimited', active: false },
  ])

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Asuransi</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
          <FaPlus />
          <span>Tambah Asuransi</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Nama Asuransi</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Provider</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Premi</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Coverage</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {insurances.map((insurance) => (
              <tr key={insurance.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-800 font-semibold">{insurance.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{insurance.provider}</td>
                <td className="px-6 py-4 text-sm text-gray-800">{insurance.premium}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{insurance.coverage}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${insurance.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {insurance.active ? 'Aktif' : 'Tidak Aktif'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm space-x-2 flex">
                  <button className="text-blue-600 hover:text-blue-700">
                    <FaEdit />
                  </button>
                  <button className="text-red-600 hover:text-red-700">
                    <FaTrash />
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

export default InsuranceManagement
