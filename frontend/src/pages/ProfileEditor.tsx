import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AvatarSection from '../components/AvatarSection'
import PersonalInfoForm from '../components/PersonalInfoForm'
import SecurityForm from '../components/SecurityForm'
import PreferencesSection from '../components/PreferencesSection'

export default function ProfileEditor() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      console.log('Changes saved successfully')
    }, 1000)
  }

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault()
    // Reset form logic
    console.log('Form reset')
  }

  const handleCancel = () => {
    console.log('Edit cancelled')
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-base overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <Header />
      <main className="flex-grow max-w-[1024px] mx-auto px-gutter py-section-gap w-full">
        <header className="mb-xl">
          <h1 className="font-headline-lg text-headline-lg text-primary mb-xs">Profile Editor</h1>
          <p className="text-on-surface-variant font-body-base">Manage your Minecraft identity and security settings.</p>
        </header>
        <form className="space-y-lg" onSubmit={handleSubmit}>
          {/* Section 1: Avatar Overview */}
          <AvatarSection username="SteveExplorer_99" joinDate="March 2024" rank="MVP+ Rank" />

          {/* Section 2 & 3: Personal Information & Security */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <PersonalInfoForm />
            <SecurityForm />
          </div>

          {/* Section 4: Preferences */}
          <PreferencesSection />

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-md pt-lg">
            <button
              className="w-full sm:w-auto px-xl py-md font-body-bold text-on-surface-variant hover:text-on-surface transition-all active:scale-95"
              type="reset"
              onClick={handleReset}
            >
              Reset
            </button>
            <button
              className="w-full sm:w-auto px-xl py-md font-body-bold text-on-surface bg-surface-container prestige-border hover:bg-surface-container-high transition-all active:scale-95 rounded-lg"
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="w-full sm:w-auto px-xl py-md font-body-bold text-on-primary bg-primary rounded-lg cyber-glow hover:brightness-110 transition-all active:scale-95 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
