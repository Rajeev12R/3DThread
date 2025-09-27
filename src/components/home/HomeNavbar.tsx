import React from 'react'
import Link from 'next/link'

const HomeNavbar = () => {
  return (
    <div className="w-full bg-background text-foreground shadow-md">
      <div className="h-16 flex justify-between items-center px-6 max-w-7xl mx-auto">
        <div className="left flex items-center">
          <Link href="/" className="text-xl font-bold tracking-wide hover:text-primary transition-colors">
            MyBrand
          </Link>
        </div>

        <div className="center flex gap-6 text-sm font-medium">
          <Link href="/about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/services" className="hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="/contact" className="hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        <div className="right flex items-center gap-3">
          <button className="px-3 py-1.5 rounded-lg border border-foreground hover:bg-muted transition-colors">
            Login
          </button>
          <button className="px-4 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  )
}

export default HomeNavbar
