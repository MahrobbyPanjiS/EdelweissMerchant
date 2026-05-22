import React from 'react'

type Props = {
  categories?: string[]
  selected?: string[]
  onToggle?: (category: string) => void
}

export default function CategoryFilter({ categories = ['Ranks', 'Items', 'Plugins', 'Services'], selected = [], onToggle = () => {} }: Props) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
      <h3 className="font-body-bold text-body-bold text-on-surface mb-sm">Category</h3>
      <div className="flex flex-col gap-sm">
        {categories.map((cat) => (
          <label key={cat} className="flex items-center gap-sm cursor-pointer hover:text-primary transition-colors text-on-surface-variant">
            <input
              type="checkbox"
              className="form-checkbox bg-surface-container-high border-outline-variant text-primary rounded-sm focus:ring-primary focus:ring-offset-surface-container-lowest"
              checked={selected.includes(cat)}
              onChange={() => onToggle(cat)}
            />
            <span className="font-body-base text-body-base">{cat}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
