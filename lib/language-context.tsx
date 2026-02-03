'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'en' | 'ru' | 'uz'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('uz')
  const [isInitialized, setIsInitialized] = useState(false)

  React.useEffect(() => {
    const saved = localStorage.getItem('preferred-language') as Language | null
    if (saved) {
      setLanguage(saved)
    }
    setIsInitialized(true)
  }, [])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
