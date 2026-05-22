import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [nickname, setNickname] = useState('')
  const [city, setCity] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: submit registration
  }

  return (
    <main className="flex-grow flex items-center justify-center p-4 py-12">
      <div className="bg-obsidian-surface w-full max-w-md rounded-2xl p-8 border border-obsidian-border glow-border">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-text-main mb-2">Buat Akun Web</h1>
          <p className="text-text-muted text-sm">Bergabung dengan portal Edelweiss Craft</p>
        </div>

        <div className="bg-danger-bg border border-danger-red/30 rounded-lg p-4 mb-6 flex gap-3 items-start">
          <i className="fa-solid fa-circle-exclamation text-danger-red mt-1 shrink-0" />
          <div>
            <h3 className="text-danger-red font-bold text-sm mb-1">WAJIB BACA!</h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Username <span className="text-danger-red font-semibold">HARUS</span> sama dengan Nickname Minecraft lo. Sinkronisasi rank akan gagal jika nama tidak sesuai.
            </p>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2" htmlFor="nickname">NICKNAME MINECRAFT (ID)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fa-regular fa-user text-text-muted" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-3 bg-obsidian-bg border border-obsidian-border rounded-lg text-sm text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-cyber-cyan focus:border-cyber-cyan transition-colors"
                id="nickname"
                name="nickname"
                placeholder="Ketik persis seperti di game"
                required
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2" htmlFor="city">ASAL KOTA <span className="text-[10px] lowercase text-text-muted font-normal ml-1">(Boleh ketik manual)</span></label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fa-solid fa-location-dot text-text-muted" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-3 bg-obsidian-bg border border-obsidian-border rounded-lg text-sm text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-cyber-cyan focus:border-cyber-cyan transition-colors"
                id="city"
                name="city"
                placeholder="Contoh: Depok, Cileungsi, dsb..."
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="flex items-center text-xs font-semibold text-text-muted uppercase tracking-wider mb-2" htmlFor="avatar_url">
              AVATAR SKIN
              <span className="ml-2 px-1.5 py-0.5 bg-obsidian-border text-[9px] rounded text-text-muted">OPSIONAL</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fa-regular fa-image text-text-muted" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-3 bg-obsidian-bg border border-obsidian-border rounded-lg text-sm text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-cyber-cyan focus:border-cyber-cyan transition-colors"
                id="avatar_url"
                name="avatar_url"
                placeholder="URL Gambar / Nick Premium (Kosongin = Steve)"
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2" htmlFor="password">PASSWORD WEB</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fa-solid fa-lock text-text-muted" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-3 bg-obsidian-bg border border-obsidian-border rounded-lg text-sm text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-cyber-cyan focus:border-cyber-cyan transition-colors"
                id="password"
                name="password"
                placeholder="Buat password baru"
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2" htmlFor="password_confirmation">KONFIRMASI PASSWORD</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fa-regular fa-circle-check text-text-muted" />
              </div>
              <input
                className="block w-full pl-10 pr-3 py-3 bg-obsidian-bg border border-obsidian-border rounded-lg text-sm text-text-main placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-cyber-cyan focus:border-cyber-cyan transition-colors"
                id="password_confirmation"
                name="password_confirmation"
                placeholder="Ulangi password di atas"
                required
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full bg-cyber-cyan hover:bg-cyber-cyan-hover text-obsidian-bg font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200" type="submit">
              Daftar Sekarang
              <i className="fa-solid fa-arrow-right" />
            </button>
          </div>

          <div className="text-center mt-6">
            <p className="text-xs text-text-muted">
              Sudah punya akun?{' '}
              <Link className="text-cyber-cyan hover:underline font-semibold transition-colors" to="/login">Masuk di sini</Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  )
}
