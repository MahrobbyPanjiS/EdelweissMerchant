import React from 'react'

export default function Header() {
  return (
    <header className="w-full sticky top-0 z-50 bg-surface/90 dark:bg-surface/90 backdrop-blur-md border-b border-outline-variant shadow-lg shadow-surface-container-lowest">
      <div className="flex justify-between items-center w-full px-gutter py-md max-w-[1280px] mx-auto">
        <div className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg font-black text-primary aether-text-glow">
          <div className="flex items-center gap-sm">
            <img alt="Edelweiss Craft Logo" className="h-10 w-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB9BNnk4ER26Yzvw1RZkPV7_SZZiZRAYFP_RiVxVj7B8856rg6dAN6VC7FEiN3_5ElI41TaZy9ikek4m5mHMttvqbCG7NB9HqpnNMITq22DuOvCwLKH8DXWJTyu1MQNfMykYdAp8Gg-Wa7xETKIiyzl8Omrb41ksoJpFViR0uqhBAlbzpqOPujy8t5p_wy8Jgo0KmjHOaF8CS79hvkxOH4mJhRNLWOAPjL2PDeRuZ410keIpLrJO4QTiDD9-0-aDofJpwxcGesCqdY" />
            <span className="font-headline-lg text-headline-lg font-black text-primary aether-text-glow">Edelweiss Craft</span>
          </div>
        </div>
        <nav className="hidden md:flex gap-lg">
          <a className="text-primary font-body-bold border-b-2 border-primary pb-1 font-body-base text-body-base" href="#">Home</a>
          <a className="text-on-surface-variant font-body-base hover:text-primary transition-colors duration-300 text-body-base hover:bg-surface-container-highest/50 rounded-lg px-2" href="#">Store</a>
          <a className="text-on-surface-variant font-body-base hover:text-primary transition-colors duration-300 text-body-base hover:bg-surface-container-highest/50 rounded-lg px-2" href="#">Wiki</a>
          <a className="text-on-surface-variant font-body-base hover:text-primary transition-colors duration-300 text-body-base hover:bg-surface-container-highest/50 rounded-lg px-2" href="#">Help</a>
        </nav>
        <div className="flex gap-md">
          <button className="text-primary dark:text-primary hover:bg-surface-container-highest/50 rounded-lg transition-all duration-200 p-2 active:scale-95" aria-label="cart">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 0' }}>shopping_cart</span>
          </button>
          <button className="text-primary dark:text-primary hover:bg-surface-container-highest/50 rounded-lg transition-all duration-200 p-2 active:scale-95" aria-label="account">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 0' }}>account_circle</span>
          </button>
        </div>
      </div>
    </header>
  )
}
