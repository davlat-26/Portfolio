'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Github, Mail, Send } from 'lucide-react'
import Link from 'next/link'
import { useTranslations } from '@/lib/translations'
import { useLanguage } from '@/lib/language-context'

export default function Hero() {
  const { language } = useLanguage()
  const t = useTranslations(language)
  return (
    <section
      id="intro"
      className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {t.hero.greeting}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                  {t.hero.name}
                </span>
              </h1>
              <p className="text-xl text-foreground/70 font-medium">
                {t.hero.title}
              </p>
            </div>

            <p className="text-foreground/60 text-lg leading-relaxed max-w-lg">
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold animate-pulse-glow"
                asChild
              >
                <a href="#about" className="inline-flex items-center gap-2">
                  {t.hero.aboutBtn}
                  <ArrowRight size={20} />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary text-foreground bg-transparent"
                asChild
              >
                <a href="#contact">{t.hero.contactBtn}</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <span className="text-foreground/60 text-sm">Ijtimoiy tarmoqlar:</span>
              <div className="flex gap-3">
                <Link
                  href="https://github.com/davlat-26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center text-foreground/70 hover:text-accent-foreground"
                >
                  <Github size={20} />
                </Link>
                <Link
                  href="https://t.me/davlatbe_26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center text-foreground/70 hover:text-accent-foreground"
                >
                  <Send size={20} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side - Code Logo */}
          <div className="flex items-center justify-center animate-float">
            <div className="relative">
              {/* Animated Background Circles */}
              <div className="absolute inset-0 w-40 h-40 sm:w-56 sm:h-56 md:w-80 md:h-80 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute inset-8 sm:inset-12 w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 bg-gradient-to-br from-accent/30 to-primary/30 rounded-full blur-2xl animate-pulse animation-delay-1000" />
              
              {/* Main Code Logo */}
              <div className="relative w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 flex items-center justify-center">
                <div className="text-4xl sm:text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent animate-gradient font-mono">
                  {'</>'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
