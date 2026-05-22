import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Public Pages
import Home from './pages/Home'

// Auth Pages
import Login from './pages/Login'
import Register from './pages/Register'

// Profile Pages
import Profile from './pages/Profile'
import ProfileEditor from './pages/ProfileEditor'

// Admin Layout + Pages
import AdminLayout from './components/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import ProductManagement from './pages/admin/ProductManagement'
import UserRoles from './pages/admin/UserRoles'
import SalesAnalytics from './pages/admin/SalesAnalytics'
import SiteConfig from './pages/admin/SiteConfig'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<ProfileEditor />} />

        {/* Admin (nested) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="roles" element={<UserRoles />} />
          <Route path="sales" element={<SalesAnalytics />} />
          <Route path="config" element={<SiteConfig />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}