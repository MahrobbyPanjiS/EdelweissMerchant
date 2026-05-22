import React from 'react'

interface ProfileHeaderProps {
  username: string
  rank: string
  joinDate: string
  balance: string
  location: string
  platform: string
  onEditClick?: () => void
}

export default function ProfileHeader({
  username,
  rank,
  joinDate,
  balance,
  location,
  platform,
  onEditClick
}: ProfileHeaderProps) {
  return (
    <div className="glass-panel rounded-xl metallic-border overflow-hidden bg-[#0d0d0f] relative">
      <div className="h-48 bg-surface-container-highest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
        <img
          alt="Cover Image"
          className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq8fewNGVrfhCw_89suRAe7jRQh8D7JnPaVLWwE2jW5Xo3UIrrP5oIG-YQli9eiTzYH-ll6ep76jVi0qLPaZJyl8ALGlU3n7TqbAmpk4wyvwFZqvoRB-Do39MSDH__y7QBT2RVaqojlDpYQBCin6v37dfjEqJmBBf0VxTYnNvrIL3_zGa9OpYNMi6RAbo35hLZP7Xt4IRdjpzIoeqh7Km3IMLkRyX09bxpU9Nw43sE_C4DIIQUiHj5bcdvLHUhQQPZGJlZDaxAQrfb"
        />
      </div>
      <div className="p-lg flex flex-col md:flex-row gap-lg items-start relative z-10 -mt-16">
        <div className="relative w-32 h-40 bg-surface-container-lowest rounded-md metallic-border flex items-center justify-center shrink-0 shadow-2xl">
          <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] rounded-md pointer-events-none"></div>
          <span className="material-symbols-outlined text-display-lg text-outline-variant">person_4</span>
          <div className="absolute -bottom-3 bg-surface-container-highest px-sm py-xs rounded text-xs font-code text-primary metallic-border">
            SKIN_01
          </div>
        </div>
        <div className="flex-grow pt-16 md:pt-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">{username}</h2>
              <p className="font-body-base text-on-surface-variant flex items-center gap-xs mt-2">
                <span className="material-symbols-outlined text-sm text-tertiary">verified</span>
                Premium Member
              </p>
            </div>
            <button
              onClick={onEditClick}
              className="bg-surface-container-low text-on-surface px-md py-sm rounded-md metallic-border hover:border-primary hover:text-primary transition-colors font-body-bold text-sm h-[40px]"
            >
              Edit Profile
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-lg mt-lg pt-lg border-t border-outline-variant">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
              <div className="flex flex-col">
                <span className="font-label-caps text-[10px] text-outline">SALDO</span>
                <span className="font-body-bold text-sm text-on-surface">{balance}</span>
              </div>
            </div>
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">calendar_today</span>
              <div className="flex flex-col">
                <span className="font-label-caps text-[10px] text-outline">BERGABUNG</span>
                <span className="font-body-bold text-sm text-on-surface">{joinDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <div className="flex flex-col">
                <span className="font-label-caps text-[10px] text-outline">ASAL KOTA</span>
                <span className="font-body-bold text-sm text-on-surface">{location}</span>
              </div>
            </div>
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">computer</span>
              <div className="flex flex-col">
                <span className="font-label-caps text-[10px] text-outline">PLATFORM</span>
                <span className="font-body-bold text-sm text-on-surface">{platform}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
