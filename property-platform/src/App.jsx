import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { PropertyProvider } from './context/PropertyContext'

// Pages
import Home from './pages/Home'
import PropertyList from './pages/PropertyList'
import PropertyDetail from './pages/PropertyDetail'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'

// Layouts
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'

function App() {
  return (
    <Router>
      <AuthProvider>
        <PropertyProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<MainLayout><Home /></MainLayout>} />
            <Route path="/properties" element={<MainLayout><PropertyList /></MainLayout>} />
            <Route path="/property/:id" element={<MainLayout><PropertyDetail /></MainLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboard Routes */}
            <Route path="/dashboard/*" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          </Routes>
        </PropertyProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
