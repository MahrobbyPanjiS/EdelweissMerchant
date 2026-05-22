import React from 'react'

function ProductCard({ title, price, image, tag }: { title: string; price: string; image: string; tag: string }) {
  return (
    <div className="bg-surface-container-high steel-edge rounded-xl overflow-hidden flex flex-col group hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300">
      <div className="relative h-48 w-full overflow-hidden">
        <img alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={image} />
        <div className="absolute top-md left-md bg-surface-container-highest/80 backdrop-blur-md text-primary font-label-caps text-label-caps px-2 py-1 rounded border border-primary/30">{tag}</div>
      </div>
      <div className="p-lg flex flex-col flex-grow gap-md">
        <div>
          <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">{title}</h3>
          <p className="font-body-base text-body-base text-on-surface-variant mt-sm">{title} description.</p>
        </div>
        <div className="font-display-lg text-headline-lg text-primary mt-auto">{price}</div>
        <div className="flex flex-col gap-sm mt-sm">
          <button className="w-full bg-primary text-on-primary font-bold py-md rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all duration-200 hover:scale-[0.98]">Beli Sekarang</button>
          <button className="w-full border border-primary/50 text-primary font-bold py-md rounded-lg flex justify-center items-center gap-2 transition-all duration-200 hover:bg-primary/10"><span className="material-symbols-outlined text-sm">add_shopping_cart</span> Tambah ke Keranjang</button>
        </div>
      </div>
    </div>
  )
}

export default function FeaturedProducts() {
  return (
    <section className="w-full max-w-[1280px] mx-auto px-gutter mt-section-gap">
      <div className="flex flex-col gap-sm mb-xl">
        <h2 className="font-headline-lg text-headline-lg md:font-headline-lg md:text-headline-lg text-on-surface flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>storefront</span>
          Featured Products
        </h2>
        <p className="font-body-base text-body-base text-on-surface-variant">Exclusive items from our store.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <ProductCard title="Obsidian Rank" price="Rp 89.900" tag="RANK" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDLGb_Y3IKN6K4upnW62sdWf7nh7_RMHZDOKvL0hiyPbn_3t7V3w9N5xQC4n4zWD7EFNNaHOUkqZiW7OC6vzBFYc9kJ3tfXUQjJhYb1LUeqsXpo5ABmvyGotKsZ37N3VJJ1ZiAYvSd846xVMDWixTrSWGdSruSqaOn4q99ZwDQDakcK3yY63iAQ7kc9uP-I9rtmkPa_5kgqGcUEu5bU9Z_kh_RhV6E0KdtCmGQfTe0g1bs-TgTtH8IJmOnY7VHsaVZSqewzuYsqcmyA" />
        <ProductCard title="Aether Blade Skin" price="Rp 14.900" tag="ITEM" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBEEN5p-yboFiuU20K8XDq3NAwUPUnwIUZbkoIpwXPXsBMeR0RAY4CBYcoGcMpOFDCIeE1g673ncVdrVElSaYxh7pwRmYtuX5DB2nxNn38hwRdUYjjwXD3dZhENh-CGD2JrraZxY6Luu7gaUVSaMyLHfVmmrX55k-6CCLbT2CxDAbPv4XswKf5It4B6Vv8-rGll118ljeZm51ZQtyzhSiJInyz3BGEoE5m_R4viEphQVBS5oX2Dm5OXEU7c3i8q4pHvZ456yhcjM_Qa" />
        <ProductCard title="Anti-Cheat Core" price="Rp 29.900" tag="ADDON" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDXZCgw-hd9fjxNWgzsOiJn-TT1vmsGgyim7COnpvGVLf_R2c5weDFbFUK7ajS8NMqV_qF70rU9ZUIs0ORHKhpbUBl4W24DmEiQOgZ8NvrOdDkBzSSSedq2sAenMIG01J0ZiafNUn1Bm4qpT8sBtZ9M6sd8N__OhStPs6VaZl_Q5BdWhct-fa2H1U9q192bX2e8X0lj2AtqVxGLyXSawjybmUGLDY9hbZD5lTFnB8OBQg8qC0KNfqfZ_90f5uPDdvwKukwIlW_-8VkW" />
      </div>
    </section>
  )
}
