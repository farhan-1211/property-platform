import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaBox, FaUsers, FaCog, FaBars, FaTimes, FaChartBar, FaFileAlt } from 'react-icons/fa'

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation()

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: FaHome },
    { label: 'Properti', path: '/dashboard/properties', icon: FaBox },
    { label: 'Pengguna', path: '/dashboard/users', icon: FaUsers },
    { label: 'Penjualan', path: '/dashboard/sales', icon: FaChartBar },
    { label: 'Asuransi', path: '/dashboard/insurance', icon: FaFileAlt },
    { label: 'Pengaturan', path: '/dashboard/settings', icon: FaCog }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 bg-blue-600 text-white p-2 rounded"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed md:static top-0 left-0 h-screen w-64 bg-gray-900 text-white
        transform transition-transform md:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        z-30 overflow-y-auto
      `}>
        <div className="p-6">
          <h2 className="text-2xl font-bold">PropertyHub Admin</h2>
        </div>

        <nav className="space-y-2 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon className="text-xl" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default Sidebar
