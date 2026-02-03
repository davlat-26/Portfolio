'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/language-context'
import { Button } from '@/components/ui/button'

export default function LanguageSelector() {
  const { setLanguage } = useLanguage()
  const [isVisible, setIsVisible] = useState(true)

  const languages = [
    { code: 'uz', name: 'Ўзбек', flag: '🇺🇿' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
  ]

  const handleSelectLanguage = (lang: 'uz' | 'ru' | 'en') => {
    setLanguage(lang)
    localStorage.setItem('preferred-language', lang)
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-secondary/50 border border-border rounded-2xl p-8 sm:p-12 max-w-md w-full animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-center">
          CodeNest
        </h1>
        <p className="text-foreground/60 text-center mb-8">
          Select your language
        </p>

        <div className="space-y-3">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              onClick={() => handleSelectLanguage(lang.code as 'uz' | 'ru' | 'en')}
              className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-lg"
            >
              <span>{lang.flag}</span>
              {lang.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
