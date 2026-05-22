import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProfileHeader from '../components/ProfileHeader'
import OrderStatusGrid from '../components/OrderStatusGrid'
import LinkedSystems from '../components/LinkedSystems'
import TabNavigation from '../components/TabNavigation'
import RecommendedProducts from '../components/RecommendedProducts'

export default function Profile() {
  const handleEditProfile = () => {
    // Navigate to profile editor
    console.log('Edit profile clicked')
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-base overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <Header />
      <main className="flex-grow flex flex-col w-full max-w-[1280px] mx-auto p-gutter pt-xl gap-lg">
        {/* Profile Cover & Info */}
        <ProfileHeader
          username="CyberNinja_99"
          rank="Premium Member"
          joinDate="12 Jan 2024"
          balance="Rp 50.000"
          location="Jakarta"
          platform="Java Edition"
          onEditClick={handleEditProfile}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
          {/* Sidebar Widget Area */}
          <div className="lg:col-span-1 flex flex-col gap-lg">
            {/* Order Status Grid */}
            <OrderStatusGrid />

            {/* Linked Systems */}
            <LinkedSystems />
          </div>

          {/* Main Content Area (Tabs) */}
          <TabNavigation />
        </div>

        {/* Recommended Products Section */}
        <RecommendedProducts />
      </main>
      <Footer />
    </div>
  )
}
