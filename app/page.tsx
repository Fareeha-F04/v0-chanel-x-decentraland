"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Menu, X, Wallet, Moon, Sun, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [walletConnected, setWalletConnected] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroSlides = [
    {
      title: "Eternal Elegance,\nInfinite Expression",
      subtitle: "Double Vie",
      description:
        "Chanel's timeless elegance meets digital innovation. Own iconic designs across both physical and virtual realities.",
      image: "/elegant-chanel-fashion-model-in-metaverse-digital-.jpg",
    },
    {
      title: "The Little Black Dress\nNow Exists Everywhere You Do",
      subtitle: "Phygital Fashion",
      description:
        "Chanel's signature elements transcend physical limitations. Digital pieces paired with exclusive physical twins.",
      image: "/chanel-tweed-jacket-digital-and-physical-side-by-s.jpg",
    },
    {
      title: "Own the Runway,\nWalk Both Worlds",
      subtitle: "Democratized Exclusivity",
      description: "Making Chanel accessible to digital natives while maintaining ultra-premium positioning.",
      image: "/chanel-physical-and-digital-fashion-twin-luxury-ha.jpg",
    },
    {
      title: "Where Craftsmanship\nMeets Code",
      subtitle: "100+ Years of Heritage",
      description: "Same ateliers, same standards, new canvas. Chanel elegance transcends reality.",
      image: "/chanel-digital-wearable-nft-fashion-metaverse-avat.jpg",
    },
  ]

  useEffect(() => {
    // Check system preference on mount
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setDarkMode(isDark)
    if (isDark) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(timer)
  }, [heroSlides.length])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  const handleConnectWallet = () => {
    setWalletConnected(!walletConnected)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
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
            <div className="flex items-center gap-3">
              <img src="/chanel-logo.png" alt="Chanel" className="h-8 w-auto dark:invert" />
              <span className="text-xs opacity-40">×</span>
              <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-6 w-auto rounded-sm" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#collection" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Collection
              </a>
              <a href="#phygital" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Phygital
              </a>
              <a href="#sustainability" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Sustainability
              </a>
              <a href="#boutique" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                Boutique
              </a>
              <button
                onClick={toggleDarkMode}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <Button
                variant={walletConnected ? "secondary" : "default"}
                size="sm"
                onClick={handleConnectWallet}
                className="gap-2"
              >
                <Wallet className="w-4 h-4" />
                {walletConnected ? "Connected" : "Connect"}
              </Button>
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
              <a href="#collection" className="block text-sm tracking-wide">
                Collection
              </a>
              <a href="#phygital" className="block text-sm tracking-wide">
                Phygital
              </a>
              <a href="#sustainability" className="block text-sm tracking-wide">
                Sustainability
              </a>
              <a href="#boutique" className="block text-sm tracking-wide">
                Boutique
              </a>
              <Button
                variant={walletConnected ? "secondary" : "default"}
                size="sm"
                onClick={handleConnectWallet}
                className="w-full gap-2"
              >
                <Wallet className="w-4 h-4" />
                {walletConnected ? "Connected" : "Connect Wallet"}
              </Button>
            </div>
          </div>
        )}
      </nav>

      <section className="relative h-screen overflow-hidden">
        {/* Slides */}
        <div className="relative h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center justify-center px-6 lg:px-8">
                <div className="max-w-5xl mx-auto text-center space-y-8 text-white">
                  <div className="space-y-6">
                    <p className="text-xs tracking-[0.3em] uppercase opacity-80 animate-fade-in">{slide.subtitle}</p>
                    <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-balance whitespace-pre-line animate-fade-in-up">
                      {slide.title}
                    </h1>
                  </div>
                  <p className="text-lg md:text-xl opacity-90 leading-relaxed max-w-3xl mx-auto text-pretty animate-fade-in-up-delay">
                    {slide.description}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up-delay-2">
                    <Button size="lg" className="min-w-[200px] bg-white text-black hover:bg-white/90">
                      Explore Collection
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="min-w-[200px] border-white/30 text-white hover:bg-white/10 bg-transparent"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>

              {/* Chanel Logo Overlay */}
              <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-sm p-4 rounded-sm">
                <img src="/chanel-logo.png" alt="Chanel" className="h-10 md:h-12 w-auto invert" />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all text-white"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all text-white"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all rounded-full ${
                index === currentSlide ? "w-8 h-2 bg-white" : "w-2 h-2 bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Key Message */}
      <section className="py-20 px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl leading-relaxed text-balance">
            "The little black dress now exists everywhere you do"
          </p>
        </div>
      </section>

      {/* Phygital Concept */}
      <section id="phygital" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                Own the Runway, Walk Both Worlds
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight">
                Where Craftsmanship Meets Code
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Chanel's signature elements—tweed, pearls, camellia, quilting—rendered in both faithful and
                  fantastical interpretations across digital and physical realities.
                </p>
                <p>
                  Each piece features NFT authentication certificates embedded via NFC chips, ensuring verifiable
                  provenance.
                </p>
              </div>
            </div>
            <div className="aspect-square bg-muted relative overflow-hidden rounded-sm">
              <img
                src="/chanel-tweed-jacket-digital-and-physical-side-by-s.jpg"
                alt="Phygital Concept"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Tiers */}
      <section id="collection" className="py-24 px-6 lg:px-8 bg-accent/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Democratized Exclusivity</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl">The Collection</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Digital Wearables */}
            <Card className="p-8 space-y-6 bg-card hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-muted relative overflow-hidden rounded-sm">
                <img
                  src="/chanel-digital-wearable-nft-fashion-metaverse-avat.jpg"
                  alt="Digital Wearables"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">Digital Wearables</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Exclusive digital fashion for your Decentraland avatar. Own iconic Chanel designs in the metaverse.
                </p>
                <Button className="w-full">View Collection</Button>
              </div>
            </Card>

            {/* Phygital Pairs */}
            <Card className="p-8 space-y-6 bg-primary text-primary-foreground hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-primary-foreground/10 relative overflow-hidden rounded-sm">
                <img
                  src="/chanel-physical-and-digital-fashion-twin-luxury-ha.jpg"
                  alt="Phygital Pairs"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-primary-foreground/20 text-xs tracking-wider rounded-sm">
                  SIGNATURE
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">Phygital Pairs</h3>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">
                  Digital NFT paired with exclusive physical piece. Same ateliers, same standards, new canvas.
                </p>
                <Button variant="secondary" className="w-full">
                  View Collection
                </Button>
              </div>
            </Card>

            {/* Limited Editions */}
            <Card className="p-8 space-y-6 bg-card hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-muted relative overflow-hidden rounded-sm">
                <img
                  src="/chanel-limited-edition-haute-couture-luxury-fashio.jpg"
                  alt="Limited Editions"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">Limited Editions</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ultra-exclusive drops. Never more than 2,000 of any design. Verifiable scarcity.
                </p>
                <Button className="w-full">View Collection</Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-square bg-muted relative overflow-hidden rounded-sm order-2 md:order-1">
              <img
                src="/luxury-nft-authentication-certificate-chanel-digit.jpg"
                alt="NFT Authentication"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                Your Digital Identity Deserves Couture
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight">
                Proof of Taste
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                NFT ownership grants exclusive access to Decentraland events, future drops, and Paris Fashion Week
                virtual viewing. Your collection tells your story.
              </p>
              <div className="pt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary mt-2 rounded-full" />
                  <p className="text-sm">Exclusive event access</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary mt-2 rounded-full" />
                  <p className="text-sm">Priority for future drops</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-primary mt-2 rounded-full" />
                  <p className="text-sm">Virtual Fashion Week viewing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section id="sustainability" className="py-24 px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Luxury That Doesn't Cost the Earth</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight">
            Sustainable Innovation
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Digital-first fashion reduces overproduction. Purchase digital first, claim physical within 12 months.
            Made-to-order pieces eliminate waste.
          </p>
          <div className="grid sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2">
              <p className="text-4xl font-[family-name:var(--font-playfair)]">100%</p>
              <p className="text-sm text-muted-foreground">Carbon-neutral</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-[family-name:var(--font-playfair)]">0</p>
              <p className="text-sm text-muted-foreground">Waste</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-[family-name:var(--font-playfair)]">∞</p>
              <p className="text-sm text-muted-foreground">Longevity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Boutique CTA */}
      <section id="boutique" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Card className="p-12 md:p-16 bg-primary text-primary-foreground text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-8 right-8 opacity-20">
              <img src="/chanel-logo.png" alt="Chanel" className="h-20 w-auto invert" />
            </div>
            <div className="absolute bottom-8 left-8 opacity-20">
              <img src="/decentraland-logo.jpg" alt="Decentraland" className="h-16 w-auto rounded-sm" />
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight relative z-10">
              Visit Our Virtual Boutique
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed relative z-10">
              Experience the collection in Decentraland's Fashion Street District.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 relative z-10">
              <Link href="/waitlist">
                <Button size="lg" variant="secondary" className="min-w-[200px]">
                  Enter Decentraland
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="min-w-[200px] border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                Get Coordinates
              </Button>
            </div>
          </Card>
        </div>
      </section>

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
                  <a href="#collection" className="hover:text-foreground transition-colors">
                    Digital Wearables
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-foreground transition-colors">
                    Phygital Pairs
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-foreground transition-colors">
                    Limited Editions
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#phygital" className="hover:text-foreground transition-colors">
                    Phygital Concept
                  </a>
                </li>
                <li>
                  <a href="#sustainability" className="hover:text-foreground transition-colors">
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#boutique" className="hover:text-foreground transition-colors">
                    Virtual Boutique
                  </a>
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
