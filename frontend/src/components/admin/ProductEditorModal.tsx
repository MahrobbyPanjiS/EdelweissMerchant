import React, { useRef, useState } from 'react'

interface ProductEditorModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ProductEditorModal({ isOpen, onClose }: ProductEditorModalProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  if (!isOpen) return null

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files && files[0]) setSelectedFile(files[0])
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0]
    if (f) setSelectedFile(f)
  }

  const dropZoneClass =
    'border-2 border-dashed border-outline-variant rounded-lg p-xl flex flex-col items-center justify-center gap-sm bg-surface-container-lowest/50 hover:border-primary/50 transition-colors cursor-pointer group' +
    (isDragging ? ' border-primary bg-primary/5' : '')

  return (
    <div className="fixed inset-0 z-[100] flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-xl bg-surface-container-low obsidian-border rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-lg border-b border-outline-variant flex justify-between items-center">
          <h3 className="font-headline-lg text-headline-lg-mobile text-on-surface">Product Details</h3>
          <button className="text-on-surface-variant hover:text-primary transition-colors" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-lg space-y-md">
          {/* Image Uploader */}
          <div
            className={dropZoneClass}
            onClick={() => fileInputRef.current?.click()}
            onDragEnter={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={(e) => {
              e.preventDefault()
              setIsDragging(false)
            }}
            onDrop={handleDrop}
          >
            <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary transition-colors">cloud_upload</span>
            <div className="text-center">
              <p className="font-body-bold text-on-surface">Drag &amp; Drop Image</p>
              <p className="text-xs text-on-surface-variant mt-1">or click to browse files</p>
            </div>
            <input ref={fileInputRef} accept="image/*" className="hidden" id="file-input" type="file" onChange={handleFileChange} />
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="md:col-span-2">
              <label className="block text-xs font-label-caps text-on-surface-variant uppercase mb-xs">Product Name</label>
              <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm text-on-surface focus:outline-none focus:border-primary transition-colors" placeholder="e.g. Master Rank" type="text" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-label-caps text-on-surface-variant uppercase mb-xs">Description</label>
              <textarea className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm text-on-surface focus:outline-none focus:border-primary transition-colors" placeholder="Brief description of the product..." rows={3} />
            </div>
            <div>
              <label className="block text-xs font-label-caps text-on-surface-variant uppercase mb-xs">Category</label>
              <select className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm text-on-surface focus:outline-none focus:border-primary transition-colors">
                <option>Rank</option>
                <option>Item</option>
                <option>Plugin</option>
                <option>Service</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-label-caps text-on-surface-variant uppercase mb-xs">Price</label>
              <div className="relative">
                <span className="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant">Rp</span>
                <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-xl pr-md py-sm text-on-surface focus:outline-none focus:border-primary transition-colors" placeholder="0" step="0.01" type="number" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-lg bg-surface-container-lowest/50 border-t border-outline-variant flex justify-end gap-md">
          <button className="px-lg py-sm font-body-bold text-on-surface-variant hover:text-on-surface transition-colors" onClick={onClose}>
            Cancel
          </button>
          <button className="bg-primary-container text-black px-lg py-sm rounded-lg font-body-bold aether-glow transition-all active:scale-95" onClick={onClose}>
            Save Product
          </button>
        </div>
      </div>
    </div>
  )
}
