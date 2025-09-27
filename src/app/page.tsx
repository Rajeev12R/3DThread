// page.jsx
import HeroSection from '@/components/home/HeroSection'
import HomeNavbar from '@/components/home/HomeNavbar'
import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background">
      <HomeNavbar />
      <HeroSection />
    </div>
  )
}

export default page
