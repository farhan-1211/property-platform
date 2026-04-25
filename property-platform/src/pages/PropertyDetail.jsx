import { useParams, useNavigate } from 'react-router-dom'
import { useProperty } from '../context/PropertyContext'
import { useAuth } from '../context/AuthContext'
import { FaBed, FaBath, FaRuler, FaMapMarkerAlt, FaArrowLeft, FaShoppingCart, FaPhone } from 'react-icons/fa'
import { formatCurrency } from '../utils/formatters'

const PropertyDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPropertyById } = useProperty()
  const { isAuthenticated } = useAuth()
  const property = getPropertyById(id)

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Properti Tidak Ditemukan</h1>
          <button
            onClick={() => navigate('/properties')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Kembali ke Daftar
          </button>
        </div>
      </div>
    )
  }

  const saleTypeLabels = {
    direct: 'Beli Putus',
    auction: 'Lelang',
    credit: 'Kredit'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/properties')}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <FaArrowLeft className="mr-2" />
          Kembali ke Daftar
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Details */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{property.title}</h1>

              {/* Location */}
              <div className="flex items-center text-gray-600 mb-6">
                <FaMapMarkerAlt className="mr-2 text-red-500" />
                <span>{property.location}</span>
              </div>

              {/* Sale Type Badge */}
              <div className="mb-6">
                <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {saleTypeLabels[property.saleType]}
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <p className="text-gray-600 text-sm mb-2">Harga</p>
                <p className="text-4xl font-bold text-blue-600">{formatCurrency(property.price)}</p>
              </div>

              {/* Property Details */}
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b">
                <div>
                  <div className="flex items-center text-gray-600 mb-2">
                    <FaBed className="mr-2" />
                    <span className="text-sm">Kamar Tidur</span>
                  </div>
                  <p className="text-2xl font-bold">{property.bedrooms}</p>
                </div>
                <div>
                  <div className="flex items-center text-gray-600 mb-2">
                    <FaBath className="mr-2" />
                    <span className="text-sm">Kamar Mandi</span>
                  </div>
                  <p className="text-2xl font-bold">{property.bathrooms}</p>
                </div>
                <div>
                  <div className="flex items-center text-gray-600 mb-2">
                    <FaRuler className="mr-2" />
                    <span className="text-sm">Luas Tanah</span>
                  </div>
                  <p className="text-2xl font-bold">{property.area} m²</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Deskripsi Properti</h2>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6 sticky top-20">
              <h3 className="text-xl font-bold mb-4">Tertarik dengan Properti ini?</h3>

              {isAuthenticated ? (
                <div className="space-y-3">
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2 font-semibold">
                    <FaShoppingCart />
                    <span>Ajukan Penawaran</span>
                  </button>
                  <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 flex items-center justify-center space-x-2 font-semibold">
                    <FaPhone />
                    <span>Hubungi Agen</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-gray-600 text-center mb-3">Masuk untuk membuat penawaran</p>
                  <button
                    onClick={() => navigate('/login')}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    Masuk
                  </button>
                </div>
              )}
            </div>

            {/* Insurance Options */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Pilihan Asuransi</h3>
              <div className="space-y-3">
                {property.insuranceOptions.map((insurance) => (
                  <label key={insurance} className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-gray-700 capitalize">{insurance.replace('-', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetail
