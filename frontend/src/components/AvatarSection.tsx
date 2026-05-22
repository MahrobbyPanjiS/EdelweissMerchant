import React from 'react'

interface AvatarSectionProps {
  username?: string
  joinDate?: string
  rank?: string
}

export default function AvatarSection({
  username = 'SteveExplorer_99',
  joinDate = 'March 2024',
  rank = 'MVP+ Rank'
}: AvatarSectionProps) {
  return (
    <section className="metallic-surface prestige-border rounded-xl p-lg flex flex-col md:flex-row items-center gap-lg cyber-glow">
      <div className="relative group">
        <div className="w-32 h-32 rounded-lg bg-surface-container overflow-hidden border-2 border-primary/30 group-hover:border-primary transition-colors">
          <img
            alt="Minecraft Avatar"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZJlxYOxmwL4IzFgUyEOvuvvpR0wOZt2PyhscoUkDfwGG2gvmh1grdf4q1d-sum3EAWkYec5huPMNGF5tKCWsMPzGUj8GVWH8uVmWR9DDFSRLXI9-3bj3pWe4hYpSvOGgnCbfc-aAId9_Ss93dm1t5yOUSqv0YILyV7J8pOZHi_OVQN6skyUdX3gvQEPbzC6GBcX5xnMkE71tjhjpjWma5pXF1Rbwz432zkkSKgQ7C5NzhYVpKqCHIiUwxDVvktLMOSFg9c72RLFYh"
          />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-primary text-on-primary p-xs rounded-full shadow-lg">
          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            verified
          </span>
        </div>
      </div>
      <div className="flex-1 text-center md:text-left">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">{username}</h2>
        <div className="flex flex-wrap justify-center md:justify-start gap-md text-on-surface-variant font-label-caps tracking-widest uppercase">
          <span className="flex items-center gap-xs">
            <span className="material-symbols-outlined text-[16px]">calendar_today</span>
            Joined {joinDate}
          </span>
          <span className="flex items-center gap-xs">
            <span className="material-symbols-outlined text-[16px]">military_tech</span>
            {rank}
          </span>
        </div>
      </div>
    </section>
  )
}
