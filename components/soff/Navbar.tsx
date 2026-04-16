'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Bosh sahifa', id: 'hero' },
    { label: 'Qanday ishlaydi', id: 'how-it-works' },
    { label: 'Kimlar uchun', id: 'creator-types' },
    { label: 'Savol-javoblar', id: 'faq' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100 // offset tolerance for navbar

      let currentActive = 'hero'
      for (const item of navItems) {
        const element = document.getElementById(item.id)
        if (element && element.offsetTop <= scrollPosition) {
          currentActive = item.id
        }
      }
      setActiveSection(currentActive)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Trigger on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false) // Close mobile menu if open

    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for navbar height
        behavior: 'smooth'
      })
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-[60] bg-[#0B0B0F]/95 backdrop-blur-md border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center gap-2">
              <Image
                src="/logo1.png"
                alt="Soff.uz"
                width={120}
                height={40}
                className="h-8 md:h-10 w-auto object-contain"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-sm transition-colors relative ${activeSection === item.id ? 'text-white font-medium' : 'text-gray-400 hover:text-white'
                  }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#05a44f] rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center gap-4">

            {/* Buttons */}
            <button
              onClick={() => window.location.href = 'https://creator.soff.uz/auth/register'}
              className="px-6 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 transition-colors rounded-lg border border-white/20"
            >
              Ro'yxatdan o'tish
            </button>
            <button
              onClick={() => window.location.href = 'https://creator.soff.uz/auth/login'}
              className="px-6 py-2 text-sm font-semibold text-white bg-[#05a44f] hover:bg-[#05a44f]/90 transition-colors rounded-lg"
            >
              Kirish
            </button>
          </div>

          {/* Mobile Right Side (Lang + Menu) */}
          <div className="flex items-center gap-4 md:hidden">

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0B0B0F] pt-20 px-4 pb-24 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`text-2xl font-semibold transition-colors border-b border-gray-800 pb-4 ${activeSection === item.id ? 'text-[#05a44f]' : 'text-white'
                    }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-12">
              <button
                onClick={() => {
                  window.location.href = 'https://creator.soff.uz/auth/register'
                  setIsMobileMenuOpen(false)
                }}
                className="w-full text-center py-4 text-base font-semibold text-white bg-white/10 rounded-xl"
              >
                Ro'yxatdan o'tish
              </button>
              <button
                onClick={() => {
                  window.location.href = 'https://creator.soff.uz/auth/login'
                  setIsMobileMenuOpen(false)
                }}
                className="w-full text-center py-4 text-base font-semibold text-white bg-[#05a44f] rounded-xl"
              >
                Kirish
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
