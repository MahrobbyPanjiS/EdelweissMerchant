import React from 'react'

export default function OrderStatusGrid() {
  return (
    <div className="glass-panel p-md rounded-xl metallic-border bg-[#0d0d0f]">
      <h3 className="font-body-bold text-lg text-on-surface mb-md">Pesanan Saya</h3>
      <div className="grid grid-cols-4 gap-sm text-center">
        <button className="flex flex-col items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
          <div className="relative">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
              account_balance_wallet
            </span>
            <span className="absolute -top-1 -right-1 bg-error text-on-error text-[10px] font-bold px-1 rounded-full">
              2
            </span>
          </div>
          <span className="text-xs font-body-base">Belum Bayar</span>
        </button>
        <button className="flex flex-col items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
            inventory_2
          </span>
          <span className="text-xs font-body-base">Dikemas</span>
        </button>
        <button className="flex flex-col items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
            local_shipping
          </span>
          <span className="text-xs font-body-base">Dikirim</span>
        </button>
        <button className="flex flex-col items-center gap-xs text-on-surface-variant hover:text-primary transition-colors group">
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
            rate_review
          </span>
          <span className="text-xs font-body-base">Beri Penilaian</span>
        </button>
      </div>
    </div>
  )
}
