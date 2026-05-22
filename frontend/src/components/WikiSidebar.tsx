import React from 'react'

export default function WikiSidebar() {
  const copyIP = () => navigator.clipboard.writeText('play.edelweisscraft.net')

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="sticky top-[100px] bg-surface-container-lowest p-md rounded-lg metallic-border shadow-lg">
        <h3 className="font-label-caps text-label-caps text-on-surface mb-md">CATEGORIES</h3>
        <nav className="flex flex-col gap-sm">
          <a className="flex items-center gap-sm px-3 py-2 rounded-md bg-primary-container/10 text-primary border border-primary/30 glow-active font-body-bold transition-all" href="#"> 
            <span className="material-symbols-outlined text-sm">rocket_launch</span>
            Wiki Utama
          </a>
          <a className="flex items-center gap-sm px-3 py-2 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50 transition-all font-body-base" href="#"> 
            <span className="material-symbols-outlined text-sm">gavel</span>
            Aturan Server
          </a>
          <a className="flex items-center gap-sm px-3 py-2 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50 transition-all font-body-base" href="#"> 
            <span className="material-symbols-outlined text-sm">download</span>
            Perintah Penting
          </a>
          <a className="flex items-center gap-sm px-3 py-2 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50 transition-all font-body-base" href="#"> 
            <span className="material-symbols-outlined text-sm">build</span>
            Tingkatan Rank
          </a>
        </nav>

        <div className="mt-6 pt-6 border-t border-outline-variant">
          <h3 className="font-label-caps text-label-caps text-on-surface mb-md flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">dns</span> TENTANG SERVER
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-on-surface-variant">Versi</span>
              <span className="text-primary font-code">1.20.x</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-on-surface-variant">Pemain</span>
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                <span className="text-white">74/100 Online</span>
              </div>
            </div>
            <button className="w-full flex items-center justify-between px-3 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-md text-primary text-xs font-bold transition-all group" onClick={copyIP}>
              <span>play.edelweisscraft.net</span>
              <span className="material-symbols-outlined text-sm">content_copy</span>
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-outline-variant">
          <h3 className="font-label-caps text-label-caps text-on-surface mb-md flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">groups</span> TAUTAN KOMUNITAS
          </h3>
          <div className="flex flex-col gap-2">
            <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50 transition-all text-sm font-body-base">
              <span className="material-symbols-outlined text-lg">discord</span>
              Discord
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50 transition-all text-sm font-body-base">
              <span className="material-symbols-outlined text-lg">brand_awareness</span>
              Tiktok
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-highest/50 transition-all text-sm font-body-base">
              <span className="material-symbols-outlined text-lg">photo_camera</span>
              Instagram
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}
