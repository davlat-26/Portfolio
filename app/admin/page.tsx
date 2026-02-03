'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslations } from '@/lib/translations'
import { useLanguage } from '@/lib/language-context'

const ADMIN_PASSWORD = 'davlat123'

export default function AdminPage() {
  const router = useRouter()
  const { language, setLanguage } = useLanguage()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const t = useTranslations(language)

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders()
    }
  }, [isLoggedIn])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/orders')
      const data = await response.json()
      if (data.success) {
        setOrders(data.orders)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    }
    setLoading(false)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true)
      setPassword('')
    } else {
      alert('Invalid password')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setPassword('')
    setOrders([])
  }

  const markAsCompleted = async (orderId: string) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: orderId, status: 'completed' }),
      })
      const data = await response.json()
      if (data.success) {
        setOrders(orders.map(o => o.id === orderId ? data.order : o))
      }
    } catch (error) {
      console.error('Error updating order:', error)
    }
  }

  // Login Screen
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-background to-secondary/20 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="p-8 rounded-2xl bg-secondary/50 border border-border">
            <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
              {t.admin.login}
            </h1>
            <p className="text-foreground/60 text-center mb-8">CodeNest Admin</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-foreground text-sm font-medium mb-2">
                  {t.admin.password}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="Enter password"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 animate-pulse-glow"
              >
                {t.admin.loginBtn}
              </Button>
            </form>

            <div className="flex gap-2 justify-center mt-6 border-t border-border pt-6">
              {(['en', 'ru', 'uz'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                    language === lang
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground/60 hover:text-foreground'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    )
  }

  // Admin Dashboard
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {(['en', 'ru', 'uz'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-all ${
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
              onClick={handleLogout}
              className="bg-destructive hover:bg-destructive/90 text-white flex items-center gap-2"
            >
              <LogOut size={18} />
              {t.admin.logout}
            </Button>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">{t.admin.orders}</h2>
          <p className="text-foreground/60">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-foreground/60">Loading...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="p-8 rounded-xl bg-secondary/50 border border-border text-center">
            <p className="text-foreground/60">{t.admin.noOrders}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-6 rounded-xl bg-secondary/50 border border-border hover:border-accent/50 transition-all"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
                  <div>
                    <p className="text-foreground/60 text-sm font-medium">{t.admin.name}</p>
                    <p className="text-foreground font-semibold">{order.name}</p>
                  </div>
                  <div>
                    <p className="text-foreground/60 text-sm font-medium">{t.admin.phone}</p>
                    <p className="text-foreground font-semibold">{order.phone}</p>
                  </div>
                  <div>
                    <p className="text-foreground/60 text-sm font-medium">{t.admin.project}</p>
                    <p className="text-foreground font-semibold truncate">
                      {order.projectDescription.substring(0, 30)}...
                    </p>
                  </div>
                  <div>
                    <p className="text-foreground/60 text-sm font-medium">{t.admin.budget}</p>
                    <p className="text-foreground font-semibold">${order.budget}</p>
                  </div>
                  <div>
                    <p className="text-foreground/60 text-sm font-medium">{t.admin.status}</p>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === 'completed'
                            ? 'bg-accent/20 text-accent'
                            : 'bg-yellow-500/20 text-yellow-500'
                        }`}
                      >
                        {order.status === 'completed' ? t.admin.completed : t.admin.pending}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Full Description */}
                <div className="mb-4 p-4 rounded-lg bg-background/50 border border-border">
                  <p className="text-foreground/60 text-sm font-medium mb-2">{t.admin.project} Description:</p>
                  <p className="text-foreground text-sm leading-relaxed">{order.projectDescription}</p>
                </div>

                {/* Action Button */}
                {order.status !== 'completed' && (
                  <Button
                    onClick={() => markAsCompleted(order.id)}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground flex items-center gap-2"
                  >
                    <CheckCircle size={18} />
                    {t.admin.mark}
                  </Button>
                )}
                {order.status === 'completed' && (
                  <div className="text-accent font-semibold flex items-center gap-2">
                    <CheckCircle size={18} />
                    {t.admin.completed}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
