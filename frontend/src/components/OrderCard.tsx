import React from 'react'

interface OrderCardProps {
  orderNumber: string
  storeName: string
  productName: string
  description: string
  quantity: string
  price: string
  status: 'Selesai' | 'Dibatalkan'
  imageSrc: string
  isCompleted?: boolean
}

export default function OrderCard({
  orderNumber,
  storeName,
  productName,
  description,
  quantity,
  price,
  status,
  imageSrc,
  isCompleted = false
}: OrderCardProps) {
  return (
    <div className={`glass-panel p-md rounded-xl metallic-border bg-[#0d0d0f] ${!isCompleted ? 'opacity-80' : ''}`}>
      <div className="flex justify-between items-center border-b border-outline-variant pb-sm mb-sm">
        <div className="flex items-center gap-sm text-sm">
          <span className="material-symbols-outlined text-primary text-base">storefront</span>
          <span className="font-body-bold text-on-surface">{storeName}</span>
          <span className="text-outline">|</span>
          <span className="font-code text-on-surface-variant text-xs">{orderNumber}</span>
        </div>
        <span className={`font-body-bold text-sm ${isCompleted ? 'text-tertiary' : 'text-outline'}`}>
          {status}
        </span>
      </div>
      <div className="flex gap-md items-center">
        <img
          alt={productName}
          className={`w-20 h-20 rounded bg-surface-container-low object-cover border border-outline-variant ${!isCompleted ? 'grayscale' : ''}`}
          src={imageSrc}
        />
        <div className="flex-grow">
          <h4 className="font-headline-lg text-base text-on-surface">{productName}</h4>
          <p className="text-sm text-on-surface-variant mt-1">{description}</p>
          <p className="text-sm text-on-surface-variant mt-1">x{quantity}</p>
        </div>
        <div className="text-right">
          <p className={`font-body-bold text-lg ${isCompleted ? 'text-primary' : 'text-on-surface-variant line-through'}`}>
            {price}
          </p>
        </div>
      </div>
      {isCompleted && (
        <div className="flex justify-end gap-sm mt-md pt-sm border-t border-outline-variant">
          <button className="px-md py-2 border border-outline-variant rounded text-on-surface hover:bg-surface-container-low transition-colors text-sm font-body-bold">
            Beli Lagi
          </button>
          <button className="px-md py-2 bg-primary text-on-primary rounded hover:bg-primary-fixed transition-colors text-sm font-body-bold glowing-primary">
            Beri Ulasan
          </button>
        </div>
      )}
    </div>
  )
}
