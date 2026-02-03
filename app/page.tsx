import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import About from '@/components/about'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import LanguageSelector from '@/components/language-selector'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <LanguageSelector />
      <Navbar />
      <Hero />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
