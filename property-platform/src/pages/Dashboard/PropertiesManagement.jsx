import { useState } from 'react'
import { useProperty } from '../../context/PropertyContext'
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa'

const PropertiesManagement = () => {
  const { properties, deleteProperty } = useProperty()
  const [showModal, setShowModal] = useState(false)

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus properti ini?')) {
      deleteProperty(id)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Properti</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <FaPlus />
          <span>Tambah Properti</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Judul</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Lokasi</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Harga</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Tipe</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((property) => (
              <tr key={property.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-800">{property.title}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{property.location}</td>
                <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                  Rp {(property.price / 1000000000).toFixed(1)} M
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {property.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm space-x-2 flex">
                  <button className="text-blue-600 hover:text-blue-700">
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(property.id)}
                    className="text-red-600 hover:text-red-700"
                  >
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

export default PropertiesManagement
