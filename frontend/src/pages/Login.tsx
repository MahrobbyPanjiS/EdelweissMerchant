import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: submit login
  }

  return (
    <main className="flex-grow flex items-center justify-center p-6 relative overflow-hidden">
      <div className="bg-obsidian-card w-full max-w-md rounded-2xl border border-obsidian-border shadow-glow p-8 relative z-10">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-cyan-accent opacity-50 blur-sm rounded-t-2xl" />
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Selamat Datang</h1>
          <p className="text-text-muted text-sm">Masuk ke portal web Edelweiss Craft</p>
        </div>

        <div className="bg-warning-bg border border-warning-border rounded-lg p-4 mb-6 flex items-start space-x-3">
          <svg className="h-5 w-5 text-warning-text flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          <div>
            <h3 className="text-warning-text font-bold text-sm mb-1">Perhatian Penting!</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Pastikan Username yang lo masukkan <span className="text-warning-text font-semibold">sama persis</span> dengan Nickname di dalam game Minecraft.</p>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2" htmlFor="username">Username Minecraft</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <input
                className="bg-obsidian-bg border border-obsidian-border text-white text-sm rounded-lg focus:ring-cyan-accent focus:border-cyan-accent block w-full pl-10 p-2.5 placeholder-gray-600 transition-colors"
                id="username"
                placeholder="Contoh: Mahrobby"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider" htmlFor="password">Password</label>
              <a className="text-xs text-cyan-accent hover:text-cyan-accent-hover transition-colors" href="#">Lupa Password?</a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <input
                className="bg-obsidian-bg border border-obsidian-border text-white text-sm rounded-lg focus:ring-cyan-accent focus:border-cyan-accent block w-full pl-10 p-2.5 placeholder-gray-600 transition-colors"
                id="password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button className="w-full text-black bg-cyan-accent hover:bg-cyan-accent-hover focus:ring-4 focus:outline-none focus:ring-cyan-accent/50 font-bold rounded-lg text-sm px-5 py-3 text-center flex justify-center items-center space-x-2 transition-all shadow-[0_0_15px_rgba(0,212,255,0.4)] hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] mt-2" type="submit">
            <span>Masuk Sekarang</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-text-muted">
          Belum punya akun web? <Link className="font-bold text-cyan-accent hover:text-cyan-accent-hover transition-colors" to="/register">Daftar di sini</Link>
        </div>
      </div>
    </main>
  )
}
