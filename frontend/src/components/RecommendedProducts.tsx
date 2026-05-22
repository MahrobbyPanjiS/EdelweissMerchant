import React from 'react'

interface ProductItem {
  id: string
  name: string
  description: string
  price: string
  image: string
  badge: string
  discount?: string
  isNew?: boolean
  isHot?: boolean
}

export default function RecommendedProducts() {
  const products: ProductItem[] = [
    {
      id: '1',
      name: 'Elite Vanguard Access',
      description: 'Akses premium ke area eksklusif server.',
      price: 'Rp 120.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwj9GE6MbW5sYtYes0jsji0bDo7Qnp5HrWydm2aKZnrLIRmevlz0x-YbfuCx8uh3-h6SVOfLUUW5FLE2bzoTY-cGxe1mNsK_aRLOPhEgQF6kmm5aGExwLKmnpc0ws678wxHrz0yLxbAe_sw1BF5ji8rglE4sktR9gZORpVXoG3g4uhjpn-rR9GGHIsMDnS5h7AsIXSAlGXtAZBZpTFbZnTBbzAFdS8ZcgYPo4Kiy1o2PD6iLEkf-Dqlb7YDEZquLIOhhzia4X1w2S9',
      badge: 'PASS',
      discount: '-20%'
    },
    {
      id: '2',
      name: 'Neon Cyber Wings',
      description: 'Sayap futuristik dengan efek cahaya neon.',
      price: 'Rp 85.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoopU5zvOZ3pGNIQ5DIDgP5HFJIhlkdL2MFgCM2qK9-68ns5Awh2QXEVxoWe5dJ7ogem7VConK2EGhts8qonHNnBq8SRBHom9banETf17UkgtBeXb3Uv52rfAtR8bCVO7uCnB88oPI9iXUpBlKlh9AB7Wl9lqUjAJ7s_t3mdOpy6upvNg-CKx87C-seG_4YSbKLZL9fRJZYvpA33EbCluNC-AOxLLPHazVOzQafyU08UUUzOdAEUuKnNlWzw7zBaNhWOg6VyVbRb6R',
      badge: 'COSMETIC'
    },
    {
      id: '3',
      name: 'Monthly Server Booster',
      description: 'Tingkatkan progres akunmu bulan ini.',
      price: 'Rp 50.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR6FnePzYHzRyZV_5YpdcOJqrbyusipUko1MGog7WQGV7uJ5tuX3a4-mC6mWwZ16FO0K8wzaoEEPC-xuOihWV4kbauJvbuztcx3cL8yZYayijUKRstUGXk0Rf_cC9785kgGcLGQrWZnNT9Muw01CddaMHuyqljDp8_NPNZIdtEF_O2q3TPuCVIS82hdv4yLsqCxdy01jXn7U4n57K9zQL9SyECNCgP73gtkP8ozgImolt0G9dU9Aqkn6emnHMGS3x8isNAnbQfss7n',
      badge: 'BOOST'
    },
    {
      id: '4',
      name: 'Custom Title Tag',
      description: "Tag 'The Legend' di samping namamu.",
      price: 'Rp 35.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMOTEd3UlpQOhUfcTK-WHedxcE-eVR4ZB1ic6qCq46cRRcMakl23E2PAOkA899HpJw-l6BB14Drivpo0WLY5CMvYmLA0cm8uf2W3V9WM-EkzuQW4RMf2t39nyNg43g5fPyenHC08ENz60L0QmlLd7TSbbwdsct8P7WBXDGDEHKOSluVIpPbKk6cC-BLDNaRCLiHzfwV0lfNeHDZlKYKfEuCkEk4S-OEY12ieboeaMtu8of0AnaDYb6z02f7T_pWeazud5MgOG3dNmk',
      badge: 'ITEM'
    },
    {
      id: '5',
      name: 'Mystery Loot Box',
      description: 'Item acak tingkat Epic menantimu.',
      price: 'Rp 75.000',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0NZlInSSxXTNLYnZCiWsX75UjHoltQ6YCsJsMJ-VEtSLK2X0ca42Wgf5eO0vY0cP0Fd5J8Aa_DFJh6yeI-U5PDHlS1uGcZaM5C8gx9X-PofJFubDc1V5KlJlh0sykd4gZpfjbVI8d5qVGJviaIg6SCwngAQwGZSpsk40CVy62w8LVDtI5Yi2cOuzLzi7CVQXGyYSfMTBDlAaNF6A6ZpJNmDxjYjIoGjSfcPNMJi-8S6Os41hcWuSRm28LWX0683b2EEYPQk78Gd_M',
      badge: 'LOOT',
      isHot: true
    }
  ]

  return (
    <div className="mt-lg">
      <div className="flex items-center justify-between mb-md">
        <h3 className="font-headline-lg text-xl text-on-surface flex items-center gap-xs">
          <span className="material-symbols-outlined text-primary">local_fire_department</span>
          Rekomendasi Untukmu
        </h3>
        <button className="text-primary text-sm hover:underline font-body-bold">Lihat Semua</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-md">
        {products.map((product) => (
          <div
            key={product.id}
            className={`bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-300 relative shadow-[inset_0_0_20px_rgba(34,211,238,0.02)] ${
              product.id === '4' ? 'hidden md:flex' : ''
            } ${product.id === '5' ? 'hidden lg:flex' : ''}`}
          >
            <div className="h-40 w-full bg-surface-container-high relative overflow-hidden">
              {product.discount && (
                <div className="absolute top-2 right-2 bg-error text-on-error text-[10px] px-2 py-1 rounded font-bold z-10">
                  {product.discount}
                </div>
              )}
              {product.isHot && (
                <div className="absolute top-2 right-2 bg-tertiary text-on-tertiary text-[10px] px-2 py-1 rounded font-bold z-10">
                  HOT
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent z-0"></div>
              <img
                alt={product.name}
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                src={product.image}
              />
            </div>
            <div className="p-md flex flex-col gap-xs flex-grow">
              <div className="flex flex-wrap gap-xs">
                <span className="bg-surface-container-high border border-outline-variant text-on-surface-variant font-label-caps text-[10px] px-xs py-[2px] rounded-sm">
                  {product.badge}
                </span>
              </div>
              <h4 className="font-body-bold text-sm text-on-surface line-clamp-1">{product.name}</h4>
              <p className="text-on-surface-variant text-xs line-clamp-2">{product.description}</p>
              <p className="font-code text-primary text-lg mt-auto">{product.price}</p>
              <div className="flex gap-sm mt-sm">
                <button className="flex-grow bg-primary-container text-black font-body-bold text-xs py-2 rounded-lg hover:brightness-110 transition-all active:scale-95">
                  Beli Sekarang
                </button>
                <button className="bg-surface-container-high border border-outline-variant text-on-surface p-2 rounded-lg hover:border-primary hover:bg-primary/10 transition-all active:scale-95 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
