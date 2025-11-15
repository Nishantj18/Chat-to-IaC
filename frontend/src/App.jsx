import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Chat from './pages/Chat'

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center">
      <nav className="bg-white shadow-lg w-full p-4 mb-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="font-bold text-xl text-blue-700">Chat to AWS IaC Generator</h1>
          <div className="flex gap-4">
            <Link to="/register" className="hover:text-blue-500">Register</Link>
            <Link to="/login" className="hover:text-red-500">Login</Link>
            <Link to="/chat" className="hover:text-green-500">Chat</Link>
          </div>
        </div>
      </nav>

      <div className="w-full max-w-4xl p-6">
        <Routes>
          <Route path="/" element={<div className="font-bold text-xl text-center text-teal-700 underline">Welcome to Chat-to-AWS-IaC. Use /register or /login to get started.</div>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/chat" element={<PrivateRoute><Chat /></PrivateRoute>} />
        </Routes>
      </div>
    </div>
  )
}
