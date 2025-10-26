"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Menu, X, Moon, Sun, ExternalLink, ArrowLeft, Globe } from "lucide-react"
import Link from "next/link"

const translations = {
  en: {
    nav: {
      collection: "Collection",
      phygital: "Phygital",
      sustainability: "Sustainability",
      boutique: "Boutique",
    },
    header: {
      subtitle: "Join the Waitlist",
      title: "Be the First to Know",
      description:
        "Enter your details to receive exclusive updates about the Chanel × Decentraland collaboration launch.",
    },
    form: {
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email Address",
      wallet: "Wallet Address (Optional)",
      walletHelp: "Provide your wallet address for priority access to the collection.",
      submit: "Join Waitlist",
      disclaimer: "By joining, you agree to receive updates about the Chanel × Decentraland collaboration.",
    },
    success: {
      title: "Welcome to the Future",
      description:
        "Thank you for joining the waitlist. You'll be among the first to know when the Chanel × Decentraland collaboration launches.",
      return: "Return Home",
    },
    benefits: {
      title: "What to Expect",
      early: {
        title: "Early Access",
        description: "Priority access to the collection before public launch",
      },
      updates: {
        title: "Exclusive Updates",
        description: "Behind-the-scenes content and launch details",
      },
      offers: {
        title: "Special Offers",
        description: "Exclusive pricing for waitlist members",
      },
    },
    footer: {
      tagline: "Eternal Elegance, Infinite Expression",
      collection: "Collection",
      about: "About",
      connect: "Connect",
      copyright: "© 2025 CHANEL × Decentraland. First luxury maison to offer authenticated phygital pairs.",
    },
  },
  fr: {
    nav: {
      collection: "Collection",
      phygital: "Phygital",
      sustainability: "Durabilité",
      boutique: "Boutique",
    },
    header: {
      subtitle: "Rejoindre la Liste d'Attente",
      title: "Soyez les Premiers Informés",
      description:
        "Entrez vos coordonnées pour recevoir des mises à jour exclusives sur le lancement de la collaboration Chanel × Decentraland.",
    },
    form: {
      firstName: "Prénom",
      lastName: "Nom",
      email: "Adresse Email",
      wallet: "Adresse Wallet (Optionnel)",
      walletHelp: "Fournissez votre adresse wallet pour un accès prioritaire à la collection.",
      submit: "Rejoindre la Liste",
      disclaimer:
        "En vous inscrivant, vous acceptez de recevoir des mises à jour sur la collaboration Chanel × Decentraland.",
    },
    success: {
      title: "Bienvenue dans le Futur",
      description:
        "Merci d'avoir rejoint la liste d'attente. Vous serez parmi les premiers informés du lancement de la collaboration Chanel × Decentraland.",
      return: "Retour à l'Accueil",
    },
    benefits: {
      title: "À Quoi S'Attendre",
      early: {
        title: "Accès Anticipé",
        description: "Accès prioritaire à la collection avant le lancement public",
      },
      updates: {
        title: "Mises à Jour Exclusives",
        description: "Contenu en coulisses et détails du lancement",
      },
      offers: {
        title: "Offres Spéciales",
        description: "Tarifs exclusifs pour les membres de la liste d'attente",
      },
    },
    footer: {
      tagline: "Élégance Éternelle, Expression Infinie",
      collection: "Collection",
      about: "À Propos",
      connect: "Connecter",
      copyright: "© 2025 CHANEL × Decentraland. Première maison de luxe à offrir des paires phygitales authentifiées.",
    },
  },
}

export default function WaitlistPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    walletAddress: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const t = translations[language]

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    const alt = img.alt || "placeholder"
    img.src = `/placeholder.svg?height=400&width=400&query=${encodeURIComponent(alt)}`
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Load dark mode preference
      const savedDarkMode = localStorage.getItem("chanel-darkMode")
      const isDark = savedDarkMode
        ? savedDarkMode === "true"
        : window.matchMedia("(prefers-color-scheme: dark)").matches
      setDarkMode(isDark)
      if (isDark) {
        document.documentElement.classList.add("dark")
      }

      // Load language preference
      const savedLanguage = localStorage.getItem("chanel-language")
      if (savedLanguage === "en" || savedLanguage === "fr") {
        setLanguage(savedLanguage)
      }
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    document.documentElement.classList.toggle("dark")
    if (typeof window !== "undefined") {
      localStorage.setItem("chanel-darkMode", String(newDarkMode))
    }
  }

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "fr" : "en"
    setLanguage(newLanguage)
    if (typeof window !== "undefined") {
      localStorage.setItem("chanel-language", newLanguage)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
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
            <Link
              href="/"
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              aria-label="Back to home"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              <img src="/chanel-logo.png" alt="Chanel" className="h-8 w-auto dark:invert" width={80} height={32} />
              <span className="text-xs opacity-40" aria-hidden="true">
                ×
              </span>
              <img
                src="/decentraland-logo.jpg"
                alt="Decentraland"
                className="h-6 w-auto rounded-sm"
                width={60}
                height={24}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Link href="/#collection" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                {t.nav.collection}
              </Link>
              <Link href="/#phygital" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                {t.nav.phygital}
              </Link>
              <Link
                href="/#sustainability"
                className="text-sm tracking-wide hover:text-muted-foreground transition-colors"
              >
                {t.nav.sustainability}
              </Link>
              <Link href="/#boutique" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                {t.nav.boutique}
              </Link>
              <button
                onClick={toggleLanguage}
                className="p-2 hover:bg-accent rounded-md transition-colors flex items-center gap-1.5"
                aria-label={`Switch to ${language === "en" ? "French" : "English"}`}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-medium">{language.toUpperCase()}</span>
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
              >
                {darkMode ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleLanguage}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label={`Switch to ${language === "en" ? "French" : "English"}`}
              >
                <Globe className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Moon className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-6 py-6 space-y-4">
              <Link href="/#collection" className="block text-sm tracking-wide">
                {t.nav.collection}
              </Link>
              <Link href="/#phygital" className="block text-sm tracking-wide">
                {t.nav.phygital}
              </Link>
              <Link href="/#sustainability" className="block text-sm tracking-wide">
                {t.nav.sustainability}
              </Link>
              <Link href="/#boutique" className="block text-sm tracking-wide">
                {t.nav.boutique}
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
              <div className="absolute inset-0 opacity-5 rounded-lg overflow-hidden">
                <img
                  src="/chanel-digital-avatar-luxury-fashion.jpg"
                  alt="Luxury digital fashion background"
                  className="w-full h-full object-cover"
                  width={800}
                  height={600}
                  loading="lazy"
                  onError={handleImageError}
                  aria-hidden="true"
                />
              </div>
              {/* Header */}
              <div className="text-center space-y-4 relative z-10">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <img
                    src="/chanel-logo.png"
                    alt="Chanel"
                    className="h-10 w-auto dark:invert"
                    width={100}
                    height={40}
                  />
                  <span className="text-xs opacity-40" aria-hidden="true">
                    ×
                  </span>
                  <img
                    src="/decentraland-logo.jpg"
                    alt="Decentraland"
                    className="h-8 w-auto rounded-sm"
                    width={80}
                    height={32}
                  />
                </div>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{t.header.subtitle}</p>
                <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl leading-tight">
                  {t.header.title}
                </h1>
                <p className="text-muted-foreground leading-relaxed">{t.header.description}</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">
                      {t.form.firstName} *
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">
                      {t.form.lastName} *
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {t.form.email} *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="walletAddress" className="text-sm font-medium">
                    {t.form.wallet}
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
                  <p className="text-xs text-muted-foreground">{t.form.walletHelp}</p>
                </div>

                <Button type="submit" size="lg" className="w-full h-12">
                  {t.form.submit}
                </Button>

                <p className="text-xs text-muted-foreground text-center">{t.form.disclaimer}</p>
              </form>
            </Card>
          ) : (
            <Card className="p-8 md:p-12 text-center space-y-8">
              <div className="absolute inset-0 opacity-5 rounded-lg overflow-hidden">
                <img
                  src="/chanel-nft-collection-display.jpg"
                  alt="NFT collection display"
                  className="w-full h-full object-cover"
                  width={800}
                  height={600}
                  loading="lazy"
                  onError={handleImageError}
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <img
                    src="/chanel-logo.png"
                    alt="Chanel"
                    className="h-10 w-auto dark:invert"
                    width={100}
                    height={40}
                  />
                  <span className="text-xs opacity-40" aria-hidden="true">
                    ×
                  </span>
                  <img
                    src="/decentraland-logo.jpg"
                    alt="Decentraland"
                    className="h-8 w-auto rounded-sm"
                    width={80}
                    height={32}
                  />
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
                  {t.success.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">{t.success.description}</p>
              </div>
              <div className="pt-4 relative z-10">
                <Link href="/">
                  <Button size="lg" variant="outline" className="min-w-[200px] bg-transparent">
                    {t.success.return}
                  </Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Additional Info */}
          <div className="mt-12 text-center space-y-6">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{t.benefits.title}</p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="aspect-square bg-muted rounded-sm overflow-hidden mb-3">
                  <img
                    src="/chanel-vip-access-card.jpg"
                    alt="Early Access VIP card"
                    className="w-full h-full object-cover"
                    width={400}
                    height={400}
                    loading="lazy"
                    onError={handleImageError}
                  />
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-xl">{t.benefits.early.title}</p>
                <p className="text-sm text-muted-foreground">{t.benefits.early.description}</p>
              </div>
              <div className="space-y-3">
                <div className="aspect-square bg-muted rounded-sm overflow-hidden mb-3">
                  <img
                    src="/chanel-behind-scenes-atelier.jpg"
                    alt="Behind the scenes atelier"
                    className="w-full h-full object-cover"
                    width={400}
                    height={400}
                    loading="lazy"
                    onError={handleImageError}
                  />
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-xl">{t.benefits.updates.title}</p>
                <p className="text-sm text-muted-foreground">{t.benefits.updates.description}</p>
              </div>
              <div className="space-y-3">
                <div className="aspect-square bg-muted rounded-sm overflow-hidden mb-3">
                  <img
                    src="/chanel-exclusive-member-benefits.jpg"
                    alt="Exclusive member benefits"
                    className="w-full h-full object-cover"
                    width={400}
                    height={400}
                    loading="lazy"
                    onError={handleImageError}
                  />
                </div>
                <p className="font-[family-name:var(--font-playfair)] text-xl">{t.benefits.offers.title}</p>
                <p className="text-sm text-muted-foreground">{t.benefits.offers.description}</p>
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
                <img src="/chanel-logo.png" alt="Chanel" className="h-6 w-auto dark:invert" width={60} height={24} />
                <span className="text-xs opacity-40">×</span>
                <img
                  src="/decentraland-logo.jpg"
                  alt="Decentraland"
                  className="h-5 w-auto rounded-sm"
                  width={50}
                  height={20}
                />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.footer.tagline}</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">{t.footer.collection}</h3>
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
              <h3 className="text-sm font-medium tracking-wide">{t.footer.about}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#phygital" className="hover:text-foreground transition-colors">
                    {t.nav.phygital}
                  </Link>
                </li>
                <li>
                  <Link href="/#sustainability" className="hover:text-foreground transition-colors">
                    {t.nav.sustainability}
                  </Link>
                </li>
                <li>
                  <Link href="/#boutique" className="hover:text-foreground transition-colors">
                    {t.nav.boutique}
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">{t.footer.connect}</h3>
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
            <p className="text-xs text-muted-foreground">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
