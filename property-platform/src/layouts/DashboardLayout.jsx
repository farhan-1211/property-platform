import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Dashboard/Sidebar'
import DashboardHeader from '../components/Dashboard/DashboardHeader'

const DashboardLayout = ({ children }) => {
  const { user, isAuthenticated } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (!isAuthenticated) {
    return <div className="text-center p-8">Silakan login terlebih dahulu</div>
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
