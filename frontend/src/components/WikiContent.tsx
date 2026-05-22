import React from 'react'
import RankItem from './RankItem'

export default function WikiContent() {
  const ranks = [
    {
      title: 'Explorer',
      color: 'emerald',
      badge: 'Seasonal',
      features: ['Total claim block bertambah +10,000 blocks', 'Total slot Auction House bertambah 5 slot'],
      commands: [
        { cmd: '/hat', desc: 'Blok Jadi Topi' },
        { cmd: '/wb', desc: 'Virtual Workbench' },
        { cmd: '/sethome', desc: 'Max 5 Homes' }
      ]
    },
    {
      title: 'Mercenary',
      color: 'yellow',
      badge: 'Seasonal',
      features: ['Mewarisi fasilitas sebelumnya', 'Total claim block +15,000', 'Auction slot +10'],
      commands: [
        { cmd: '/feed', desc: 'Cooldown: 10m' },
        { cmd: '/enderchest', desc: 'Akses Dimanapun' },
        { cmd: '/sethome', desc: 'Max 10 Homes' }
      ]
    },
    {
      title: 'Conqueror',
      color: 'red',
      badge: 'Permanent',
      features: ['Total claim block +25,000', 'Diskon shop 5%'],
      commands: [
        { cmd: '/heal', desc: 'Full HP (20m CD)' },
        { cmd: '/fly', desc: 'Area Claim' },
        { cmd: '/sethome', desc: 'Max 15 Homes' }
      ]
    },
    {
      title: 'Edelweiss',
      color: 'orange',
      badge: 'Permanent',
      features: ['Claim block +50,000 & Diskon 10%', 'Keep inventory di area PvP'],
      commands: [
        { cmd: '/fix', desc: 'Repair Item (1h CD)' },
        { cmd: '/nick', desc: 'Nama Panggilan Warna' },
        { cmd: '/sethome', desc: 'Max 25 Homes' }
      ]
    },
    {
      title: 'Celestial',
      color: 'purple',
      badge: 'Permanent',
      features: ['+100k Claim blocks & 20% Diskon', 'Celestial Lounge & Priority Queue'],
      commands: [
        { cmd: '/fix all', desc: 'Repair All (1h CD)' },
        { cmd: '/god', desc: 'Kebal Damage (PVE)' },
        { cmd: '/sethome', desc: 'Max 50 Homes' }
      ]
    }
  ]

  return (
    <main className="flex-grow min-w-0 bg-surface-container-low p-lg rounded-xl metallic-border shadow-2xl relative overflow-hidden fade-in">
      <div className="absolute top-0 right-0 w-32 h-1 bg-gradient-to-l from-primary to-transparent"></div>
      <div className="mb-12 border-b border-outline-variant pb-6">
        <h1 className="text-3xl font-bold text-primary mb-4">Wiki - Edelweiss Craft</h1>
        <p className="text-on-surface-variant text-lg">Panduan lengkap bermain, aturan, dan informasi server.</p>
      </div>

      <section className="mb-16" id="rules">
        <div className="flex items-center gap-3 mb-6">
          <span className="material-symbols-outlined text-primary text-3xl">gavel</span>
          <h2 className="text-2xl font-bold text-white">Aturan Dasar (Rules)</h2>
        </div>
        <div className="bg-surface-container rounded-lg border border-outline-variant p-6 shadow-md">
          <ul className="space-y-4 text-on-surface-variant">
            <li className="flex items-start gap-3"><span className="material-symbols-outlined text-error text-xl shrink-0 mt-0.5">block</span><span>Dilarang menggunakan cheat, hack client, atau modifikasi ilegal yang memberikan keuntungan tidak adil.</span></li>
            <li className="flex items-start gap-3"><span className="material-symbols-outlined text-error text-xl shrink-0 mt-0.5">block</span><span>Griefing dan mencuri di area claim pemain lain sangat dilarang.</span></li>
            <li className="flex items-start gap-3"><span className="material-symbols-outlined text-tertiary text-xl shrink-0 mt-0.5">warning</span><span>Hormati pemain lain di chat. Dilarang spam, berkata kasar/SARA, atau mengiklankan server lain.</span></li>
            <li className="flex items-start gap-3"><span className="material-symbols-outlined text-tertiary text-xl shrink-0 mt-0.5">warning</span><span>Penggunaan bug exploit akan ditindak tegas. Segera laporkan ke staff jika menemukan bug.</span></li>
            <li className="flex items-start gap-3"><span className="material-symbols-outlined text-primary text-xl shrink-0 mt-0.5">info</span><span>Patuhi instruksi Admin dan Moderator. Keputusan staff adalah mutlak.</span></li>
          </ul>
        </div>
      </section>

      <section className="mb-16" id="commands">
        <div className="flex items-center gap-3 mb-6">
          <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
          <h2 className="text-2xl font-bold text-white">Perintah Penting (Commands)</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { cmd: '/spawn', desc: 'Kembali ke lobi utama server (Neo-Hub).' },
            { cmd: '/rtp', desc: 'Teleportasi secara acak ke lokasi survival (Random Teleport).' },
            { cmd: '/sethome [nama]', desc: 'Menyimpan lokasi saat ini untuk diteleportasi nanti menggunakan /home.' },
            { cmd: '/ah', desc: 'Membuka Auction House untuk jual beli barang antar pemain.' }
          ].map((c) => (
            <div key={c.cmd} className="bg-surface-container rounded-lg border border-outline-variant p-5 hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-2 mb-2"><code className="text-primary font-mono bg-primary/10 px-2 py-1 rounded">{c.cmd}</code></div>
              <p className="text-sm text-on-surface-variant">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="ranks">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_20px_rgba(34,211,238,0.4)] animate-pulse ring-1 ring-primary/40">
            <span className="material-symbols-outlined text-primary text-4xl drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">military_tech</span>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-on-surface-variant">Tingkatan Rank &amp; Detail Fasilitas</h2>
            <p className="text-on-surface-variant text-sm">Berbagai tingkatan previlese untuk mendukung petualanganmu.</p>
          </div>
        </div>

        <div className="space-y-6">
          {ranks.map((r) => (
            <RankItem key={r.title} title={r.title} color={r.color as any} badge={r.badge} features={r.features} commands={r.commands} />
          ))}
        </div>
      </section>
    </main>
  )
}
