import React from 'react'

type Props = {
  title: string
  price: string
  image: string
  tag?: string
}

export default function ProductCard({ title, price, image, tag }: Props) {
  return (
    <div className="bg-surface-container-high border border-outline-variant rounded-xl overflow-hidden flex flex-col group hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300">
      <div className="relative h-48 w-full overflow-hidden">
        <img alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={image} />
        {tag && (
          <div className="absolute top-sm left-sm bg-surface-container-highest/80 backdrop-blur-md text-primary font-label-caps text-[10px] px-2 py-1 rounded border border-primary/30">{tag}</div>
        )}
      </div>
      <div className="p-md flex flex-col flex-grow gap-md">
        <div className="space-y-2">
          <h3 className="font-headline-lg-mobile text-lg text-on-surface">{title}</h3>
          <p className="text-sm text-on-surface-variant line-clamp-2">Deskripsi singkat untuk {title}.</p>
        </div>
        <div className="mt-auto">
          <div className="text-xl font-bold text-primary mb-md">{price}</div>
          <div className="flex flex-col gap-2">
            <button className="w-full bg-primary hover:bg-primary-fixed-dim text-on-primary py-2 rounded-lg font-bold transition-colors">Beli Sekarang</button>
            <button className="w-full border border-outline-variant hover:bg-surface-container-highest text-on-surface py-2 rounded-lg text-sm flex justify-center items-center gap-2 transition-colors">
              <span className="material-symbols-outlined text-base">add_shopping_cart</span>
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
