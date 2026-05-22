import React, { useState } from 'react'
import OrderCard from './OrderCard'

type TabType = 'orders' | 'reviews'

export default function TabNavigation() {
  const [activeTab, setActiveTab] = useState<TabType>('orders')

  return (
    <div className="lg:col-span-3 flex flex-col gap-md">
      {/* Tab Navigation */}
      <div className="flex border-b border-outline-variant bg-surface-container-lowest/50 rounded-t-xl px-md pt-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`tab-btn font-body-bold px-md py-sm border-b-2 transition-colors ${
            activeTab === 'orders'
              ? 'text-on-surface border-primary'
              : 'text-on-surface-variant border-transparent hover:text-on-surface'
          }`}
        >
          Riwayat Pesanan
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`tab-btn font-body-bold px-md py-sm border-b-2 transition-colors ${
            activeTab === 'reviews'
              ? 'text-on-surface border-primary'
              : 'text-on-surface-variant border-transparent hover:text-on-surface'
          }`}
        >
          Ulasan Saya
        </button>
      </div>

      {/* Orders Tab Content */}
      {activeTab === 'orders' && (
        <div className="flex flex-col gap-md">
          <OrderCard
            orderNumber="#ORD-992A"
            storeName="Edelweiss Official"
            productName="Obsidian Rank Upgrade"
            description="Lifetime Access • Global Server"
            quantity="1"
            price="Rp 250.000"
            status="Selesai"
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBhLFEm-lj0H02PlM1qiXF5qI1e7mkEmipOeroWzyIKbpmczkV34vGM1a-bYQ98Y3OGrR8hXp89VbqJRz49uMcUtdUVj8jp5yta-UAtpnNlNlQ7MZyqry5GJ2NjKEqmx7JgDKSIk4EPSt0apGOVbRCX4g2IPJB_4A2RUqWBiMxjPYhSV5DNyomUqhWwtY9AAxY23CKgG4PHF4qM3JTCOFdECr4ZXQDMdzqoi_O74-alS4sJgbgEYUhfPTggfHsA9h2HzVfdIx1J19la"
            isCompleted
          />
          <OrderCard
            orderNumber="#ORD-881C"
            storeName="Edelweiss Official"
            productName="Aether Cosmetic Bundle"
            description="Seasonal Pack"
            quantity="1"
            price="Rp 150.000"
            status="Dibatalkan"
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuA7yTAHIG2zXnGgWOJGrj5IxhTwqJZBFFgxvNA-_-K2snGwDp9a5AS8uDHzFDx3C_Z6q2ecMXMkRgycP2kDQzIceGSkAx9BP0p11ZOoc9QG3SigQ8pFbMNi5DzxSGfZkgzkkrkzzUG_MECCy_-adwMzf-d-ACIGGkCpxGYmuvBoKscteTBUZOzgS2-g_sLdjNvSklGlzMZ97yqo9kvdhybos9enLWOm9p8vFWoYXl_29pVrjlqBa7WDl_nIBbBzFomTD5mfnM6fk8tT"
          />
        </div>
      )}

      {/* Reviews Tab Content */}
      {activeTab === 'reviews' && (
        <div className="glass-panel p-md rounded-xl metallic-border bg-[#0d0d0f] text-center py-xl">
          <span className="material-symbols-outlined text-4xl text-outline mb-sm block">
            speaker_notes_off
          </span>
          <p className="text-on-surface-variant">Belum ada ulasan yang diberikan.</p>
        </div>
      )}
    </div>
  )
}
