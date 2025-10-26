"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Menu, X, Wallet, Moon, Sun, ExternalLink, Globe, CheckCircle2, ArrowLeft } from "lucide-react"
import Link from "next/link"

const translations = {
  en: {
    nav: {
      collection: "Collection",
      phygital: "Phygital",
      sustainability: "Sustainability",
      boutique: "Boutique",
      connect: "Connect",
    },
    hero: {
      title: "Connect Your\nDigital Identity",
      subtitle: "Wallet Connection",
      description: "Link your Web3 wallet to access exclusive Chanel x Decentraland experiences.",
    },
    form: {
      title: "Enter Wallet Details",
      walletAddress: "Wallet Address",
      walletAddressPlaceholder: "0x...",
      walletType: "Wallet Type",
      walletTypePlaceholder: "Select your wallet",
      email: "Email",
      emailPlaceholder: "your@email.com",
      username: "Decentraland Username",
      usernamePlaceholder: "Your username",
      connect: "Connect Wallet",
      connecting: "Connecting...",
    },
    success: {
      title: "Wallet Connected Successfully",
      description: "You now have access to exclusive Chanel x Decentraland experiences.",
      explore: "Explore Collection",
      dashboard: "View Dashboard",
    },
    benefits: {
      title: "What You'll Get",
      items: [
        {
          title: "Exclusive Access",
          description: "Priority access to limited edition drops and virtual events.",
        },
        {
          title: "NFT Authentication",
          description: "Verify ownership of your phygital Chanel pieces.",
        },
        {
          title: "Virtual Boutique",
          description: "Shop exclusive items in Decentraland's Fashion Street District.",
        },
      ],
    },
    walletTypes: ["MetaMask", "Coinbase Wallet", "WalletConnect", "Phantom", "Trust Wallet", "Other"],
    footer: {
      tagline: "Eternal Elegance, Infinite Expression",
      copyright: "© 2025 CHANEL × Decentraland. First luxury maison to offer authenticated phygital pairs.",
    },
  },
  fr: {
    nav: {
      collection: "Collection",
      phygital: "Phygital",
      sustainability: "Durabilité",
      boutique: "Boutique",
      connect: "Connecter",
    },
    hero: {
      title: "Connectez Votre\nIdentité Numérique",
      subtitle: "Connexion du Portefeuille",
      description: "Liez votre portefeuille Web3 pour accéder aux expériences exclusives Chanel x Decentraland.",
    },
    form: {
      title: "Entrez les Détails du Portefeuille",
      walletAddress: "Adresse du Portefeuille",
      walletAddressPlaceholder: "0x...",
      walletType: "Type de Portefeuille",
      walletTypePlaceholder: "Sélectionnez votre portefeuille",
      email: "Email",
      emailPlaceholder: "votre@email.com",
      username: "Nom d'utilisateur Decentraland",
      usernamePlaceholder: "Votre nom d'utilisateur",
      connect: "Connecter le Portefeuille",
      connecting: "Connexion...",
    },
    success: {
      title: "Portefeuille Connecté avec Succès",
      description: "Vous avez maintenant accès aux expériences exclusives Chanel x Decentraland.",
      explore: "Explorer la Collection",
      dashboard: "Voir le Tableau de Bord",
    },
    benefits: {
      title: "Ce Que Vous Obtiendrez",
      items: [
        {
          title: "Accès Exclusif",
          description: "Accès prioritaire aux drops en édition limitée et aux événements virtuels.",
        },
        {
          title: "Authentification NFT",
          description: "Vérifiez la propriété de vos pièces Chanel phygitales.",
        },
        {
          title: "Boutique Virtuelle",
          description: "Achetez des articles exclusifs dans le Fashion Street District de Decentraland.",
        },
      ],
    },
    walletTypes: ["MetaMask", "Coinbase Wallet", "WalletConnect", "Phantom", "Trust Wallet", "Autre"],
    footer: {
      tagline: "Élégance Éternelle, Expression Infinie",
      copyright: "© 2025 CHANEL × Decentraland. Première maison de luxe à offrir des paires phygitales authentifiées.",
    },
  },
}

export default function ConnectWallet() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isConnecting, setIsConnecting] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [formData, setFormData] = useState({
    walletAddress: "",
    walletType: "",
    email: "",
    username: "",
  })

  const t = translations[language]

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedDarkMode = localStorage.getItem("chanel-darkMode")
      const isDark = savedDarkMode
        ? savedDarkMode === "true"
        : window.matchMedia("(prefers-color-scheme: dark)").matches
      setDarkMode(isDark)
      if (isDark) {
        document.documentElement.classList.add("dark")
      }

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsConnecting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsConnecting(false)
    setIsConnected(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
            {/* Updated Link with Back Arrow */}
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

        {/* Mobile Menu */}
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

      {/* Hero Section */}
      <section className="relative py-20 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/chanel-wallet-connection-hero.jpg"
            alt=""
            className="w-full h-full object-cover"
            width={1920}
            height={600}
            loading="eager"
            fetchPriority="high"
            aria-hidden="true"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/luxury-digital-wallet-blockchain-connection.jpg"
            }}
          />
        </div>
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{t.hero.subtitle}</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl leading-[1.1] whitespace-pre-line">
            {t.hero.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">{t.hero.description}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <Card className="p-8 md:p-10 space-y-8">
              {!isConnected ? (
                <>
                  <div className="space-y-2">
                    <h2 className="font-[family-name:var(--font-playfair)] text-3xl">{t.form.title}</h2>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="walletAddress">{t.form.walletAddress}</Label>
                      <Input
                        id="walletAddress"
                        name="walletAddress"
                        type="text"
                        placeholder={t.form.walletAddressPlaceholder}
                        value={formData.walletAddress}
                        onChange={handleInputChange}
                        required
                        className="font-mono text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="walletType">{t.form.walletType}</Label>
                      <select
                        id="walletType"
                        name="walletType"
                        value={formData.walletType}
                        onChange={handleInputChange}
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">{t.form.walletTypePlaceholder}</option>
                        {t.walletTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t.form.email}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={t.form.emailPlaceholder}
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username">{t.form.username}</Label>
                      <Input
                        id="username"
                        name="username"
                        type="text"
                        placeholder={t.form.usernamePlaceholder}
                        value={formData.username}
                        onChange={handleInputChange}
                      />
                    </div>
                    <Button type="submit" className="w-full gap-2" disabled={isConnecting}>
                      <Wallet className="w-4 h-4" />
                      {isConnecting ? t.form.connecting : t.form.connect}
                    </Button>
                  </form>
                </>
              ) : (
                <div className="text-center space-y-6 py-8">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-[family-name:var(--font-playfair)] text-3xl">{t.success.title}</h2>
                    <p className="text-muted-foreground">{t.success.description}</p>
                  </div>
                  <div className="flex flex-col gap-3 pt-4">
                    <Link href="/">
                      <Button className="w-full">{t.success.explore}</Button>
                    </Link>
                    <Button variant="outline" className="w-full bg-transparent">
                      {t.success.dashboard}
                    </Button>
                  </div>
                </div>
              )}
            </Card>

            {/* Benefits */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">{t.benefits.title}</h3>
              </div>
              <div className="space-y-6">
                {t.benefits.items.map((benefit, index) => {
                  const benefitImages = [
                    "/chanel-exclusive-vip-access.jpg",
                    "/chanel-nft-authentication-certificate.jpg",
                    "/chanel-virtual-boutique-decentraland.jpg",
                  ]
                  const benefitImageQueries = [
                    "luxury VIP exclusive access golden ticket",
                    "NFT authentication certificate blockchain verification",
                    "virtual boutique metaverse fashion store",
                  ]

                  return (
                    <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={benefitImages[index] || "/placeholder.svg"}
                          alt={benefit.title}
                          className="w-full h-full object-cover"
                          width={600}
                          height={400}
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = `/placeholder.svg?height=400&width=600&query=${benefitImageQueries[index]}`
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                      </div>
                      <div className="p-6 space-y-3">
                        <div
                          className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Wallet className="w-5 h-5 text-primary" />
                        </div>
                        <h4 className="font-[family-name:var(--font-playfair)] text-xl">{benefit.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 lg:px-8 mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex items-center gap-3">
              <img src="/chanel-logo.png" alt="Chanel" className="h-6 w-auto dark:invert" />
              <span className="text-xs opacity-40">×</span>
              <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-5 w-auto rounded-sm" />
            </div>
            <p className="text-xs text-muted-foreground">{t.footer.tagline}</p>
            <p className="text-xs text-muted-foreground">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
