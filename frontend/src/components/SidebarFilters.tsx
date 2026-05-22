import React, { useState } from 'react'
import CategoryFilter from './CategoryFilter'

export default function SidebarFilters() {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (cat: string) => {
    setSelected((s) => (s.includes(cat) ? s.filter((x) => x !== cat) : [...s, cat]))
  }

  return (
    <aside className="w-full md:w-64 flex-shrink-0 flex flex-col gap-lg">
      <CategoryFilter selected={selected} onToggle={toggle} />

      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
        <h3 className="font-body-bold text-body-bold text-on-surface mb-sm">Price Range</h3>
        <div className="flex items-center gap-sm">
          <input className="w-full bg-surface-container-high border-outline-variant text-on-surface rounded-lg px-sm py-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none font-code text-code" placeholder="Min" type="number" />
          <span className="text-on-surface-variant">-</span>
          <input className="w-full bg-surface-container-high border-outline-variant text-on-surface rounded-lg px-sm py-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none font-code text-code" placeholder="Max" type="number" />
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
        <h3 className="font-body-bold text-body-bold text-on-surface mb-sm">Minecraft Version</h3>
        <select className="w-full bg-surface-container-high border-outline-variant text-on-surface rounded-lg px-md py-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-base text-body-base">
          <option>All Versions</option>
          <option>1.20.x</option>
          <option>1.19.x</option>
          <option>1.18.x</option>
        </select>
      </div>
    </aside>
  )
}
