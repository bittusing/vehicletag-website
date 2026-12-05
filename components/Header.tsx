'use client'

import { useState } from 'react'
import Link from 'next/link'

interface NavItem {
  label: string
  href?: string
  children?: NavItem[]
}

const navItems: NavItem[] = [
  { label: 'About', children: [
    { label: 'About us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]},
  { label: 'Products', children: [
    { label: 'Car Parking Tag', href: '/products/car-tag' },
    { label: 'Bike Parking Tag', href: '/products/bike-tag' },
    { label: 'NFC Business Card', href: '/products/business-card' },
  ]},
  { label: 'Updates', href: '/updates' },
  { label: 'More', children: [
    { label: 'Check All demo', href: '/demo' },
    { label: 'Get Free eTag', href: '/free-etag' },
    { label: 'Search Any vehicle', href: '/search' },
  ]},
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-600">VahanTag</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button className="text-gray-700 hover:text-primary-600 transition-colors">
                    {item.label}
                  </button>
                )}
                {item.children && openDropdown === item.label && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href || '#'}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/login"
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/shop"
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Shop
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {navItems.map((item) => (
              <div key={item.label} className="py-2">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="block text-gray-700 hover:text-primary-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button className="block text-gray-700 w-full text-left">
                      {item.label}
                    </button>
                    {item.children && (
                      <div className="pl-4 mt-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href || '#'}
                            className="block py-1 text-sm text-gray-600 hover:text-primary-600"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
            <div className="pt-4 border-t mt-4 space-y-2">
              <Link
                href="/login"
                className="block text-gray-700 hover:text-primary-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/shop"
                className="block bg-primary-600 text-white px-6 py-2 rounded-lg text-center hover:bg-primary-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

