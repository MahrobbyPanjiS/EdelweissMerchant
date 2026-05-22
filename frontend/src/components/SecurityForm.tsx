import React, { useState } from 'react'

export default function SecurityForm() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  return (
    <section className="metallic-surface prestige-border rounded-xl p-lg flex flex-col gap-md">
      <div className="flex items-center gap-sm mb-base">
        <span className="material-symbols-outlined text-primary">security</span>
        <h3 className="font-body-bold text-on-surface">Security</h3>
      </div>
      <div className="space-y-sm">
        <label className="font-label-caps text-on-surface-variant">Current Password</label>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary cyber-glow-focus transition-all duration-300"
          placeholder="••••••••"
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
      </div>
      <div className="space-y-sm">
        <label className="font-label-caps text-on-surface-variant">New Password</label>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary cyber-glow-focus transition-all duration-300"
          placeholder="Min. 8 characters"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </div>
      <div className="space-y-sm">
        <label className="font-label-caps text-on-surface-variant">Confirm New Password</label>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary cyber-glow-focus transition-all duration-300"
          placeholder="Repeat new password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>
    </section>
  )
}
