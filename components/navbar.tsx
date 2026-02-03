'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslations } from '@/lib/translations'
import { useLanguage } from '@/lib/language-context'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const t = useTranslations(language)

  const navItems = [
    { href: '#intro', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50 animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-accent group-hover:shadow-lg group-hover:shadow-accent/50 transition-all duration-300 flex-shrink-0">
              <Image
                src="/profile.jpg"
                alt="Davlat"
                fill
                className="object-cover"
              />
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">
              CodeNest
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-foreground/70 hover:text-accent transition-colors duration-300 font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Language Switcher & Admin */}
          <div className="hidden md:flex items-center gap-3 ml-4">
            <div className="flex items-center gap-2">
              {(['en', 'ru', 'uz'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-all duration-300 ${
                    language === lang
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground/60 hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="h-6 w-px bg-border/50" />
            <Button
              size="sm"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              asChild
            >
              <a href="/admin">{t.nav.admin}</a>
            </Button>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              asChild
            >
              <a href="#contact">{language === 'uz' ? 'Bog\'lanish' : 'Контакт'}</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground/70 hover:text-accent transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-foreground/70 hover:text-accent hover:bg-secondary rounded transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 px-4 py-2">
              {(['en', 'ru', 'uz'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang)
                    setIsOpen(false)
                  }}
                  className={`flex-1 px-3 py-1 rounded text-sm font-medium transition-all ${
                    language === lang
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <Button
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              asChild
            >
              <a href="/admin" onClick={() => setIsOpen(false)}>
                {t.nav.admin}
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
