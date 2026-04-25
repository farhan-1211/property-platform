import { FaBars, FaUser, FaSignOut } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const DashboardHeader = ({ onMenuClick }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-white shadow">
      <div className="flex justify-between items-center px-6 py-4">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded hover:bg-gray-100"
        >
          <FaBars className="text-gray-600" />
        </button>

        <div className="flex items-center space-x-4 ml-auto">
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
              <p className="text-xs text-gray-600">{user?.role || 'Admin'}</p>
            </div>
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">
              <FaUser />
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 rounded hover:bg-gray-100 text-gray-600"
            title="Logout"
          >
            <FaSignOut className="text-xl" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader
