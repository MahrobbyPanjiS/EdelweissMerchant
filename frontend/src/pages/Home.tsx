import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import FeaturedRanks from '../components/FeaturedRanks'
import FeaturedProducts from '../components/FeaturedProducts'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col gap-section-gap pb-section-gap">
        <Hero />
        <FeaturedRanks />
        <FeaturedProducts />

        {/* Getting Started */}
        <section className="w-full max-w-[1280px] mx-auto px-gutter mt-section-gap">
          <div className="flex flex-col gap-sm mb-xl">
            <h2 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg text-on-surface flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>menu_book</span>
              Panduan Dasar
            </h2>
            <p className="font-body-base text-body-base text-on-surface-variant">Mulai petualangan Anda dengan panduan ini.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <a className="bg-surface-container-high hover:bg-surface-container-highest transition-colors duration-300 rounded-xl p-lg flex flex-col gap-sm steel-edge group" href="#">
              <span className="material-symbols-outlined text-primary text-3xl mb-sm group-hover:scale-110 transition-transform">wifi</span>
              <h3 className="font-body-bold text-lg text-on-surface">Connection Info</h3>
              <p className="font-body-base text-on-surface-variant">Cara bergabung ke server.</p>
            </a>
            <a className="bg-surface-container-high hover:bg-surface-container-highest transition-colors duration-300 rounded-xl p-lg flex flex-col gap-sm steel-edge group" href="#">
              <span className="material-symbols-outlined text-primary text-3xl mb-sm group-hover:scale-110 transition-transform">gavel</span>
              <h3 className="font-body-bold text-lg text-on-surface">Rules</h3>
              <p className="font-body-base text-on-surface-variant">Peraturan komunitas dan server.</p>
            </a>
            <a className="bg-surface-container-high hover:bg-surface-container-highest transition-colors duration-300 rounded-xl p-lg flex flex-col gap-sm steel-edge group" href="#">
              <span className="material-symbols-outlined text-primary text-3xl mb-sm group-hover:scale-110 transition-transform">download</span>
              <h3 className="font-body-bold text-lg text-on-surface">Installation</h3>
              <p className="font-body-base text-on-surface-variant">Panduan instalasi modpack.</p>
            </a>
          </div>
        </section>

        {/* Community Showcase */}
        <section className="w-full max-w-[1280px] mx-auto px-gutter mt-section-gap">
          <div className="flex flex-col gap-sm mb-xl">
            <h2 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg text-on-surface flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>photo_camera</span>
              Cuplikan Komunitas Server
            </h2>
            <p className="font-body-base text-body-base text-on-surface-variant">Karya dan momen terbaik dari pemain.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden steel-edge">
                <img alt={`Community Build ${i}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9P16qANsbJmiKFBA6vHVmmzxTCJm3A0z848dWBTCyF4O4Llv4ds7PdEUZZ6Ohv1tAb2NaU9KKyxruhxS-0zC79D1p0UyBdGmQhgsBptX3iwtuK29tu2YLomnZifdEPrCrcQzal5JV3-Xe78B_FVJYE1W8ErF8hFYJ0AtyNspTP2P1zWJ_4IWCjwzuWOfhpjBLWru9ELilucJN4N63RLngvwdpdvOcq-6oYmOjo2hCAwRtA4Rw8eIqGhAKfNEwSPVJI_FIcs_aOSra" />
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
