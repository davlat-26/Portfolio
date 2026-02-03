'use client'

import Link from 'next/link'
import { Github, Send, Heart, Mail } from 'lucide-react'
import { useTranslations } from '@/lib/translations'
import { useLanguage } from '@/lib/language-context'

export default function Footer() {
  const { language } = useLanguage()
  const t = useTranslations(language)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary/30 border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center text-foreground font-bold font-mono group-hover:shadow-lg group-hover:shadow-accent/50 transition-all duration-300">
                &lt;/&gt;
              </div>
              <span className="font-bold text-lg text-foreground">
                CodeNest
              </span>
            </Link>
            <p className="text-foreground/60 text-sm leading-relaxed max-w-sm">
              Professional web developer, zamonaviy texnologiyalar bilan chiroyli va funktsional veb-saytlarni yarataman.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Menu</h4>
            <div className="space-y-3">
              {[
                { name: t.nav.about, href: '#about' },
                { name: t.nav.contact, href: '#contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground/60 hover:text-accent transition-colors duration-300 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex flex-col gap-3">
              <Link
                href="https://github.com/davlat-26"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors duration-300 text-sm w-fit"
              >
                <Github size={16} />
                GitHub
              </Link>
              <Link
                href="https://t.me/davlatbe_26"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground/60 hover:text-accent transition-all duration-300 text-sm w-fit hover:scale-110"
              >
                <Send size={16} />
                Telegram
              </Link>
              <a
                href="tel:+998953155128"
                className="inline-flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors duration-300 text-sm w-fit"
              >
                <Mail size={16} />
                +998953155128
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-foreground/60 text-sm">
            © {currentYear} CodeNest. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-foreground/60 text-sm flex items-center gap-1">
            Ishlab chiqilgan <Heart size={14} className="text-accent" /> bilan Davlat tomonidan
          </p>
        </div>
      </div>
    </footer>
  )
}
