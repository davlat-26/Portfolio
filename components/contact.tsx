'use client'

import React from "react"

import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslations } from '@/lib/translations'
import { useLanguage } from '@/lib/language-context'

export default function Contact() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState<'message' | 'order'>('message')
  const [showSuccess, setShowSuccess] = useState(false)
  const t = useTranslations(language)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  })

  const [orderData, setOrderData] = useState({
    name: '',
    phone: '',
    projectDescription: '',
    budget: '',
  })

  const handleMessageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleOrderChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setOrderData({ ...orderData, [e.target.name]: e.target.value })
  }

  const handleMessageSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'message',
          ...formData,
          language,
        }),
      })
      if (response.ok) {
        setShowSuccess(true)
        setFormData({ name: '', phone: '', message: '' })
        setTimeout(() => setShowSuccess(false), 3000)
      }
    } catch (error) {
      console.log('[v0] Message error:', error)
    }
  }

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...orderData,
          language,
          status: 'pending',
        }),
      })
      if (response.ok) {
        setShowSuccess(true)
        setOrderData({ name: '', phone: '', projectDescription: '', budget: '' })
        setTimeout(() => setShowSuccess(false), 3000)
      }
    } catch (error) {
      console.log('[v0] Order error:', error)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {t.contact.title}
          </h2>
          <p className="text-foreground/60 text-lg">{t.contact.location}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          <div className="md:col-span-1 space-y-6">
            <div className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group cursor-pointer animate-slide-up">
              <Mail className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform group-hover:animate-bounce" />
              <p className="text-foreground/60 text-sm mb-2">{t.contact.email}</p>
              <p className="text-foreground font-semibold break-all">davlatmannonov02@gmail.com</p>
            </div>

            <div className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group cursor-pointer animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <MapPin className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform group-hover:animate-bounce" />
              <p className="text-foreground font-semibold">{t.contact.location}</p>
            </div>

            <div className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group cursor-pointer animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Phone className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform group-hover:animate-bounce" />
              <p className="text-foreground/60 text-sm mb-2">{t.contact.phone}</p>
              <p className="text-foreground font-semibold">+998 95 315 51 28</p>
            </div>
          </div>

          {/* Forms */}
          <div className="md:col-span-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-border">
              <button
                onClick={() => setActiveTab('message')}
                className={`px-4 py-3 font-semibold transition-all duration-300 border-b-2 ${
                  activeTab === 'message'
                    ? 'text-accent border-accent'
                    : 'text-foreground/60 border-transparent hover:text-foreground'
                }`}
              >
                {t.contact.message}
              </button>
              <button
                onClick={() => setActiveTab('order')}
                className={`px-4 py-3 font-semibold transition-all duration-300 border-b-2 ${
                  activeTab === 'order'
                    ? 'text-accent border-accent'
                    : 'text-foreground/60 border-transparent hover:text-foreground'
                }`}
              >
                {t.contact.placeOrder}
              </button>
            </div>

            {showSuccess && (
              <div className="mb-4 p-4 rounded-lg bg-accent/20 text-accent border border-accent/50 animate-slide-down">
                {t.contact.orderSuccess}
              </div>
            )}

            {/* Message Form */}
            {activeTab === 'message' && (
              <form onSubmit={handleMessageSubmit} className="space-y-4">
                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.fullName}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleMessageChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.phone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleMessageChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="+998..."
                  />
                </div>

                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleMessageChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none transition-all"
                    placeholder="Your message..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 animate-pulse-glow transition-all"
                >
                  {t.contact.send}
                </Button>
              </form>
            )}

            {/* Order Form */}
            {activeTab === 'order' && (
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.fullName}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={orderData.name}
                    onChange={handleOrderChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.phone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={orderData.phone}
                    onChange={handleOrderChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="+998..."
                  />
                </div>

                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.projectDescription}
                  </label>
                  <textarea
                    name="projectDescription"
                    value={orderData.projectDescription}
                    onChange={handleOrderChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none transition-all"
                    placeholder="Describe your project..."
                  />
                </div>

                <div>
                  <label className="block text-foreground text-sm font-medium mb-2">
                    {t.contact.budget}
                  </label>
                  <input
                    type="number"
                    name="budget"
                    value={orderData.budget}
                    onChange={handleOrderChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="1000"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 animate-pulse-glow transition-all"
                >
                  {t.contact.placeOrder}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
