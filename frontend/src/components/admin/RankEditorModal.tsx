import React, { useState } from 'react'

interface RankEditorModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function RankEditorModal({ isOpen, onClose }: RankEditorModalProps) {
  const [name, setName] = useState('')
  const [tier, setTier] = useState('Tier 1 (Lowest)')
  const [description, setDescription] = useState('')

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="cyber-card w-full max-w-md rounded-xl p-lg shadow-2xl">
        <div className="flex justify-between items-center mb-lg border-b border-outline-variant pb-md">
          <h2 className="font-headline-lg text-[24px] text-on-surface">Rank Editor</h2>
          <button className="text-on-surface-variant hover:text-primary" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-md">
          <div>
            <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block">Rank Name</label>
            <input
              className="w-full bg-surface-container-highest border border-outline-variant rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary"
              placeholder="Enter rank name..."
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block">Rank Tier</label>
            <select
              className="w-full bg-surface-container-highest border border-outline-variant rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary"
              value={tier}
              onChange={(e) => setTier(e.target.value)}
            >
              <option>Tier 1 (Lowest)</option>
              <option>Tier 2</option>
              <option>Tier 3</option>
              <option>Tier 4</option>
              <option>Tier 5 (Highest)</option>
            </select>
          </div>

          <div>
            <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block">Description</label>
            <textarea
              className="w-full bg-surface-container-highest border border-outline-variant rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary min-h-[100px]"
              placeholder="Rank benefits and permissions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-md mt-xl pt-lg border-t border-outline-variant">
          <button
            className="flex-1 px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors font-body-bold"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="flex-1 px-4 py-2 rounded-lg bg-primary text-on-primary hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all font-body-bold"
            onClick={() => {
              // TODO: wire save handler via props or context
              onClose()
            }}
          >
            Save Rank
          </button>
        </div>
      </div>
    </div>
  )
}
