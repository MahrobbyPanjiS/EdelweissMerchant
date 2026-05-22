import React, { useState } from 'react'

type RankProps = {
  title: string
  color?: string
  badge?: string
  features: string[]
  commands: { cmd: string; desc: string }[]
}

export default function RankItem({ title, color = 'emerald', badge, features, commands }: RankProps) {
  const [open, setOpen] = useState(false)

  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    emerald: { bg: 'emerald-400/10', text: 'emerald-400', border: 'emerald-400/20' },
    yellow: { bg: 'yellow-400/10', text: 'yellow-400', border: 'yellow-400/20' },
    red: { bg: 'red-500/10', text: 'red-500', border: 'red-500/20' },
    orange: { bg: 'orange-400/10', text: 'orange-400', border: 'orange-400/20' },
    purple: { bg: 'purple-400/10', text: 'purple-400', border: 'purple-400/20' }
  }

  const c = colorMap[color] || colorMap.emerald

  return (
    <div className="group bg-surface-container/30 backdrop-blur-sm rounded-xl border border-outline-variant hover:scale-[1.01] overflow-hidden transition-all duration-300">
      <div className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 flex items-center justify-center rounded-lg bg-${c.bg} text-${c.text} border border-${c.border} group-hover:shadow-[0_0_15px_rgba(52,211,153,0.3)]`}>
              <span className="material-symbols-outlined">military_tech</span>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className={`text-xl font-bold tracking-tight text-${c.text}`}>{title}</h3>
                {badge && <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10">{badge}</span>}
              </div>
              <p className="text-on-surface-variant text-sm mt-1">Deskripsi singkat untuk {title}.</p>
            </div>
          </div>
          <button className={`w-full md:w-auto px-5 py-2.5 bg-surface-container-highest/50 hover:bg-${c.text}/10 text-white hover:text-${c.text} rounded-lg border border-outline-variant transition-all text-sm font-bold flex items-center justify-center gap-2`} onClick={() => setOpen((s) => !s)}>
            Detail Fitur <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
        </div>
      </div>

      <div className={`expand-content bg-surface-container-highest/20 border-t border-outline-variant/30 ${open ? 'expanded' : ''}`}>
        <div className="expand-inner">
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className={`text-sm font-bold text-${c.text}/80 flex items-center gap-2 uppercase tracking-widest`}>
                <span className="material-symbols-outlined text-sm">inventory_2</span> Fasilitas
              </h4>
              <ul className="space-y-3 text-sm text-on-surface-variant">
                {features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2"><span className={`w-1 h-1 bg-${c.text} rounded-full`}></span>{f}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className={`text-sm font-bold text-${c.text}/80 flex items-center gap-2 uppercase tracking-widest`}>
                <span className="material-symbols-outlined text-sm">terminal</span> Commands
              </h4>
              <div className="grid gap-2">
                {commands.map((cmd, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-black/20 p-2 rounded border border-white/5">
                    <code className="text-primary font-mono text-xs">{cmd.cmd}</code>
                    <span className="text-[10px] text-on-surface-variant">{cmd.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
