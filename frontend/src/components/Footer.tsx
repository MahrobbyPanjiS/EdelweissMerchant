import React from 'react'

export default function Footer() {
  return (
    <footer className="w-full bg-[#0d0d0f] border-t border-outline-variant mt-auto font-['Montserrat']">
      <div className="max-w-[1280px] mx-auto px-gutter py-xl md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl">
        <div className="flex flex-col gap-md">
          <div className="flex items-center gap-sm mb-2">
            <img alt="Edelweiss Craft Logo" className="h-10 w-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB9BNnk4ER26Yzvw1RZkPV7_SZZiZRAYFP_RiVxVj7B8856rg6dAN6VC7FEiN3_5ElI41TaZy9ikek4m5mHMttvqbCG7NB9HqpnNMITq22DuOvCwLKH8DXWJTyu1MQNfMykYdAp8Gg-Wa7xETKIiyzl8Omrb41ksoJpFViR0uqhBAlbzpqOPujy8t5p_wy8Jgo0KmjHOaF8CS79hvkxOH4mJhRNLWOAPjL2PDeRuZ410keIpLrJO4QTiDD9-0-aDofJpwxcGesCqdY" />
            <span className="font-bold text-xl text-primary">Edelweiss Craft</span>
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed">Edelweiss Craft adalah komunitas Minecraft survival yang berfokus pada pengalaman bermain berkualitas tinggi dengan fitur unik dan ekonomi yang stabil.</p>
          <div className="flex gap-md mt-2">
            <a href="#" className="text-tertiary hover:text-white transition-colors"><span className="material-symbols-outlined">public</span></a>
            <a href="#" className="text-tertiary hover:text-white transition-colors"><span className="material-symbols-outlined">groups</span></a>
            <a href="#" className="text-tertiary hover:text-white transition-colors"><span className="material-symbols-outlined">forum</span></a>
          </div>
        </div>

        <div className="flex flex-col gap-md">
          <h4 className="text-tertiary font-bold uppercase tracking-wider text-sm">Bantuan</h4>
          <ul className="flex flex-col gap-sm">
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Panduan Bermain</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Hubungi Staf</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">FAQ</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Lapor Bug</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-md">
          <h4 className="text-tertiary font-bold uppercase tracking-wider text-sm">Kebijakan Privasi</h4>
          <ul className="flex flex-col gap-sm">
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Kebijakan Data</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Penggunaan Cookie</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Hak Pengguna</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-md">
          <h4 className="text-tertiary font-bold uppercase tracking-wider text-sm">Syarat Layanan</h4>
          <ul className="flex flex-col gap-sm">
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Ketentuan Penggunaan</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Kebijakan Pembayaran</a></li>
            <li><a href="#" className="text-on-surface-variant hover:text-white text-sm transition-colors">Aturan Server</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-gutter py-md flex flex-col md:flex-row justify-between items-center gap-sm">
          <p className="text-xs text-on-surface-variant">© 2024 Edelweiss Craft. Semua hak dilindungi.</p>
          <p className="text-xs text-on-surface-variant">Status Server: <span className="text-[#22c55e] font-bold">ONLINE</span></p>
        </div>
      </div>
    </footer>
  )
}
