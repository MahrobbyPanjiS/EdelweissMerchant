import React from 'react'
import ProductCard from './ProductCard'

type Item = {
  id: string
  title: string
  price: string
  image: string
  tag?: string
}

export default function ProductList({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
      {items.map((it) => (
        <ProductCard key={it.id} title={it.title} price={it.price} image={it.image} tag={it.tag} />
      ))}
    </div>
  )
}
