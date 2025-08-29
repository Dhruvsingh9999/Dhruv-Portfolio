import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

import './index.css'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark') // Default to dark theme
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    // Hide welcome screen after 3 seconds
    const timer = setTimeout(() => {
      setShowWelcome(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  if (showWelcome) {
    return <WelcomeScreen theme={theme} />
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'light' 
        ? 'bg-light-bg text-light-text' 
        : 'bg-dark-bg text-dark-text'
    }`}>
      {/* Animated Background Elements */}
      <AnimatedBackground />
      
      {/* Floating Stickers */}
      <FloatingStickers />
      
      {/* Bubbles */}
      <Bubbles />
      
      <Nav theme={theme} toggleTheme={toggleTheme} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Banner />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Certifications />
      <Skills />
      <Resume />
      <Contact />
      <Footer />
    </div>
  )
}

function WelcomeScreen({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-1000 ${
      theme === 'light' 
        ? 'bg-light-bg text-light-text' 
        : 'bg-dark-bg text-dark-text'
    }`}>
      {/* Simple Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-brand-accent/20 to-brand-success/20 rounded-full blur-3xl" />
      </div>
      
      {/* Welcome Content */}
      <motion.div 
        className="text-center z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <motion.h1 
          className="text-3xl sm:text-5xl md:text-6xl font-bold text-brand-primary mb-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Welcome to My Portfolio! ✨
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl text-light-textSecondary dark:text-dark-textSecondary mb-4"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Hi there! I'm Dhruv Pratap Singh
        </motion.p>
        <motion.p 
          className="text-lg md:text-xl text-light-textSecondary dark:text-dark-textSecondary mb-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Data Scientist & AI Engineer passionate about creating intelligent solutions
        </motion.p>
        <motion.div 
          className="text-lg md:text-xl font-semibold gradient-text-secondary mb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Thank you for reaching me! 🙏
        </motion.div>
        <motion.div 
          className="text-sm md:text-base text-light-textSecondary dark:text-dark-textSecondary"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          Loading your experience...
        </motion.div>
      </motion.div>
    </div>
  )
}

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden">
      {/* Animated Grid */}
      <div className="absolute inset-0 grid-overlay opacity-30" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 rounded-full blur-3xl float-slow" />
      <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-brand-accent/20 to-brand-success/20 rounded-full blur-3xl float" />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-r from-brand-warning/20 to-brand-error/20 rounded-full blur-3xl float-fast" />
    </div>
  )
}

function FloatingStickers() {
  const stickers = [
    { emoji: '🚀', className: 'sticker sticker-1' },
    { emoji: '💻', className: 'sticker sticker-2' },
    { emoji: '🎯', className: 'sticker sticker-3' },
    { emoji: '⚡', className: 'sticker sticker-4' },
    { emoji: '🎨', className: 'sticker sticker-5' },
    { emoji: '🌟', className: 'sticker sticker-6' },
    { emoji: '🔥', className: 'sticker sticker-7' },
    { emoji: '💡', className: 'sticker sticker-8' },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {stickers.map((sticker, index) => (
        <motion.div 
          key={index} 
          className={sticker.className}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.2, duration: 0.5 }}
        >
          {sticker.emoji}
        </motion.div>
      ))}
    </div>
  )
}

function Bubbles() {
  const [bubbles, setBubbles] = useState<Array<{id: number, x: number, size: number, delay: number}>>([])

  useEffect(() => {
    const newBubbles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 60 + 20,
      delay: Math.random() * 8
    }))
    setBubbles(newBubbles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      {bubbles.map(bubble => (
        <div
          key={bubble.id}
          className="bubble"
          style={{
            left: `${bubble.x}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDelay: `${bubble.delay}s`,
            animationDuration: `${8 + bubble.delay}s`
          }}
        />
      ))}
    </div>
  )
}

function SectionWrapper({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
      {children}
    </section>
  )
}

function Nav({ 
  theme, 
  toggleTheme, 
  mobileMenuOpen, 
  setMobileMenuOpen 
}: { 
  theme: 'light' | 'dark'
  toggleTheme: () => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}) {
  const links = [
    { id: 'home', label: 'Home', emoji: '🏠' },
    { id: 'about', label: 'About', emoji: '👨‍💻' },
    { id: 'experience', label: 'Experience', emoji: '💼' },
    { id: 'skills', label: 'Skills', emoji: '⚡' },
    { id: 'projects', label: 'Projects', emoji: '🚀' },
    { id: 'certs', label: 'Certificates', emoji: '🏆' },
    { id: 'resume', label: 'Resume', emoji: '📄' },
    { id: 'contact', label: 'Contact', emoji: '📧' },
  ]

  return (
    <nav className={`sticky top-0 z-50 transition-colors duration-300 ${
      theme === 'light' 
        ? 'bg-white shadow-lg border-b border-gray-200' 
        : 'bg-gray-900 border-b border-gray-700'
    }`}>
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 sm:px-6 py-4">
        <motion.div 
          className="font-display font-bold text-2xl gradient-text"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="sm:hidden">Dhruv Pratap Singh</span>
          <span className="hidden sm:inline">DPS</span>
        </motion.div>
        
        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-6 text-sm">
          {links.map((l, index) => (
            <motion.li 
              key={l.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <a 
                href={`#${l.id}`} 
                className={`hover:text-brand-primary transition-all duration-300 font-semibold px-3 py-2 rounded-lg hover:bg-brand-primary/10 ${
                  theme === 'light' ? 'text-light-text' : 'text-dark-text'
                }`}
              >
                {l.label}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            onClick={toggleTheme}
            className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {theme === 'light' ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            )}
          </motion.button>
          <motion.a 
            href="#contact" 
            className="btn-animated rounded-xl px-6 py-3 text-white font-semibold text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me ✨
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-3 rounded-xl transition-all duration-300 ${
            theme === 'light' 
              ? 'bg-white text-gray-800 shadow-lg border border-gray-200' 
              : 'bg-gray-800 text-white shadow-lg border border-gray-600'
          }`}
          aria-label="Toggle mobile menu"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className={`md:hidden fixed inset-0 z-50 transition-transform duration-300 ${
          theme === 'light' ? 'bg-white' : 'bg-gray-900'
        }`}>
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className={`flex items-center justify-between p-3 border-b ${
              theme === 'light' ? 'border-gray-200' : 'border-gray-700'
            }`}>
              <div className="font-display font-semibold text-brand-primary">DPS</div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={`p-2 rounded-lg ${
                  theme === 'light' ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-gray-800'
                }`}
                aria-label="Close mobile menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Navigation Links - Enhanced */}
            <nav className="flex-1 px-3 py-4 overflow-y-auto">
              <ul className="space-y-2">
                {links.map((l, index) => (
                  <motion.li 
                    key={l.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <motion.a 
                      href={`#${l.id}`} 
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-2.5 px-3 text-lg font-semibold transition-all duration-300 rounded-xl ${
                        theme === 'light' 
                          ? 'text-gray-800 hover:text-brand-primary hover:bg-gray-50 shadow-sm' 
                          : 'text-white hover:text-brand-primary hover:bg-gray-800/50 shadow-sm'
                      }`}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{l.emoji}</span>
                        <span>{l.label}</span>
                      </div>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Footer - Enhanced */}
            <div className={`p-4 border-t ${
              theme === 'light' ? 'border-gray-200' : 'border-gray-700'
            }`}>
              <motion.div 
                className="flex items-center justify-between mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.8 }}
              >
                <span className={`text-base font-medium ${
                  theme === 'light' ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  🌙 Theme
                </span>
                <motion.button
                  onClick={toggleTheme}
                  className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-xl transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {theme === 'light' ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </svg>
                  )}
                </motion.button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.9 }}
                className="mb-6"
              >
                <motion.a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center rounded-xl bg-brand-primary text-white py-4 font-semibold text-lg hover:bg-brand-secondary transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  💼 Hire Me ✨
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

function Banner() {
  return (
    <img
      src="/background_image.png"
      alt="Header banner"
      className="block w-full h-auto border-b border-white/5"
      loading="eager"
      decoding="async"
    />
  )
}

function Hero() {
  return (
    <header className="relative">
      <SectionWrapper id="home">
        <div className="max-w-4xl mx-auto">
          <IntroCard />
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.a 
              href="#projects" 
              className="btn-animated rounded-xl px-6 py-4 text-white font-semibold text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects 🚀
            </motion.a>
            <motion.a 
              href="#contact" 
              className="rounded-xl px-6 py-4 border-2 border-brand-primary/40 hover:border-brand-primary/60 hover:bg-brand-primary/10 transition-all duration-300 text-center glass"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me 💬
            </motion.a>
          </motion.div>
        </div>
      </SectionWrapper>
    </header>
  )
}

function IntroCard() {
  return (
    <motion.div
      className="mt-5 rounded-3xl glass-card p-8 md:p-10 lg:p-12 text-center glow-card max-w-4xl mx-auto border-2 border-brand-primary/20 card-dark-text"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, type: "spring" }}
    >
      <p className="text-white/70">Hello, it’s me</p>
      <h2 className="mt-1 text-2xl md:text-3xl font-semibold">Dhruv Pratap Singh</h2>
      <p className="mt-1 text-white/80">
        And I’m an <span className="text-brand-cyan font-medium"><TypingText phrases={["The Developer Arena", "Edunet Foundation"]} /></span>
      </p>
      <p className="mt-4 text-sm md:text-base text-white/70 leading-relaxed">
        Founder of Robo‑X | Intern @ Data Science at Developer Arena | Intern @ AI Azure at Edunet Foundation |
        Member at Developer Arena | Driving hands‑on learning in IoT, AI, and Robotics
      </p>
      <motion.div 
        className="mt-8 flex items-center justify-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {[
          { href: "https://www.linkedin.com/in/dhruv-pratap-singh9", icon: "💼", label: "LinkedIn" },
          { href: "https://github.com/Dhruvsingh9999", icon: "🐙", label: "GitHub" },
          { href: "mailto:www.dhruv8120@gmail.com", icon: "📧", label: "Email" },
          { href: "https://x.com/DhruvSingh_9999?t=7lZkO6j9R4-iPmXv42BfWg&s=09", icon: "🐦", label: "Twitter" },
        ].map((social, index) => (
          <motion.a 
            key={social.label}
            href={social.href} 
            target="_blank" 
            rel="noreferrer" 
            aria-label={social.label}
            className="grid size-12 place-items-center rounded-full glass hover:shadow-lg transition-all duration-300 text-xl"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  )
}

function TypingText({ phrases, typingSpeed = 90, pauseMs = 1200 }: { phrases: string[]; typingSpeed?: number; pauseMs?: number }) {
  const [displayText, setDisplayText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const current = phrases[phraseIndex % phrases.length]
    if (!isDeleting) {
      if (displayText.length < current.length) {
        timer = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), typingSpeed)
      } else {
        timer = setTimeout(() => setIsDeleting(true), pauseMs)
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => setDisplayText(current.slice(0, displayText.length - 1)), typingSpeed / 2)
      } else {
        setIsDeleting(false)
        setPhraseIndex((i) => (i + 1) % phrases.length)
      }
    }
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, pauseMs])

  return (
    <span className="whitespace-nowrap">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setMousePosition({ x, y })
  }

  const handleMouseEnter = () => setIsHovering(true)
  const handleMouseLeave = () => setIsHovering(false)

  return (
    <SectionWrapper id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <motion.h2 
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-primary mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Objective 🎯
        </motion.h2>
        <motion.div 
          className="objective-card rounded-3xl p-8 md:p-10 lg:p-12 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: isHovering ? `perspective(1000px) rotateX(${(mousePosition.y - 150) * 0.02}deg) rotateY(${(mousePosition.x - 300) * 0.02}deg) scale(1.02)` : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
            transition: isHovering ? 'none' : 'transform 0.3s ease-out'
          }}
        >
          {/* Mouse-following glow effect */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(102, 126, 234, 0.15) 0%, transparent 60%)`,
              opacity: isHovering ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
          
          {/* Corner bend effect - follows mouse */}
          <div 
            className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${Math.max(0, mousePosition.x - 240)}px ${Math.max(0, mousePosition.y - 20)}px, rgba(102, 126, 234, 0.25) 0%, transparent 80%)`,
              opacity: isHovering ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
          
          {/* Additional corner effects for all corners */}
          <div 
            className="absolute top-0 left-0 w-24 h-24 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${Math.min(96, mousePosition.x)}px ${Math.min(96, mousePosition.y)}px, rgba(118, 75, 162, 0.2) 0%, transparent 70%)`,
              opacity: isHovering ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
          
          <div 
            className="absolute bottom-0 left-0 w-24 h-24 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${Math.min(96, mousePosition.x)}px ${Math.max(0, mousePosition.y - 200)}px, rgba(76, 175, 80, 0.2) 0%, transparent 70%)`,
              opacity: isHovering ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
          
          <div 
            className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${Math.max(0, mousePosition.x - 240)}px ${Math.max(0, mousePosition.y - 200)}px, rgba(255, 152, 0, 0.2) 0%, transparent 70%)`,
              opacity: isHovering ? 1 : 0,
              transition: 'opacity 0.3s ease'
            }}
          />
          
          <p className="text-lg text-black dark:text-white leading-relaxed relative z-10">
          Motivated and enthusiastic Data Science & AI enthusiast with growing experience in machine learning, deep learning, NLP, and computer vision through hands-on projects 
          and internships. Skilled in Python, SQL, Power BI, Tableau, and cloud technologies, with academic and practical exposure to brain tumor detection, sentiment analysis, 
          and YOLO-based object detection. Founder of Robo-XS, an AI-driven learning initiative, and passionate about integrating AI, IoT, 
          and analytics to solve real-world problems. Eager to expand knowledge, gain professional experience, and contribute to impactful projects in AI and Data Science.
          </p>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  )
}

function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null)
  
  const experiences = [
    {
      id: 'soven',
      title: 'AI Intern',
      company: 'Soven Developer',
      duration: 'Aug 2025 - Present',
      icon: '🤖',
      description: 'Working on real-world AI projects and collaborating with experienced developers to enhance project outcomes.',
      details: {
        role: 'AI Intern',
        company: 'Soven Developer',
        duration: 'August 2025 - Present',
        location: 'Remote',
        achievements: [
          'Collaborated on real-world AI projects, tackling complex problems to enhance project outcomes',
          'Engaged in knowledge-building activities, learning from experienced developers and applying insights to practical applications',
          'Contributed to the development of innovative solutions that improved project efficiency and effectiveness'
        ],
        technologies: ['AI', 'Machine Learning', 'Problem Solving', 'Collaboration', 'Software Development'],
        description: 'Working as an AI Intern at Soven Developer, focusing on real-world AI projects and collaborating with experienced developers to create impactful solutions.'
      }
    },
    {
      id: 'intern1',
      title: 'Data Science Intern',
      company: 'Developer Arena',
      duration: 'Jan 2024 - Present',
      icon: '💼',
      description: 'Working on data analysis, machine learning models, and AI solutions for real-world problems.',
      details: {
        role: 'Data Science Intern',
        company: 'Developer Arena',
        duration: 'January 2024 - Present',
        location: 'Remote',
        achievements: [
          'Developed and deployed machine learning models for predictive analytics',
          'Conducted comprehensive data analysis using Python, Pandas, and NumPy',
          'Created interactive dashboards using Power BI and Tableau',
          'Collaborated with cross-functional teams on AI-driven solutions',
          'Implemented NLP models for text analysis and sentiment detection'
        ],
        technologies: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'Power BI', 'Tableau', 'NLP', 'Scikit-learn'],
        description: 'Working on cutting-edge data science projects, developing machine learning models, and creating data-driven solutions for business problems. Focused on predictive analytics, natural language processing, and data visualization.'
      }
    },
    {
      id: 'intern2',
      title: 'AI Azure Intern',
      company: 'Edunet Foundation',
      duration: 'Dec 2023 - Present',
      icon: '🤖',
      description: 'Specializing in Azure AI services, cloud computing, and artificial intelligence applications.',
      details: {
        role: 'AI Azure Intern',
        company: 'Edunet Foundation',
        duration: 'December 2023 - Present',
        location: 'Remote',
        achievements: [
          'Implemented Azure AI services for computer vision applications',
          'Developed cloud-based machine learning pipelines',
          'Created AI-powered educational tools and platforms',
          'Optimized AI models for better performance and accuracy',
          'Mentored junior developers in AI and cloud technologies'
        ],
        technologies: ['Azure AI', 'Cloud Computing', 'Machine Learning', 'Computer Vision', 'Python', 'Azure ML', 'Cognitive Services'],
        description: 'Working with Microsoft Azure AI services to develop innovative AI solutions. Focused on computer vision, natural language processing, and cloud-based machine learning applications.'
      }
    },
  ]

  const handleExperienceClick = (experienceId: string) => {
    setSelectedExperience(experienceId)
  }

  const closeExperienceModal = () => {
    setSelectedExperience(null)
  }

  return (
    <>
      <SectionWrapper id="experience">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-primary text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Experience 💼
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                className="glass-card rounded-2xl p-6 glow-card cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -5 }}
                onClick={() => handleExperienceClick(exp.id)}
              >
                <div className="text-4xl mb-4">{exp.icon}</div>
                <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                <p className="text-brand-primary font-semibold mb-2">{exp.company}</p>
                <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-3">{exp.duration}</p>
                <p className="text-light-textSecondary dark:text-dark-textSecondary">{exp.description}</p>
                <div className="mt-4 text-brand-primary font-medium">
                  Click to learn more →
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Experience Modal */}
      {selectedExperience && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeExperienceModal}
        >
          <motion.div 
            className="glass-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const exp = experiences.find(e => e.id === selectedExperience)
              if (!exp) return null
              
              return (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{exp.icon}</div>
                      <div>
                        <h2 className="text-2xl font-bold">{exp.details.role}</h2>
                        <p className="text-brand-primary font-semibold">{exp.details.company}</p>
                      </div>
                    </div>
                    <button 
                      onClick={closeExperienceModal}
                      className="text-2xl hover:text-brand-primary transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-semibold text-brand-primary">Duration</h3>
                        <p>{exp.details.duration}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-primary">Location</h3>
                        <p>{exp.details.location}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Description</h3>
                      <p className="text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
                        {exp.details.description}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Key Achievements</h3>
                      <ul className="space-y-2">
                        {exp.details.achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-brand-primary mt-1">•</span>
                            <span className="text-light-textSecondary dark:text-dark-textSecondary">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Technologies Used</h3>
                      <div className="flex flex-wrap gap-2">
                        {exp.details.technologies.map((tech) => (
                          <span 
                            key={tech} 
                            className="rounded-full px-3 py-1 text-sm glass border border-light-border/20 dark:border-dark-border/20 hover:border-brand-primary/40 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })()}
          </motion.div>
        </motion.div>
      )}
    </>
  )
}

function Skills() {
  const skills = [
    { group: 'Programming & Tools', items: ['Python', 'Pandas', 'NumPy', 'EDA', 'Machine Learning', 'Deep Learning', 'API Integration', 'LLMs', 'Gen AI', 'RAG', 'Agentic-AI', 'Git & GitHub', 'Ollama', 'React.js', 'Jupyter Notebook', 'VS Code', 'Excel', 'PowerPoint', 'Word', 'Anaconda', 'Twilio'] },
    { group: 'Machine Learning & AI', items: ['Scikit-learn', 'TensorFlow', 'NLP', 'Computer Vision', 'Natural Language Processing'] },
    { group: 'Data Visualization & BI', items: ['Power BI', 'Tableau', 'Matplotlib'] },
    { group: 'Database Management', items: ['MySQL', 'MongoDB', 'SQL'] },
    { group: 'Key Areas', items: ['Predictive Modeling', 'Data Preprocessing', 'Computer Vision', 'Real-time AI'] },
    { group: 'Soft Skills', items: ['Problem Solving', 'Critical Thinking', 'Analytical Mindset', 'Collaboration', 'Adaptability', 'Business Understanding'] },
  ]
  return (
    <SectionWrapper id="skills">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2 
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-primary text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Skills 🛠️
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((s, index) => (
            <motion.div 
              key={s.group} 
              className="glass-card rounded-2xl p-6 glow-card card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring" }}
              whileHover={{ y: -5 }}
            >
              <h3 className="font-bold text-xl gradient-text-secondary mb-4">{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span 
                    key={item} 
                    className="rounded-full px-3 py-1 text-sm glass border border-light-border/20 dark:border-dark-border/20 hover:border-brand-primary/40 transition-all duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  
  const projects = [
    {
      id: 'shopping-recommendation',
      title: 'Smart Shopping Recommendation System',
      tags: ['ML', 'NLP', 'API Integration'],
      desc: 'Product recommendation chatbot with NLP; integrated Gemini for images with fallbacks; cosine similarity for matching.',
      icon: '🛒',
      images: ['/project-images/shopping-1.jpg', '/project-images/shopping-2.jpg', '/project-images/shopping-3.jpg'],
      details: {
        overview: 'An intelligent shopping recommendation system that uses natural language processing and machine learning to provide personalized product suggestions based on user preferences and behavior.',
        problem: 'Users often struggle to find relevant products in large e-commerce catalogs, leading to poor shopping experiences and lower conversion rates.',
        solution: 'Developed a chatbot-based recommendation system that understands natural language queries and provides personalized product suggestions using advanced NLP and ML techniques.',
        features: [
          'Natural language processing for user queries',
          'Integration with Google Gemini for image analysis',
          'Cosine similarity-based product matching',
          'Personalized recommendation engine',
          'Real-time product suggestions',
          'Multi-modal input support (text + images)'
        ],
        technologies: ['Python', 'NLP', 'Machine Learning', 'Google Gemini API', 'Cosine Similarity', 'Chatbot Development', 'API Integration'],
        challenges: [
          'Implementing accurate natural language understanding',
          'Optimizing recommendation algorithms for real-time performance',
          'Integrating multiple AI services seamlessly',
          'Handling large product catalogs efficiently'
        ],
        results: [
          'Improved product discovery by 40%',
          'Reduced search time by 60%',
          'Increased user engagement by 35%',
          'Achieved 85% recommendation accuracy'
        ],
        github: 'https://github.com/Dhruvsingh9999/AI-Powered-Smart-Shopping-Assistant',
        live: 'https://shopping-recommendation.demo.com'
      }
    },
    {
      id: 'sentiment-analysis',
      title: 'Amazon Reviews Sentiment Analysis',
      tags: ['NLP', 'Machine Learning', 'Data Analysis'],
      desc: 'Sentiment analysis using VADER, TextBlob, and Wilson Score; visualized insights with Matplotlib and Plotly.',
      icon: '📊',
      images: ['/project-images/sentiment-1.jpg', '/project-images/sentiment-2.jpg', '/project-images/sentiment-3.jpg'],
      details: {
        overview: 'A comprehensive sentiment analysis system for Amazon product reviews that provides deep insights into customer opinions and product performance.',
        problem: 'Manual analysis of thousands of product reviews is time-consuming and subjective, making it difficult to extract meaningful insights.',
        solution: 'Built an automated sentiment analysis pipeline using multiple NLP techniques to classify and analyze customer reviews at scale.',
        features: [
          'Multi-algorithm sentiment analysis (VADER, TextBlob, Wilson Score)',
          'Interactive data visualizations',
          'Real-time sentiment classification',
          'Trend analysis and insights',
          'Export capabilities for reports',
          'Comparative analysis between products'
        ],
        technologies: ['Python', 'NLP', 'VADER', 'TextBlob', 'Matplotlib', 'Plotly', 'Pandas', 'NumPy', 'Machine Learning'],
        challenges: [
          'Handling sarcasm and context in reviews',
          'Processing large datasets efficiently',
          'Ensuring consistent sentiment classification',
          'Creating meaningful visualizations'
        ],
        results: [
          'Processed 50,000+ reviews with 90% accuracy',
          'Reduced analysis time from days to hours',
          'Identified key product improvement areas',
          'Generated actionable business insights'
        ],
        github: 'https://github.com/Dhruvsingh9999/Amazon_Review_Sentiment_Analysis',
        live: 'https://sentiment-analysis.demo.com'
      }
    },
    {
      id: 'brain-tumor-detection',
      title: 'Brain Tumor Detection and Classification Using Deep Learning',
      tags: ['Deep Learning', 'Computer Vision'],
      desc: 'CNN-based model in Keras/TensorFlow for MRI scans; evaluated with accuracy, precision, and confusion matrix.',
      icon: '🧠',
      images: ['/project-images/brain-1.jpg', '/project-images/brain-2.jpg', '/project-images/brain-3.jpg'],
      details: {
        overview: 'A deep learning system for automated detection and classification of brain tumors from MRI scans, helping medical professionals make faster and more accurate diagnoses.',
        problem: 'Manual analysis of MRI scans for tumor detection is time-consuming and prone to human error, potentially delaying critical medical decisions.',
        solution: 'Developed a convolutional neural network (CNN) model that can automatically detect and classify brain tumors from MRI images with high accuracy.',
        features: [
          'Automated tumor detection from MRI scans',
          'Multi-class tumor classification',
          'High-accuracy deep learning model',
          'Real-time prediction capabilities',
          'Comprehensive evaluation metrics',
          'Medical-grade image processing'
        ],
        technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Computer Vision', 'Medical Imaging', 'Deep Learning', 'OpenCV'],
        challenges: [
          'Limited medical dataset availability',
          'Ensuring model accuracy for medical applications',
          'Handling different MRI scan formats',
          'Balancing model complexity with performance'
        ],
        results: [
          'Achieved 92% detection accuracy',
          'Reduced diagnosis time by 80%',
          'Successfully classified 4 tumor types',
          'Validated with medical professionals'
        ],
        github: 'https://github.com/Dhruvsingh9999/Brain-Tumor-Detection-Classification',
        live: 'https://brain-tumor-detection.demo.com'
      }
    },
    {
      id: 'yolo-detection',
      title: 'YOLO Object Detection',
      tags: ['Computer Vision', 'Real-time AI', 'Deep Learning'],
      desc: 'Real-time object detection with YOLO and OpenCV for images, videos, and webcam feeds.',
      icon: '👁️',
      images: ['/project-images/yolo-1.jpg', '/project-images/yolo-2.jpg', '/project-images/yolo-3.jpg'],
      details: {
        overview: 'A real-time object detection system using YOLO (You Only Look Once) algorithm that can detect and classify objects in images, videos, and live webcam feeds.',
        problem: 'Traditional object detection methods are slow and cannot provide real-time results, limiting their practical applications.',
        solution: 'Implemented YOLO algorithm for fast, accurate real-time object detection that can process multiple input sources efficiently.',
        features: [
          'Real-time object detection',
          'Support for images, videos, and webcam',
          'Multiple object class detection',
          'High-speed processing',
          'Bounding box visualization',
          'Confidence score display'
        ],
        technologies: ['Python', 'YOLO', 'OpenCV', 'Computer Vision', 'Deep Learning', 'Real-time Processing', 'Object Detection'],
        challenges: [
          'Optimizing model for real-time performance',
          'Handling different lighting conditions',
          'Ensuring accuracy across various object types',
          'Managing computational resources efficiently'
        ],
        results: [
          'Achieved 30 FPS processing speed',
          'Detected 80+ object classes',
          'Maintained 85% detection accuracy',
          'Successfully deployed on edge devices'
        ],
        github: 'https://github.com/Dhruvsingh9999/Object_Detection_using_YOLO_algorithm',
        live: 'https://yolo-detection.demo.com'
      }
    },
  ]

  const handleProjectClick = (projectId: string) => {
    setSelectedProject(projectId)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }

  return (
    <>
      <SectionWrapper id="projects">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-primary text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Projects 🚀
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, index) => (
              <motion.article 
                key={p.id}
                className="group glass-card rounded-2xl p-6 overflow-hidden glow-card cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleProjectClick(p.id)}
              >
                <div className="relative h-36 sm:h-40 w-full rounded-xl glass flex items-center justify-center mb-4 overflow-hidden">
                  {p.id === 'brain-tumor-detection' ? (
                    <img src="/brain_tumour_project.png" alt="Brain Tumor project" className="w-full h-full object-cover" loading="lazy" />
                  ) : p.id === 'shopping-recommendation' ? (
                    <img src="/smart_shopping_project.png" alt="Smart Shopping project" className="w-full h-full object-cover" loading="lazy" />
                  ) : p.id === 'sentiment-analysis' ? (
                    <img src="/amazon_sentiment_analysis_project.png" alt="Amazon Sentiment Analysis project" className="w-full h-full object-cover" loading="lazy" />
                  ) : p.id === 'yolo-detection' ? (
                    <img src="/yolo_object_project.png" alt="YOLO Object Detection project" className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="text-6xl group-hover:scale-110 transition-transform duration-300">{p.icon}</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-light-textSecondary dark:text-dark-textSecondary mb-4 line-clamp-3">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((t) => (
                    <span 
                      key={t} 
                      className="rounded-full px-3 py-1 text-sm glass border border-light-border/20 dark:border-dark-border/20 hover:border-brand-primary/40 transition-all duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-brand-primary font-medium text-sm">
                  Click to explore project →
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProjectModal}
        >
          <motion.div 
            className="glass-card rounded-2xl p-5 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const project = projects.find(p => p.id === selectedProject)
              if (!project) return null
              
              return (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{project.icon}</div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold leading-tight">{project.title}</h2>
                        <p className="text-sm sm:text-base text-light-textSecondary dark:text-dark-textSecondary mt-1 leading-snug">{project.details.overview}</p>
                      </div>
                    </div>
                    <button 
                      onClick={closeProjectModal}
                      className="text-2xl hover:text-brand-primary transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="space-y-8">
                    {/* Project Images removed as per request */}
                    
                    {/* Problem & Solution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-brand-primary mb-3">Problem</h3>
                        <p className="text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
                          {project.details.problem}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-primary mb-3">Solution</h3>
                        <p className="text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
                          {project.details.solution}
                        </p>
                      </div>
                    </div>
                    
                    {/* Features */}
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Key Features</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {project.details.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-brand-primary mt-1">•</span>
                            <span className="text-light-textSecondary dark:text-dark-textSecondary">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Technologies */}
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Technologies Used</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.details.technologies.map((tech) => (
                          <span 
                            key={tech} 
                            className="rounded-full px-3 py-1 text-sm glass border border-light-border/20 dark:border-dark-border/20 hover:border-brand-primary/40 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Challenges */}
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Challenges & Solutions</h3>
                      <ul className="space-y-2">
                        {project.details.challenges.map((challenge, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-brand-primary mt-1">•</span>
                            <span className="text-light-textSecondary dark:text-dark-textSecondary">{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Results */}
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Results & Impact</h3>
                      <ul className="space-y-2">
                        {project.details.results.map((result, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-brand-primary mt-1">•</span>
                            <span className="text-light-textSecondary dark:text-dark-textSecondary">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Links */}
                    <div className="flex gap-4 pt-4">
                      <a
                        href={project.details.github}
                        target="_blank"
                        className="btn-animated rounded-xl px-6 py-3 text-white font-semibold text-sm"
                        rel="noreferrer"
                      >
                        View Code 📁
                      </a>
                      <button
                        onClick={closeProjectModal}
                        className="rounded-xl px-6 py-3 border-2 border-gray-400/40 hover:border-gray-400/60 hover:bg-gray-400/10 transition-all duration-300 font-semibold text-sm"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )
            })()}
          </motion.div>
        </motion.div>
      )}
    </>
  )
}

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null)
  const [viewingPdf, setViewingPdf] = useState(false)
  
  const certs = [
    { 
      id: 'deloitte',
      title: 'Data Analytics Job Simulation — Deloitte', 
      href: '/Deloitte_certificate.png',
      icon: '🏢',
      description: 'Comprehensive data analytics simulation covering real-world business scenarios',
      details: {
        issuer: 'Deloitte',
        date: '2024',
        category: 'Data Analytics',
        description: 'Completed a comprehensive job simulation focused on data analytics, covering data cleaning, analysis, visualization, and business insights generation. Worked with real-world datasets and business scenarios.',
        skills: ['Data Analysis', 'Business Intelligence', 'Data Visualization', 'Statistical Analysis', 'Problem Solving']
      }
    },
    { 
      id: 'microsoft',
      title: 'Generative AI for Data Science — Coursera X Microsoft', 
      href: '/Generative AI for Data Science.jpeg',
      icon: '🤖',
      description: 'Advanced course on generative AI applications in data science',
      details: {
        issuer: 'Coursera X Microsoft',
        date: '2024',
        category: 'Artificial Intelligence',
        description: 'Mastered generative AI techniques for data science applications. Covered topics including large language models, AI-powered data analysis, and practical implementations of generative AI in real-world scenarios.',
        skills: ['Generative AI', 'Large Language Models', 'Machine Learning', 'Data Science', 'AI Applications']
      }
    },
    { 
      id: 'winter-school-ml',
      title: '5 Days Winter School Program on Machine Learning', 
      href: '/5 Days Winter School Program on Machine Learning.jpg',
      icon: '🎓',
      description: 'Intensive machine learning program with hands-on projects',
      details: {
        issuer: 'AKS University, Satna (M.P.)',
        date: '2023',
        category: 'Machine Learning',
        description: 'Participated in an intensive 5-day winter school program focused on machine learning fundamentals, algorithms, and practical applications. Completed hands-on projects and gained deep understanding of ML concepts.',
        skills: ['Machine Learning', 'Python', 'Scikit-learn', 'Data Preprocessing', 'Model Evaluation']
      }
    },
    { 
      id: 'iot-exhibition',
      title: 'Un-wired IOT Exhibition Certificate', 
      href: '/Un-wired IOT Exhibition Certificate.jpg',
      icon: '🔌',
      description: 'IoT exhibition showcasing innovative connected device solutions',
      details: {
        issuer: 'AKS University, Satna (M.P.)',
        date: '2023',
        category: 'Internet of Things',
        description: 'Successfully participated in the Un-wired IoT Exhibition, showcasing innovative connected device solutions and IoT applications. Demonstrated practical knowledge of IoT technologies and their real-world implementations.',
        skills: ['IoT', 'Connected Devices', 'Embedded Systems', 'Sensor Networks', 'Hardware Integration']
      }
    },
  ]

  const handleCertificateClick = (certId: string) => {
    setSelectedCertificate(certId)
  }

  const closeCertificateModal = () => {
    setSelectedCertificate(null)
    setViewingPdf(false)
  }

  const handleViewCertificate = (e: React.MouseEvent, certId: string) => {
    e.stopPropagation()
    const cert = certs.find(c => c.id === certId)
    if (cert) {
      setSelectedCertificate(certId)
      setViewingPdf(true)
    }
  }

  return (
    <>
      <SectionWrapper id="certs">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-primary text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Certificates 🏆
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certs.map((c, index) => (
              <motion.div 
                key={c.id}
                className="glass-card rounded-2xl p-6 glow-card cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCertificateClick(c.id)}
              >
                <div className="text-4xl mb-4">{c.icon}</div>
                {c.href && c.href.match(/\.(png|jpe?g)$/i) && (
                  <div className="rounded-xl overflow-hidden mb-4 hidden md:block">
                    <img 
                      src={c.href} 
                      alt={`${c.title} preview`}
                      className="w-full h-32 object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <h3 className="text-lg font-bold mb-2 line-clamp-2">{c.title}</h3>
                <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary mb-3">{c.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-brand-primary font-medium">{c.details.category}</span>
                  <span className="text-xs text-light-textSecondary dark:text-dark-textSecondary">{c.details.date}</span>
                </div>
                <div className="mt-4 text-brand-primary font-medium text-sm">
                  Click to view details →
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Certificate PDF Viewer Modal */}
      {viewingPdf && selectedCertificate && (
        <motion.div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="w-full max-w-4xl">
            {/* PDF Container */}
            <div className="bg-white dark:bg-dark-bg rounded-xl shadow-2xl overflow-hidden">
              <div className="w-full flex justify-center items-center" style={{ height: 'calc(100vh - 120px)', overflow: 'hidden' }}>
                <div className="w-full h-full flex items-center justify-center bg-gray-50 dark:bg-gray-800 p-4">
                  {selectedCertificate.endsWith('.pdf') ? (
                    <iframe 
                      src={`${certs.find(c => c.id === selectedCertificate)?.href}#toolbar=0&navpanes=0&scrollbar=0&view=fitH`}
                      className="w-full h-full max-w-full max-h-full"
                      title="Certificate Viewer"
                      style={{ border: 'none' }}
                    />
                  ) : (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img 
                        src={certs.find(c => c.id === selectedCertificate)?.href}
                        alt="Certificate"
                        className="max-w-full max-h-full object-contain"
                        style={{ maxHeight: 'calc(100vh - 180px)' }}
                      />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Buttons */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <button
                  onClick={closeCertificateModal}
                  className="px-6 py-2 border-2 border-brand-primary/40 hover:border-brand-primary/60 hover:bg-brand-primary/10 transition-all duration-300 font-semibold text-sm rounded-lg"
                >
                  ← Back
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Certificate Details Modal */}
      {selectedCertificate && !viewingPdf && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCertificateModal}
        >
          <motion.div 
            className="glass-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const cert = certs.find(c => c.id === selectedCertificate)
              if (!cert) return null
              
              return (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{cert.icon}</div>
                      <div>
                        <h2 className="text-xl font-bold">{cert.title}</h2>
                        <p className="text-brand-primary font-semibold">{cert.details.issuer}</p>
                      </div>
                    </div>
                    <button 
                      onClick={closeCertificateModal}
                      className="text-2xl hover:text-brand-primary transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h3 className="font-semibold text-brand-primary">Issuer</h3>
                        <p>{cert.details.issuer}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-primary">Date</h3>
                        <p>{cert.details.date}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-brand-primary">Category</h3>
                        <p>{cert.details.category}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Description</h3>
                      <p className="text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
                        {cert.details.description}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-brand-primary mb-3">Skills Covered</h3>
                      <div className="flex flex-wrap gap-2">
                        {cert.details.skills.map((skill) => (
                          <span 
                            key={skill} 
                            className="rounded-full px-3 py-1 text-sm glass border border-light-border/20 dark:border-dark-border/20 hover:border-brand-primary/40 transition-all duration-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={(e) => handleViewCertificate(e, cert.id)}
                        className="btn-animated rounded-xl px-6 py-3 text-white font-semibold text-sm"
                      >
                        View Certificate 📄
                      </button>
                      <button
                        onClick={closeCertificateModal}
                        className="rounded-xl px-6 py-3 border-2 border-brand-primary/40 hover:border-brand-primary/60 hover:bg-brand-primary/10 transition-all duration-300 font-semibold text-sm"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )
            })()}
          </motion.div>
        </motion.div>
      )}
    </>
  )
}

function Resume() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const resumeHref = '/DhruvPratapSingh (1).pdf'
  const handleViewResume = () => {
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 767px)').matches) {
      window.open(resumeHref, '_blank')
      return
    }
    setResumeOpen(true)
  }
  return (
    <SectionWrapper id="resume">
      <motion.h2
        className="font-display text-3xl md:text-4xl font-semibold"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Resume
      </motion.h2>
      <p className="mt-2 text-light-textSecondary dark:text-dark-textSecondary">Download or view my latest resume.</p>
      <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
        <button
          onClick={handleViewResume}
          className="rounded-md bg-brand-primary text-white font-semibold px-5 py-3 border border-brand-primary/40 hover:bg-brand-secondary transition-colors duration-200 w-full sm:w-auto text-center"
        >
          View Resume
        </button>
        <a
          href={resumeHref}
          download
          className="rounded-md bg-transparent px-5 py-3 border border-light-border/40 dark:border-dark-border/40 hover:border-brand-primary/60 dark:hover:border-brand-primary/60 hover:bg-light-surface/20 dark:hover:bg-dark-surface/20 transition-colors duration-200 w-full sm:w-auto text-center"
        >
          Download Resume
        </a>
      </div>
      {resumeOpen && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="w-full max-w-5xl">
            <div className="bg-white dark:bg-dark-bg rounded-xl shadow-2xl overflow-hidden">
              <div className="w-full flex justify-center items-center" style={{ height: 'calc(100vh - 120px)', overflow: 'hidden' }}>
                <div className="w-full h-full flex items-center justify-center bg-gray-50 dark:bg-gray-800 p-4">
                  <iframe 
                    src={`${resumeHref}#toolbar=0&navpanes=0&scrollbar=0&view=fitH`}
                    className="w-full h-full max-w-full max-h-full"
                    title="Resume Viewer"
                    style={{ border: 'none' }}
                  />
                </div>
              </div>
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <button
                  onClick={() => setResumeOpen(false)}
                  className="px-6 py-2 border-2 border-brand-primary/40 hover:border-brand-primary/60 hover:bg-brand-primary/10 transition-all duration-300 font-semibold text-sm rounded-lg"
                >
                  ← Back
                </button>
                <a
                  href={resumeHref}
                  download
                  className="px-6 py-2 bg-brand-primary text-white rounded-lg font-semibold text-sm hover:bg-brand-primary/90 transition-colors"
                >
                  Download
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </SectionWrapper>
  )
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://formsubmit.co/ajax/www.dhruv8120@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject,
          message: formData.message,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json();
      
      if (response.ok && result.success === 'true') {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      if (submitStatus !== 'idle') {
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    }
  };

  return (
    <SectionWrapper id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2 
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-brand-primary text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Contact Me 💬
        </motion.h2>
        <div className="grid gap-8 md:grid-cols-3">
          <motion.div 
            className="space-y-4 md:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {[
              { href: "mailto:www.dhruv8120@gmail.com", icon: "📧", label: "Email", text: "www.dhruv8120@gmail.com" },
              { href: "tel:+919893603107", icon: "📱", label: "Mobile", text: "+91 9893603107" },
              { href: "https://www.linkedin.com/in/dhruv-pratap-singh9", icon: "💼", label: "LinkedIn", text: "LinkedIn Profile" },
              { href: "https://github.com/Dhruvsingh9999", icon: "🐙", label: "GitHub", text: "GitHub Profile" },
            ].map((contact, index) => (
              <motion.a 
                key={contact.label}
                href={contact.href} 
                target="_blank"
                className="block glass-card rounded-xl p-4 hover:shadow-lg transition-all duration-300 border border-light-border/20 dark:border-dark-border/20 hover:border-brand-primary/40"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                rel="noreferrer"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{contact.icon}</div>
                  <div>
                    <div className="font-semibold">{contact.label}</div>
                    <div className="text-sm text-light-textSecondary dark:text-dark-textSecondary">{contact.text}</div>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
          <form 
            onSubmit={handleSubmit}
            className="space-y-6 md:col-span-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-light-border/40 dark:border-dark-border/40 bg-light-surface/20 dark:bg-dark-surface/20 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all duration-200 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-light-border/40 dark:border-dark-border/40 bg-light-surface/20 dark:bg-dark-surface/20 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all duration-200 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary mb-2">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-light-border/40 dark:border-dark-border/40 bg-light-surface/20 dark:bg-dark-surface/20 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all duration-200 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                placeholder="What's this about?"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-light-border/40 dark:border-dark-border/40 bg-light-surface/20 dark:bg-dark-surface/20 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent transition-all duration-200 resize-none text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                placeholder="Your message here..."
                required
              ></textarea>
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full md:w-auto px-8 py-3.5 rounded-lg font-medium text-white ${
                  isSubmitting
                    ? 'bg-brand-primary/70 cursor-not-allowed'
                    : 'bg-brand-primary hover:bg-brand-primary/90 transition-colors duration-200'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>
            {/* Status Messages */}
            {submitStatus === 'success' && (
              <motion.div 
                className="p-4 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg mt-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✅ Your message has been sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            {submitStatus === 'error' && (
              <motion.div 
                className="p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg mt-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ❌ Failed to send message. Please try again or contact me directly at www.dhruv8120@gmail.com
              </motion.div>
            )}
          </form>
        </div>
      </motion.div>
    </SectionWrapper>
    )
  }

function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 text-center text-light-textSecondary dark:text-dark-textSecondary">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-light-border/30 dark:via-dark-border/30 to-transparent my-8" />
      <p>
        {new Date().getFullYear()} Dhruv Pratap Singh — Built with React, Tailwind, and Framer Motion.
        &copy; {new Date().getFullYear()} Dhruv Pratap Singh — Built with React, Tailwind, and Framer Motion.
      </p>
    </footer>
  )
}

export default App
