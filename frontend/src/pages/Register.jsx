import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      const data = await res.json()
      if (res.ok && data.token) {
        localStorage.setItem('token', data.token)
        navigate('/chat')
      } else {
        setMsg(data.error || data.message || 'Registration failed')
      }
    } catch (err) {
      setMsg('Error: ' + err.message)
    }
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Register</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">Register</button>
      </form>
      {msg && <div className="mt-3 text-red-500">{msg}</div>}
    </div>
  )
}
