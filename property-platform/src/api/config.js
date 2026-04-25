// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

export const apiConfig = {
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  }
}

export const endpoints = {
  // Auth
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh'
  },
  // Properties
  properties: {
    list: '/properties',
    detail: (id) => `/properties/${id}`,
    create: '/properties',
    update: (id) => `/properties/${id}`,
    delete: (id) => `/properties/${id}`
  },
  // Users
  users: {
    list: '/users',
    detail: (id) => `/users/${id}`,
    create: '/users',
    update: (id) => `/users/${id}`,
    delete: (id) => `/users/${id}`
  },
  // Sales
  sales: {
    list: '/sales',
    detail: (id) => `/sales/${id}`,
    create: '/sales'
  },
  // Insurance
  insurance: {
    list: '/insurance',
    detail: (id) => `/insurance/${id}`,
    create: '/insurance'
  }
}
