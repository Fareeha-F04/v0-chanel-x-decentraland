"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Menu, X, Moon, Sun, ExternalLink, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function WaitlistPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    walletAddress: "",
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setDarkMode(isDark)
    if (isDark) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log("Form submitted:", formData)
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a
              href="https://www.chanel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img src="/chanel-logo.png" alt="Chanel" className="h-5 w-auto dark:invert" />
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="opacity-50">×</span>
            <a
              href="https://decentraland.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-5 w-auto rounded-sm" />
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="hidden sm:block text-[10px] tracking-wider opacity-70">PHYGITAL LUXURY EXPERIENCE</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <ArrowLeft className="w-5 h-5" />
              <img src="/chanel-logo.png" alt="Chanel" className="h-8 w-auto dark:invert" />
              <span className="text-xs opacity-40">×</span>
              <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-6 w-auto rounded-sm" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Link href="/#collection" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Collection
              </Link>
              <Link href="/#phygital" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Phygital
              </Link>
              <Link
                href="/#sustainability"
                className="text-sm tracking-wide hover:text-muted-foreground transition-colors"
              >
                Sustainability
              </Link>
              <Link href="/#boutique" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Boutique
              </Link>
              <button
                onClick={toggleDarkMode}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-6 py-6 space-y-4">
              <Link href="/#collection" className="block text-sm tracking-wide">
                Collection
              </Link>
              <Link href="/#phygital" className="block text-sm tracking-wide">
                Phygital
              </Link>
              <Link href="/#sustainability" className="block text-sm tracking-wide">
                Sustainability
              </Link>
              <Link href="/#boutique" className="block text-sm tracking-wide">
                Boutique
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 lg:px-8 py-24">
        <div className="max-w-2xl mx-auto w-full">
          {!submitted ? (
            <Card className="p-8 md:p-12 space-y-8">
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <img src="/chanel-logo.png" alt="Chanel" className="h-10 w-auto dark:invert" />
                  <span className="text-xs opacity-40">×</span>
                  <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-8 w-auto rounded-sm" />
                </div>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Join the Waitlist</p>
                <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl leading-tight">
                  Be the First to Know
                </h1>
                <p className="text-muted-foreground leading-relaxed">
                  Enter your details to receive exclusive updates about the Chanel × Decentraland collaboration launch.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">
                      First Name *
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="h-12"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">
                      Last Name *
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="h-12"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="walletAddress" className="text-sm font-medium">
                    Wallet Address (Optional)
                  </label>
                  <Input
                    id="walletAddress"
                    name="walletAddress"
                    type="text"
                    value={formData.walletAddress}
                    onChange={handleChange}
                    className="h-12"
                    placeholder="0x..."
                  />
                  <p className="text-xs text-muted-foreground">
                    Provide your wallet address for priority access to the collection.
                  </p>
                </div>

                <Button type="submit" size="lg" className="w-full h-12">
                  Join Waitlist
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By joining, you agree to receive updates about the Chanel × Decentraland collaboration.
                </p>
              </form>
            </Card>
          ) : (
            <Card className="p-8 md:p-12 text-center space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <img src="/chanel-logo.png" alt="Chanel" className="h-10 w-auto dark:invert" />
                  <span className="text-xs opacity-40">×</span>
                  <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-8 w-auto rounded-sm" />
                </div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <svg
                    className="w-8 h-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl leading-tight">
                  Welcome to the Future
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
                  Thank you for joining the waitlist. You'll be among the first to know when the Chanel × Decentraland
                  collaboration launches.
                </p>
              </div>
              <div className="pt-4">
                <Link href="/">
                  <Button size="lg" variant="outline" className="min-w-[200px] bg-transparent">
                    Return Home
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Additional Info */}
          <div className="mt-12 text-center space-y-6">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">What to Expect</p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-playfair)] text-xl">Early Access</p>
                <p className="text-sm text-muted-foreground">Priority access to the collection before public launch</p>
              </div>
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-playfair)] text-xl">Exclusive Updates</p>
                <p className="text-sm text-muted-foreground">Behind-the-scenes content and launch details</p>
              </div>
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-playfair)] text-xl">Special Offers</p>
                <p className="text-sm text-muted-foreground">Exclusive pricing for waitlist members</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="/chanel-logo.png" alt="Chanel" className="h-6 w-auto dark:invert" />
                <span className="text-xs opacity-40">×</span>
                <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-5 w-auto rounded-sm" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">Eternal Elegance, Infinite Expression</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">Collection</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#collection" className="hover:text-foreground transition-colors">
                    Digital Wearables
                  </Link>
                </li>
                <li>
                  <Link href="/#collection" className="hover:text-foreground transition-colors">
                    Phygital Pairs
                  </Link>
                </li>
                <li>
                  <Link href="/#collection" className="hover:text-foreground transition-colors">
                    Limited Editions
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#phygital" className="hover:text-foreground transition-colors">
                    Phygital Concept
                  </Link>
                </li>
                <li>
                  <Link href="/#sustainability" className="hover:text-foreground transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="/#boutique" className="hover:text-foreground transition-colors">
                    Virtual Boutique
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">Connect</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://instagram.com/chanelxdecentraland"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/chanelxdcl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Discord
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              © 2025 CHANEL × Decentraland. First luxury maison to offer authenticated phygital pairs.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
