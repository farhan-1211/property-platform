import { useState, useMemo } from 'react'
import { useProperty } from '../context/PropertyContext'
import PropertyCard from '../components/PropertyCard'
import PropertyFilter from '../components/PropertyFilter'

const PropertyList = () => {
  const { properties, filters } = useProperty()
  const [sortBy, setSortBy] = useState('newest')

  const filteredAndSortedProperties = useMemo(() => {
    let result = [...properties]

    // Apply filters
    if (filters.type) {
      result = result.filter(p => p.type === filters.type)
    }
    if (filters.location) {
      result = result.filter(p => p.location.toLowerCase().includes(filters.location.toLowerCase()))
    }
    if (filters.saleType) {
      result = result.filter(p => p.saleType === filters.saleType)
    }
    if (filters.priceRange) {
      result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1])
    }

    // Apply sorting
    switch (sortBy) {
      case 'priceLow':
        result.sort((a, b) => a.price - b.price)
        break
      case 'priceHigh':
        result.sort((a, b) => b.price - a.price)
        break
      case 'newest':
      default:
        result.sort((a, b) => b.id - a.id)
        break
    }

    return result
  }, [properties, filters, sortBy])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Daftar Properti</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <div className="lg:col-span-1">
            <PropertyFilter />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-600">
                Menampilkan <strong>{filteredAndSortedProperties.length}</strong> properti
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="newest">Terbaru</option>
                <option value="priceLow">Harga Terendah</option>
                <option value="priceHigh">Harga Tertinggi</option>
              </select>
            </div>

            {/* Properties Grid */}
            {filteredAndSortedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAndSortedProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-600 text-lg">Tidak ada properti yang sesuai dengan filter Anda</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyList
