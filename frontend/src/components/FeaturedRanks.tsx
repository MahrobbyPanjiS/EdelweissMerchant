import React from 'react'

export default function FeaturedRanks() {
  return (
    <section className="w-full max-w-[1280px] mx-auto px-gutter">
      <div className="flex flex-col gap-sm mb-xl">
        <h2 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg text-on-surface flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>workspace_premium</span>
          Featured Ranks
        </h2>
        <p className="font-body-base text-body-base text-on-surface-variant">Elevate your gameplay with exclusive server perks.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="bg-[#0d0d0f] steel-edge rounded-xl p-lg flex flex-col gap-md holo-card transition-all duration-300">
          <div className="flex justify-between items-start">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">VIP</h3>
            <span className="font-label-caps text-label-caps text-secondary px-sm py-xs bg-secondary/10 rounded">Popular</span>
          </div>
          <div className="font-display-lg text-display-lg text-on-surface mt-sm mb-md">Rp 9.900<span className="font-body-base text-body-base text-on-surface-variant">/mo</span></div>
          <ul className="flex flex-col gap-sm font-body-base text-body-base text-on-surface-variant flex-grow">
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-primary text-sm">check</span> Access to VIP lounge</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-primary text-sm">check</span> Custom chat colors</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-primary text-sm">check</span> Priority queue</li>
          </ul>
          <button className="btn-secondary w-full mt-lg">Select VIP</button>
        </div>

        <div className="bg-[#0d0d0f] prestige-edge rounded-xl p-lg flex flex-col gap-md holo-card transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tertiary-fixed-dim to-tertiary"></div>
          <div className="flex justify-between items-start">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-tertiary">MVP</h3>
            <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
          </div>
          <div className="font-display-lg text-display-lg text-on-surface mt-sm mb-md">Rp 19.900<span className="font-body-base text-body-base text-on-surface-variant">/mo</span></div>
          <ul className="flex flex-col gap-sm font-body-base text-body-base text-on-surface-variant flex-grow">
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-tertiary text-sm">check</span> All VIP Perks</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-tertiary text-sm">check</span> Fly in hubs</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-tertiary text-sm">check</span> Exclusive pets</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-tertiary text-sm">check</span> /nick command</li>
          </ul>
          <button className="btn-primary w-full mt-lg bg-tertiary-fixed-dim text-on-tertiary-container hover:shadow-[0_0_15px_rgba(233,195,73,0.5)]">Select MVP</button>
        </div>

        <div className="bg-[#0d0d0f] steel-edge rounded-xl p-lg flex flex-col gap-md holo-card transition-all duration-300 border-primary/50">
          <div className="flex justify-between items-start">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-primary">Elite</h3>
          </div>
          <div className="font-display-lg text-display-lg text-on-surface mt-sm mb-md">Rp 49.900<span className="font-body-base text-body-base text-on-surface-variant">/life</span></div>
          <ul className="flex flex-col gap-sm font-body-base text-body-base text-on-surface-variant flex-grow">
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-primary text-sm">check</span> All MVP Perks</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-primary text-sm">check</span> Lifetime status</li>
            <li className="flex items-center gap-sm"><span className="material-symbols-outlined text-primary text-sm">check</span> Custom join message</li>
          </ul>
          <button className="btn-outline w-full mt-lg">Select Elite</button>
        </div>
      </div>
    </section>
  )
}
