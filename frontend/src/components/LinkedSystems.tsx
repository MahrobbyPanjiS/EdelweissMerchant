import React from 'react'

export default function LinkedSystems() {
  return (
    <div className="glass-panel p-md rounded-xl metallic-border bg-[#0d0d0f] flex flex-col gap-md">
      <h3 className="font-body-bold text-lg text-on-surface">Linked Systems</h3>
      <div className="flex items-center justify-between bg-surface-container-low p-sm rounded border border-outline-variant">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary">videogame_asset</span>
          <span className="font-body-base text-on-surface">Minecraft</span>
        </div>
        <span className="font-code text-xs text-tertiary bg-tertiary/10 px-2 py-1 rounded">
          CONNECTED
        </span>
      </div>
      <div className="flex items-center justify-between bg-surface-container-low p-sm rounded border border-outline-variant opacity-60">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-outline">forum</span>
          <span className="font-body-base text-on-surface-variant">Discord</span>
        </div>
        <button className="font-label-caps text-label-caps text-primary hover:underline">
          LINK
        </button>
      </div>
    </div>
  )
}
