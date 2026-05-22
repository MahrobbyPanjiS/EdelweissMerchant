import React from 'react'

export default function HeroSearchSection() {
  return (
    <section className="relative w-full rounded-xl overflow-hidden metal-border min-h-[300px] flex flex-col items-center justify-center p-xl" style={{ background: 'radial-gradient(circle at center, rgba(34,211,238,0.15) 0%, #0e0e12 70%)' }}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
      <h1 className="font-display-lg text-display-lg text-center text-primary drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] mb-xl z-10">How can we help?</h1>
      <div className="w-full max-w-2xl relative z-10 group">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex items-center bg-[#0f0f13] metal-border rounded-lg p-md focus-within:border-primary-container focus-within:ring-1 focus-within:ring-primary-container transition-all">
          <span className="material-symbols-outlined text-outline ml-sm mr-md">search</span>
          <input className="flex-grow bg-transparent border-none text-on-surface font-body-base placeholder:text-outline-variant focus:ring-0 focus:outline-none h-full py-sm" placeholder="Search for guides, error codes, or account issues..." type="text" />
          <button className="bg-primary-container text-[#000000] font-label-caps text-label-caps px-lg py-sm rounded ml-md glow-cyan btn-scale hover:bg-primary-fixed transition-colors">
            SEARCH
          </button>
        </div>
      </div>
    </section>
  )
}
