import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SidebarFilters from '../components/SidebarFilters'
import StoreTopControls from '../components/StoreTopControls'
import ProductList from '../components/ProductList'

const featuredRanks = [
  {
    id: 'rank-obsidian',
    title: 'Obsidian Overlord Rank',
    price: 'Rp 149.900',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkOcahSlsC0SGjtlfdoUp9r8U-19d_gi6qmbMLT7hDHPPF_vO0RU95yTYwIUIodnNuJtfSje4_46Q8r4wO96Kt_4KrISJr-bqyIbcwC7vTmG2Yr3qmllfB-DlknJwbdkBlV45JtLLPoTalRrsXRMUdzG7b1PJ5vdqWnPc6G9DKlSNrj1VnuVz-77CufJeY9JEJ3O1WhOcojkYO3zqmwXyZ-9XG2x3mfmYdO2Edv01cZdhio3lz347lHRVtJVct97fyxJbreqaF9Rwj',
    tag: 'RANK'
  }
]

const items = [
  {
    id: 'item-aether',
    title: 'Aether Blade Skin',
    price: 'Rp 14.900',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaZnCa2n7VlZ-zhpEw9TK4ziYElfjjS3bGnDgDwu29SpRyt8_UpKAcYN65Wy41JI_6c2mb92dl4HIAHQO1tDZzAsQE3aBw-jz06gLq9-wcQswOeIsGATJAGIvmwSf1AkHXIbdHJQhJY3wA049zAYRyHnaS32x4gGAiLo_EZTQNwd1fNA6CoL0jss1IlBRgfMpBMWHbQYbwFFngiDoiUM-FogY48j7kIWgZ_TAaXOl6ojaLBGPwzMjpym8uu2yYV0Tr6s__PqZT6AwY',
    tag: 'ITEM'
  },
  {
    id: 'plugin-anti',
    title: 'Cyber Anti-Cheat Core',
    price: 'Rp 29.900',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY-7otknPbD1DBEpKWfqyRCJ7RVLbNtM500L80bY_hcwvUy1RrQl9_UaCXyWCkirQI1Ey9j3sL01Lu__BISxJdIqOzZwCXi5T64WrpWggyEiXRnsIuyXmoqeUbjT5ngsmk37zTAkhePHx3WM2eGnqgow9mzSvYht1BkXUX7CQW6VQc2Ho57_BRXhzF5mXel7Eg1YPdbJ5n7VPwvwG8VGW3wb0ouxaqB1Ae2QZeXMDWxImc62ArVPhniywKWk3ZHTQ5NZAO3L4mW44s',
    tag: 'PLUGIN'
  }
]

export default function Store() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-gutter py-section-gap flex flex-col md:flex-row gap-xl">
        <SidebarFilters />

        <section className="flex-grow flex flex-col gap-lg">
          <StoreTopControls />

          <div className="flex flex-col gap-xl w-full">
            <div className="flex flex-col gap-lg">
              <h2 className="font-headline-lg text-headline-lg text-on-surface flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>workspace_premium</span>
                Featured Ranks
              </h2>
              <ProductList items={featuredRanks} />
            </div>

            <div className="flex flex-col gap-lg">
              <h2 className="font-headline-lg text-headline-lg text-on-surface flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>storefront</span>
                Items &amp; Cosmetics
              </h2>
              <ProductList items={items} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
