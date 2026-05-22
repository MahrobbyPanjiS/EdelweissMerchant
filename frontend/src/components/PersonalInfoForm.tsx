import React, { useState } from 'react'

export default function PersonalInfoForm() {
  const [nickname, setNickname] = useState('')
  const [city, setCity] = useState('')
  const [skinUrl, setSkinUrl] = useState('Steve')

  return (
    <section className="metallic-surface prestige-border rounded-xl p-lg flex flex-col gap-md">
      <div className="flex items-center gap-sm mb-base">
        <span className="material-symbols-outlined text-primary">person</span>
        <h3 className="font-body-bold text-on-surface">Personal Information</h3>
      </div>
      <div className="space-y-sm">
        <label className="font-label-caps text-on-surface-variant">Nickname</label>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary cyber-glow-focus transition-all duration-300"
          placeholder="e.g. Steve the Bold"
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />
      </div>
      <div className="space-y-sm">
        <label className="font-label-caps text-on-surface-variant">City of Origin (Asal Kota)</label>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary cyber-glow-focus transition-all duration-300"
          placeholder="Jakarta, Indonesia"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <div className="space-y-sm">
        <label className="font-label-caps text-on-surface-variant">Avatar Skin URL (Nick Premium)</label>
        <div className="relative">
          <input
            className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md pr-12 text-on-surface focus:outline-none focus:border-primary cyber-glow-focus transition-all duration-300"
            type="text"
            value={skinUrl}
            onChange={(e) => setSkinUrl(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
            link
          </span>
        </div>
      </div>
    </section>
  )
}
