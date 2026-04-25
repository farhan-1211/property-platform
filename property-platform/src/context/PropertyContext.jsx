import { createContext, useState, useContext } from 'react'

const PropertyContext = createContext()

export const useProperty = () => {
  const context = useContext(PropertyContext)
  if (!context) {
    throw new Error('useProperty must be used within PropertyProvider')
  }
  return context
}

// Mock data - Replace dengan API calls
const mockProperties = [
  {
    id: 1,
    title: 'Rumah Mewah di Senayan',
    price: 5000000000,
    location: 'Jakarta Selatan',
    type: 'Rumah',
    area: 500,
    bedrooms: 4,
    bathrooms: 3,
    image: 'https://via.placeholder.com/400x300?text=Property+1',
    description: 'Rumah mewah dengan design modern di area premium Senayan',
    saleType: 'direct', // direct, auction, credit
    insuranceOptions: ['asuransi-kebakaran', 'asuransi-gempa']
  },
  {
    id: 2,
    title: 'Apartemen Studio di Pusat Kota',
    price: 500000000,
    location: 'Jakarta Pusat',
    type: 'Apartemen',
    area: 35,
    bedrooms: 1,
    bathrooms: 1,
    image: 'https://via.placeholder.com/400x300?text=Property+2',
    description: 'Apartemen studio yang nyaman dengan lokasi strategis',
    saleType: 'credit',
    insuranceOptions: ['asuransi-kebakaran']
  }
]

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState(mockProperties)
  const [filters, setFilters] = useState({
    type: '',
    location: '',
    priceRange: [0, 10000000000],
    saleType: ''
  })

  const getProperties = () => properties

  const getPropertyById = (id) => properties.find(p => p.id === parseInt(id))

  const filterProperties = (filterCriteria) => {
    setFilters(filterCriteria)
    return properties.filter(property => {
      if (filterCriteria.type && property.type !== filterCriteria.type) return false
      if (filterCriteria.location && !property.location.includes(filterCriteria.location)) return false
      if (filterCriteria.priceRange) {
        if (property.price < filterCriteria.priceRange[0] || property.price > filterCriteria.priceRange[1]) {
          return false
        }
      }
      if (filterCriteria.saleType && property.saleType !== filterCriteria.saleType) return false
      return true
    })
  }

  const addProperty = (propertyData) => {
    const newProperty = {
      id: Math.max(...properties.map(p => p.id), 0) + 1,
      ...propertyData
    }
    setProperties([...properties, newProperty])
    return newProperty
  }

  const updateProperty = (id, propertyData) => {
    setProperties(properties.map(p => p.id === id ? { ...p, ...propertyData } : p))
  }

  const deleteProperty = (id) => {
    setProperties(properties.filter(p => p.id !== id))
  }

  return (
    <PropertyContext.Provider value={{
      properties,
      filters,
      getProperties,
      getPropertyById,
      filterProperties,
      addProperty,
      updateProperty,
      deleteProperty
    }}>
      {children}
    </PropertyContext.Provider>
  )
}
