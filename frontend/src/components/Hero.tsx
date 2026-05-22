import React from 'react'

export default function Hero() {
  const copyIP = () => navigator.clipboard.writeText('play.edelweisscraft.net')

  return (
    <section className="relative w-full max-w-[1280px] mx-auto px-gutter mt-section-gap flex flex-col md:flex-row items-center gap-xl">
      <div className="flex-1 flex flex-col gap-lg z-10">
        <h1 className="font-display-lg text-display-lg md:font-display-lg md:text-display-lg text-on-surface">Enter the <span className="text-primary aether-text-glow">Void</span></h1>
        <p className="font-body-base text-body-base text-on-surface-variant max-w-lg">Experience Minecraft survival elevated. Join Edelweiss Craft for an immersive, high-performance journey through custom biomes, intricate economies, and challenging dungeons.</p>
        <div className="flex gap-md mt-md">
          <button className="btn-primary">Join the Adventure</button>
          <button className="btn-outline">Browse Store</button>
        </div>
        <div className="mt-lg bg-[#0f0f13] steel-edge rounded-lg p-md inline-block max-w-max">
          <span className="font-label-caps text-label-caps text-on-surface-variant block mb-sm">Server IP</span>
          <div className="flex items-center gap-md">
            <code className="font-code text-code text-[#22c55e]">play.edelweisscraft.net</code>
            <button className="text-primary hover:text-primary-container" onClick={copyIP} aria-label="copy-ip">
              <span className="material-symbols-outlined text-sm">content_copy</span>
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 flex justify-center items-center relative">
        <div className="absolute w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
        <img alt="" className="w-80 h-80 object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.4)] animate-[pulse_4s_ease-in-out_infinite]" src="https://lh3.googleusercontent.com/aida/ADBb0uhhFxuoE_sImXnDV11gHOEPi7bu8weVfsQjLItEepm_uuI0oFF3RAAg7umLbU37XouwL_nVViorJuZAnxDFZ2zYSZqbbrK3HmwbTnw322Z7Ts6b2Ydf7eAl3tKsmSAA6LahZ2T0zClq7sJbEHcSnx2chXvJXJZcdEvDiS9C-ZEWkijoAes_o31M1THoshuWbVrzXouysz7GFwa0JlJB0S6O2Mn-CP1ZS4ZfmmBoaeLukSbVF2Skk9DuTfN1YNYPxp038LSItx-pfw" />
      </div>
    </section>
  )
}
