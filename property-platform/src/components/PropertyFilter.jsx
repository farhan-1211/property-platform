import { useState } from 'react'
import { useProperty } from '../context/PropertyContext'
import { FaSearch } from 'react-icons/fa'

const PropertyFilter = () => {
  const { filterProperties } = useProperty()
  const [filters, setFilters] = useState({
    type: '',
    location: '',
    saleType: '',
    priceRange: [0, 10000000000]
  })

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    const newFilters = { ...filters, [name]: value }
    setFilters(newFilters)
    filterProperties(newFilters)
  }

  const handlePriceChange = (e) => {
    const { name, value } = e.target
    const newPriceRange = [...filters.priceRange]
    if (name === 'minPrice') {
      newPriceRange[0] = parseInt(value) || 0
    } else {
      newPriceRange[1] = parseInt(value) || 10000000000
    }
    const newFilters = { ...filters, priceRange: newPriceRange }
    setFilters(newFilters)
    filterProperties(newFilters)
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-6">Filter Properti</h3>

      <div className="space-y-4">
        {/* Search by Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lokasi
          </label>
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              placeholder="Cari lokasi..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipe Properti
          </label>
          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Semua Tipe</option>
            <option value="Rumah">Rumah</option>
            <option value="Apartemen">Apartemen</option>
            <option value="Ruko">Ruko</option>
            <option value="Tanah">Tanah</option>
          </select>
        </div>

        {/* Sale Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipe Penjualan
          </label>
          <select
            name="saleType"
            value={filters.saleType}
            onChange={handleFilterChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Semua Tipe</option>
            <option value="direct">Beli Putus</option>
            <option value="auction">Lelang</option>
            <option value="credit">Kredit</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rentang Harga
          </label>
          <div className="space-y-2">
            <input
              type="number"
              name="minPrice"
              value={filters.priceRange[0]}
              onChange={handlePriceChange}
              placeholder="Harga Minimum"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="number"
              name="maxPrice"
              value={filters.priceRange[1]}
              onChange={handlePriceChange}
              placeholder="Harga Maksimum"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          onClick={() => {
            setFilters({
              type: '',
              location: '',
              saleType: '',
              priceRange: [0, 10000000000]
            })
            filterProperties({})
          }}
          className="w-full bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Reset Filter
        </button>
      </div>
    </div>
  )
}

export default PropertyFilter
