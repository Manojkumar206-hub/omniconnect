import React, { useState } from 'react'

export default function App() {
  const [message, setMessage] = useState('')
  const [priority, setPriority] = useState('Low')
  const [logs, setLogs] = useState([])

  const sendMessage = async (text) => {
    const status = { whatsapp: null, sms: null, email: null }
    
    status.whatsapp = Math.random() > 0.3
    if (status.whatsapp) return { status, channel: 'WhatsApp' }

    status.sms = Math.random() > 0.5
    if (status.sms) return { status, channel: 'SMS' }

    status.email = true
    return { status, channel: 'Email' }
  }

  const handleSend = async () => {
    if (!message.trim()) return
    const result = await sendMessage(message)
    setLogs([
      { id: Date.now(), timestamp: new Date().toLocaleTimeString(), priority, message, ...result },
      ...logs
    ])
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">SmartNotify</h1>
        
        <textarea
          className="w-full p-3 border border-slate-300 rounded-lg mb-3"
          rows="3"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
        />

        <div className="flex gap-2 mb-4">
          <select
            className="flex-1 p-2 border border-slate-300 rounded-lg"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low Priority</option>
            <option>High Priority</option>
          </select>
          <button
            className="px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            onClick={handleSend}
          >
            Send
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto space-y-2">
          {logs.length === 0 ? (
            <p className="text-slate-500">No logs yet</p>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                <div className="flex justify-between">
                  <span className="font-semibold">[{log.priority}] {log.channel}</span>
                  <span className="text-xs text-slate-400">{log.timestamp}</span>
                </div>
                <p className="text-sm mt-1">{log.message}</p>
                <div className="mt-2 flex gap-2 text-xs">
                  <span className={log.status.whatsapp ? 'text-green-600' : 'text-red-600'}>
                    WhatsApp: {log.status.whatsapp ? '✅' : '❌'}
                  </span>
                  <span className={log.status.sms ? 'text-green-600' : 'text-red-600'}>
                    SMS: {log.status.sms ? '✅' : '❌'}
                  </span>
                  <span className="text-green-600">Email: ✅</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}