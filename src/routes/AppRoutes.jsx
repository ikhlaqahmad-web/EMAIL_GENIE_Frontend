// src/routes/AppRoutes.jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import Login from '../pages/auth/Login'
import Signup from '../pages/auth/Signup'
import Dashboard from '../pages/dashboard/Dashboard'
import ProtectedRoute from '../components/common/ProtectedRoute'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Dashboard Route - All components are now overlays within Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Additional Routes (Optional - if you want to keep them as standalone pages too) */}
      <Route
        path="/upgrade"
        element={
          <ProtectedRoute>
            <div className="min-h-screen bg-white p-8">
              <h1 className="text-3xl font-bold text-gray-900">Upgrade to Pro</h1>
              <p className="mt-4 text-gray-600">This page would show upgrade plans.</p>
            </div>
          </ProtectedRoute>
        }
      />

      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <div className="min-h-screen bg-white p-8">
              <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
              <p className="mt-4 text-gray-600">This page would show task management.</p>
            </div>
          </ProtectedRoute>
        }
      />

      <Route
        path="/connections"
        element={
          <ProtectedRoute>
            <div className="min-h-screen bg-white p-8">
              <h1 className="text-3xl font-bold text-gray-900">Connections</h1>
              <p className="mt-4 text-gray-600">This page would show email connections.</p>
            </div>
          </ProtectedRoute>
        }
      />

      {/* Fallback - Redirect to dashboard if authenticated, otherwise to landing */}
      <Route path="*" element={
        <ProtectedRoute>
          <Navigate to="/dashboard" replace />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default AppRoutes