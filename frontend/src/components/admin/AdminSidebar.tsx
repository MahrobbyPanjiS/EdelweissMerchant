import React, { useState } from 'react'

export default function AdminSidebar() {
  const [active, setActive] = useState('dashboard')

  const items = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'products', label: 'Product Management', icon: 'inventory_2' },
    { key: 'roles', label: 'User Roles', icon: 'group' },
    { key: 'sales', label: 'Sales Analytics', icon: 'analytics' },
    { key: 'config', label: 'Site Config', icon: 'settings' }
  ]

  return (
    <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 border-r border-outline-variant bg-surface-dim z-50 p-lg">
      <div className="mb-section-gap flex items-center gap-md">
        <div className="w-12 h-12 rounded-lg obsidian-border overflow-hidden" />
        <div>
          <h1 className="font-display-lg text-headline-lg-mobile text-primary tracking-tight">Edelweiss Craft</h1>
          <p className="font-body-base text-body-base text-on-surface-variant">Admin Terminal</p>
        </div>
      </div>

      <div className="flex-1 space-y-sm">
        {items.map((it) => (
          <button
            key={it.key}
            onClick={() => setActive(it.key)}
            className={`flex items-center gap-md w-full text-left px-md py-sm rounded-lg transition-colors ${
              active === it.key
                ? 'bg-secondary-container text-on-secondary-container shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50'
            }`}
          >
            <span className="material-symbols-outlined">{it.icon}</span>
            <span className="font-body-base">{it.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-lg">
        <button className="w-full bg-surface-container-highest text-on-surface font-body-bold py-sm px-md rounded-lg obsidian-border hover:text-primary transition-colors">
          <span className="material-symbols-outlined">open_in_new</span> View Store
        </button>
      </div>
    </nav>
  )
}
