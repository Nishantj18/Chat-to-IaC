import React, { useState } from 'react'

export default function Chat() {
  const [input, setInput] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResponse('')
    try {
      const token = localStorage.getItem('token')
      const res = await fetch('http://localhost:4000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ userText: input })
      })
      const data = await res.json()
      setResponse(data.text || data.error || 'No response')
    } catch (err) {
      console.error(err)
      setResponse('❌ Error: ' + err.message)
    }
    setLoading(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl text-teal-600 font-bold">Chat → IaC Code</h2>
        <button onClick={handleLogout} className="px-3 py-1 bg-red-600 text-white border rounded">Logout</button>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 mb-3" rows="4" value={input} onChange={e => setInput(e.target.value)} placeholder="Describe your infrastructure requirement . . . ." />
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">{loading ? 'Generating...' : 'Generate IaC'}</button>
        <pre className="mt-4 bg-gray-900 text-green-400 p-4 rounded-lg font-mono whitespace-pre-wrap max-h-96 overflow-y-auto"></pre>

      </form>
      {response && <pre className="mt-4 p-3 bg-gray-900 text-green-400 rounded font-mono whitespace-pre-wrap">{response}</pre>}
    </div>

  )
}
