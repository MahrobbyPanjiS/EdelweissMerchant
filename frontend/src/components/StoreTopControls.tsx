import React from 'react'

export default function StoreTopControls() {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-md bg-surface-container-lowest border border-outline-variant rounded-lg p-md relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50"></div>
      <div className="relative w-full sm:w-96">
        <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">search</span>
        <input className="w-full bg-surface-container-high border-outline-variant text-on-surface rounded-lg pl-xl pr-md py-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-base text-body-base transition-all" placeholder="Search digital assets..." type="text" />
      </div>
      <div className="flex items-center gap-sm w-full sm:w-auto">
        <span className="text-on-surface-variant font-label-caps text-label-caps whitespace-nowrap">SORT BY</span>
        <select className="w-full sm:w-auto bg-surface-container-high border-outline-variant text-on-surface rounded-lg px-md py-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-base text-body-base">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest Arrivals</option>
        </select>
      </div>
    </div>
  )
}
