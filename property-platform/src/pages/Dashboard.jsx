import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import DashboardHome from './Dashboard/DashboardHome'
import PropertiesManagement from './Dashboard/PropertiesManagement'
import UsersManagement from './Dashboard/UsersManagement'
import SalesManagement from './Dashboard/SalesManagement'
import InsuranceManagement from './Dashboard/InsuranceManagement'

const Dashboard = () => {
  return (
    <Routes>
      <Route index element={<DashboardHome />} />
      <Route path="properties" element={<PropertiesManagement />} />
      <Route path="users" element={<UsersManagement />} />
      <Route path="sales" element={<SalesManagement />} />
      <Route path="insurance" element={<InsuranceManagement />} />
    </Routes>
  )
}

export default Dashboard
