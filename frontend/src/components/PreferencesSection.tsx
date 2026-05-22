import React, { useState } from 'react'

interface PreferenceItem {
  id: string
  icon: string
  iconColor: string
  title: string
  description: string
  checked: boolean
}

export default function PreferencesSection() {
  const [preferences, setPreferences] = useState<PreferenceItem[]>([
    {
      id: 'discord',
      icon: 'hub',
      iconColor: '#5865F2',
      title: 'Discord Notifications',
      description: 'Alerts for store purchases',
      checked: true
    },
    {
      id: 'email',
      icon: 'mail',
      iconColor: '#ffd968',
      title: 'Email Updates',
      description: 'Monthly news & server events',
      checked: false
    }
  ])

  const handleToggle = (id: string) => {
    setPreferences((prev) =>
      prev.map((pref) => (pref.id === id ? { ...pref, checked: !pref.checked } : pref))
    )
  }

  return (
    <section className="metallic-surface prestige-border rounded-xl p-lg">
      <div className="flex items-center gap-sm mb-md">
        <span className="material-symbols-outlined text-primary">settings</span>
        <h3 className="font-body-bold text-on-surface">Preferences</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {preferences.map((pref) => (
          <label
            key={pref.id}
            className={`flex items-center justify-between p-md bg-surface-container-low rounded-lg cursor-pointer group hover:bg-surface-container transition-colors ${
              pref.checked ? 'border border-primary/20 cyber-glow' : ''
            }`}
          >
            <div className="flex items-center gap-md">
              <span className="material-symbols-outlined" style={{ color: pref.iconColor }}>
                {pref.icon}
              </span>
              <div className="flex flex-col">
                <span className="font-body-bold text-on-surface">{pref.title}</span>
                <span className="text-[12px] text-on-surface-variant">{pref.description}</span>
              </div>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <input
                checked={pref.checked}
                className="sr-only peer"
                type="checkbox"
                onChange={() => handleToggle(pref.id)}
              />
              <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </div>
          </label>
        ))}
      </div>
    </section>
  )
}
