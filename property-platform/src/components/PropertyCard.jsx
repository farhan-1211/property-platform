import { Link } from 'react-router-dom'
import { FaBed, FaBath, FaRuler, FaMapMarkerAlt } from 'react-icons/fa'
import { formatCurrency } from '../utils/formatters'

const PropertyCard = ({ property }) => {
  const saleTypeLabels = {
    direct: 'Beli Putus',
    auction: 'Lelang',
    credit: 'Kredit'
  }

  return (
    <Link to={`/property/${property.id}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="relative overflow-hidden h-48">
          <img 
            src={property.image} 
            alt={property.title}
            className="w-full h-full object-cover hover:scale-110 transition-transform"
          />
          <div className="absolute top-3 right-3">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {saleTypeLabels[property.saleType]}
            </span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 mb-2 truncate">{property.title}</h3>
          
          <div className="flex items-center text-gray-600 mb-3">
            <FaMapMarkerAlt className="mr-2 text-red-500" />
            <span className="text-sm">{property.location}</span>
          </div>

          <div className="text-2xl font-bold text-blue-600 mb-3">
            {formatCurrency(property.price)}
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3 text-center text-gray-600">
            <div>
              <FaBed className="mx-auto mb-1" />
              <span className="text-sm">{property.bedrooms} Kamar</span>
            </div>
            <div>
              <FaBath className="mx-auto mb-1" />
              <span className="text-sm">{property.bathrooms} Kamar Mandi</span>
            </div>
            <div>
              <FaRuler className="mx-auto mb-1" />
              <span className="text-sm">{property.area} m²</span>
            </div>
          </div>

          <div className="border-t pt-3">
            <p className="text-sm text-gray-600 line-clamp-2">{property.description}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard
