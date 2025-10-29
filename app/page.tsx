"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Menu,
  X,
  Wallet,
  Moon,
  Sun,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Globe,
} from "lucide-react";
import Link from "next/link";

const translations = {
  en: {
    nav: {
      collection: "Collection",
      phygital: "Phygital",
      sustainability: "Sustainability",
      boutique: "Boutique",
      connect: "Connect",
      connected: "Connected",
    },
    hero: {
      slides: [
        {
          title: "Eternal Elegance,\nInfinite Expression",
          subtitle: "Collection",
          description: "Chanel's timeless elegance meets digital innovation.",
        },
        {
          title: "The Little Black Dress\nNow Exists Everywhere",
          subtitle: "Phygital Fashion",
          description: "Iconic designs across physical and virtual realities.",
        },
        {
          title: "Own the Runway,\nWalk Both Worlds",
          subtitle: "Democratized Exclusivity",
          description: "Ultra-premium positioning for digital natives.",
        },
        {
          title: "Where Craftsmanship\nMeets Code",
          subtitle: "100+ Years of Heritage",
          description: "Same ateliers, same standards, new canvas.",
        },
      ],
      explore: "Explore Collection",
      learn: "Learn More",
    },
    quote: "The little black dress now exists everywhere you do",
    phygital: {
      subtitle: "Own the Runway, Walk Both Worlds",
      title: "Where Craftsmanship\nMeets Code",
      description:
        "Chanel's signature elements rendered across digital and physical realities with NFT authentication.",
    },
    collection: {
      subtitle: "Democratized Exclusivity",
      title: "The Collection",
      digital: {
        title: "Digital Wearables",
        description: "Exclusive digital fashion for your Decentraland avatar.",
      },
      phygital: {
        title: "Phygital Pairs",
        description: "Digital NFT paired with exclusive physical piece.",
        badge: "SIGNATURE",
      },
      limited: {
        title: "Limited Editions",
        description: "Ultra-exclusive drops. Never more than 2,000 pieces.",
      },
      view: "View Collection",
    },
    proof: {
      subtitle: "Your Digital Identity Deserves Couture",
      title: "Proof of Taste",
      description:
        "NFT ownership grants exclusive access to events, drops, and Fashion Week viewing.",
      benefits: [
        "Exclusive event access",
        "Priority for future drops",
        "Virtual Fashion Week viewing",
      ],
    },
    sustainability: {
      subtitle: "Luxury That Doesn't Cost the Earth",
      title: "Sustainable Innovation",
      description:
        "Digital-first fashion reduces overproduction. Made-to-order pieces eliminate waste.",
      stats: {
        carbon: "Carbon-neutral",
        waste: "Waste",
        longevity: "Longevity",
      },
    },
    boutique: {
      title: "Visit Our Virtual Boutique",
      description:
        "Experience the collection in Decentraland's Fashion Street District.",
      enter: "Join Waitlist",
      coordinates: "Get Coordinates",
    },
    footer: {
      tagline: "Eternal Elegance, Infinite Expression",
      collection: "Collection",
      about: "About",
      connect: "Connect",
      copyright:
        "© 2025 CHANEL × Decentraland. First luxury maison to offer authenticated phygital pairs.",
    },
  },
  fr: {
    nav: {
      collection: "Collection",
      phygital: "Phygital",
      sustainability: "Durabilité",
      boutique: "Boutique",
      connect: "Connecter",
      connected: "Connecté",
    },
    hero: {
      slides: [
        {
          title: "Élégance Éternelle,\nExpression Infinie",
          subtitle: "Collection",
          description:
            "L'élégance intemporelle de Chanel rencontre l'innovation numérique.",
        },
        {
          title: "La Petite Robe Noire\nExiste Partout",
          subtitle: "Phygital Fashion",
          description:
            "Designs iconiques à travers les réalités physiques et virtuelles.",
        },
        {
          title: "Possédez le Podium,\nMarchez Dans Deux Mondes",
          subtitle: "Exclusivité Démocratisée",
          description:
            "Positionnement ultra-premium pour les natifs du numérique.",
        },
        {
          title: "Où l'Artisanat\nRencontre le Code",
          subtitle: "100+ Ans d'Héritage",
          description: "Mêmes ateliers, mêmes standards, nouvelle toile.",
        },
      ],
      explore: "Explorer la Collection",
      learn: "En Savoir Plus",
    },
    quote: "La petite robe noire existe maintenant partout où vous êtes",
    phygital: {
      subtitle: "Possédez le Podium, Marchez Dans Deux Mondes",
      title: "Où l'Artisanat\nRencontre le Code",
      description:
        "Les éléments signature de Chanel rendus à travers les réalités numériques et physiques avec authentification NFT.",
    },
    collection: {
      subtitle: "Exclusivité Démocratisée",
      title: "La Collection",
      digital: {
        title: "Vêtements Numériques",
        description: "Mode numérique exclusive pour votre avatar Decentraland.",
      },
      phygital: {
        title: "Paires Phygitales",
        description: "NFT numérique associé à une pièce physique exclusive.",
        badge: "SIGNATURE",
      },
      limited: {
        title: "Éditions Limitées",
        description: "Drops ultra-exclusifs. Jamais plus de 2 000 pièces.",
      },
      view: "Voir la Collection",
    },
    proof: {
      subtitle: "Votre Identité Numérique Mérite la Haute Couture",
      title: "Preuve de Goût",
      description:
        "La propriété NFT donne accès exclusif aux événements, drops et Fashion Week.",
      benefits: [
        "Accès exclusif aux événements",
        "Priorité pour les futurs drops",
        "Visionnage virtuel de la Fashion Week",
      ],
    },
    sustainability: {
      subtitle: "Le Luxe Qui Ne Coûte Pas la Terre",
      title: "Innovation Durable",
      description:
        "La mode numérique d'abord réduit la surproduction. Les pièces sur mesure éliminent le gaspillage.",
      stats: {
        carbon: "Neutre en carbone",
        waste: "Déchets",
        longevity: "Longévité",
      },
    },
    boutique: {
      title: "Visitez Notre Boutique Virtuelle",
      description:
        "Découvrez la collection dans le Fashion Street District de Decentraland.",
      enter: "Rejoignez la Liste d'Attente",
      coordinates: "Obtenir les Coordonnées",
    },
    footer: {
      tagline: "Élégance Éternelle, Expression Infinie",
      collection: "Collection",
      about: "À Propos",
      connect: "Connecter",
      copyright:
        "© 2025 CHANEL × Decentraland. Première maison de luxe à offrir des paires phygitales authentifiées.",
    },
  },
};

function CollectionSlideshow({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-square bg-muted overflow-hidden rounded-sm group">
      {images.map((image, index) => (
        <img
          key={index}
          src={image || "/placeholder.svg"}
          alt={`${alt} ${index + 1}`}
          width={600}
          height={600}
          loading={index === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all ${index === currentIndex ? "w-6 bg-white" : "w-1 bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [language, setLanguage] = useState<"en" | "fr">("en");
  const [mounted, setMounted] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isHoveringTop, setIsHoveringTop] = useState(false);

  const t = translations[language];

  const collectionImages = {
    digital: [
      "/chanel-black-tweed-jacket-3d-digital-fashion-nft.jpg",
      "/chanel-digital-tweed-jacket-nft.jpg",
      "/chanel-quilted-handbag-digital-3d-metaverse-fashio.jpg",
    ],
    phygital: [
      "/chanel-suit-phygital-nfc-chip.jpg",
      "/holographic-pearl-necklace-digital-fashion.jpg",
      "/chanel-pearl-jewelry-phygital.jpg",
    ],
    limited: [
      "/chanel-evening-wear-luxury-nft.jpg",
      "/chanel-decentraland-collaboration-fashion-show.jpg",
      "/luxury-fashion-metaverse-chanel.jpg",
    ],
  };

  const heroSlides = t.hero.slides.map((slide, index) => ({
    ...slide,
    image: [
      "/chanel-evening-wear-luxury-nft.jpg",
      "/chanel-metaverse-boutique-interior.jpg",
      "/chanel-decentraland-collaboration-fashion-show.jpg",
      "/luxury-fashion-metaverse-chanel.jpg",
    ][index],
  }));

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      // Load dark mode preference
      const savedDarkMode = localStorage.getItem("chanel-darkMode");
      const isDark = savedDarkMode
        ? savedDarkMode === "true"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      setDarkMode(isDark);
      if (isDark) {
        document.documentElement.classList.add("dark");
      }

      // Load language preference
      const savedLanguage = localStorage.getItem("chanel-language");
      if (savedLanguage === "en" || savedLanguage === "fr") {
        setLanguage(savedLanguage);
      }
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        // Always show nav at top of page
        setShowNav(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide nav unless hovering
        if (!isHoveringTop) {
          setShowNav(false);
        }
      } else {
        // Scrolling up - show nav
        setShowNav(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted, lastScrollY, isHoveringTop]);

  useEffect(() => {
    if (!mounted) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Show nav if cursor is within 100px of top
      if (e.clientY < 100) {
        setIsHoveringTop(true);
        setShowNav(true);
      } else {
        setIsHoveringTop(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mounted]);

  const toggleDarkMode = () => {
    if (typeof window !== "undefined") {
      const newDarkMode = !darkMode;
      setDarkMode(newDarkMode);
      document.documentElement.classList.toggle("dark");
      localStorage.setItem("chanel-darkMode", String(newDarkMode));
    }
  };

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "fr" : "en";
    setLanguage(newLanguage);
    if (typeof window !== "undefined") {
      localStorage.setItem("chanel-language", newLanguage);
    }
  };

  const handleConnectWallet = () => {
    setWalletConnected(!walletConnected);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length,
    );
  };

  useEffect(() => {
    if (!mounted) return;

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Auto-advance every 5 seconds

    return () => clearInterval(slideInterval);
  }, [mounted, heroSlides.length]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <img
            src="/chanel-logo.png"
            alt="Chanel"
            className="h-12 w-auto mx-auto dark:invert"
            width={120}
            height={48}
          />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 pt-16">
      <div className="bg-primary text-primary-foreground py-2 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a
              href="https://www.chanel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              aria-label="Visit Chanel website"
            >
              <img
                src="/chanel-logo.png"
                alt="Chanel"
                className="h-5 w-auto dark:invert"
                width={60}
                height={20}
              />
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <span className="opacity-50" aria-hidden="true">
              ×
            </span>
            <a
              href="https://decentraland.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              aria-label="Visit Decentraland website"
            >
              <img
                src="/decentraland-logo.jpg"
                alt="Decentraland"
                className="h-5 w-auto rounded-sm"
                width={60}
                height={20}
              />
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <div className="hidden sm:block text-[10px] tracking-wider opacity-70">
            PHYGITAL LUXURY EXPERIENCE
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={`sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border transition-transform duration-300 ${
          showNav ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <img
                src="/chanel-logo.png"
                alt="Chanel"
                className="h-8 w-auto dark:invert"
                width={80}
                height={32}
              />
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
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <a
                href="#collection"
                className="text-sm tracking-wide hover:text-muted-foreground transition-colors"
              >
                {t.nav.collection}
              </a>
              <a
                href="#phygital"
                className="text-sm tracking-wide hover:text-muted-foreground transition-colors"
              >
                {t.nav.phygital}
              </a>
              <a
                href="#sustainability"
                className="text-sm tracking-wide hover:text-muted-foreground transition-colors"
              >
                {t.nav.sustainability}
              </a>
              <a
                href="#boutique"
                className="text-sm tracking-wide hover:text-muted-foreground transition-colors"
              >
                {t.nav.boutique}
              </a>
              <button
                onClick={toggleLanguage}
                className="p-2 hover:bg-accent rounded-md transition-colors flex items-center gap-1.5"
                aria-label={`Switch to ${language === "en" ? "French" : "English"}`}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-medium">
                  {language.toUpperCase()}
                </span>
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
              <Link href="/connect-wallet">
                <Button
                  variant="default"
                  size="sm"
                  className="gap-2"
                  aria-label="Connect wallet"
                >
                  <Wallet className="w-4 h-4" aria-hidden="true" />
                  {t.nav.connect}
                </Button>
              </Link>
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
              <a href="#collection" className="block text-sm tracking-wide">
                {t.nav.collection}
              </a>
              <a href="#phygital" className="block text-sm tracking-wide">
                {t.nav.phygital}
              </a>
              <a href="#sustainability" className="block text-sm tracking-wide">
                {t.nav.sustainability}
              </a>
              <a href="#boutique" className="block text-sm tracking-wide">
                {t.nav.boutique}
              </a>
              <Link href="/connect-wallet" className="w-full">
                <Button variant="default" size="sm" className="w-full gap-2">
                  <Wallet className="w-4 h-4" aria-hidden="true" />
                  {t.nav.connect}
                </Button>
              </Link>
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
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  width={1920}
                  height={1080}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center justify-center px-6 lg:px-8">
                <div className="max-w-5xl mx-auto text-center space-y-8 text-white">
                  <div className="space-y-6">
                    <p className="text-xs tracking-[0.3em] uppercase opacity-80 animate-fade-in">
                      {slide.subtitle}
                    </p>
                    <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-balance whitespace-pre-line animate-fade-in-up">
                      {slide.title}
                    </h1>
                  </div>
                  <p className="text-lg md:text-xl opacity-90 leading-relaxed max-w-3xl mx-auto text-pretty animate-fade-in-up-delay">
                    {slide.description}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <a href="#collection">
                      <Button
                        size="lg"
                        className="min-w-[200px] bg-white text-black hover:bg-white/90 hover:shadow-[0_8px_30px_rgb(255,255,255,0.4)] transition-all duration-300"
                      >
                        {t.hero.explore}
                      </Button>
                    </a>
                    <a href="#proof">
                      <Button
                        size="lg"
                        variant="outline"
                        className="min-w-[200px] border-white/30 text-white hover:bg-white/10 bg-transparent hover:shadow-[0_8px_30px_rgb(255,255,255,0.3)] transition-all duration-300"
                      >
                        {t.hero.learn}
                      </Button>
                    </a>
                  </div>
                </div>
              </div>

              {/* Chanel Logo Overlay */}
              <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-sm p-4 rounded-sm">
                <img
                  src="/chanel-logo.png"
                  alt="Chanel"
                  className="h-10 md:h-12 w-auto invert"
                  width={120}
                  height={48}
                />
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
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all text-white"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </section>

      {/* Key Message */}
      <section className="py-20 px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl leading-relaxed text-balance">
            "{t.quote}"
          </p>
        </div>
      </section>

      {/* Phygital Concept */}
      <section id="phygital" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                {t.phygital.subtitle}
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight whitespace-pre-line">
                {t.phygital.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t.phygital.description}
              </p>
            </div>
            <div className="aspect-square bg-muted relative overflow-hidden rounded-sm">
              <img
                src="/chanel-suit-phygital-nfc-chip.jpg"
                alt="Phygital Concept"
                className="w-full h-full object-cover"
                width={600}
                height={600}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Tiers */}
      <section id="collection" className="py-24 px-6 lg:px-8 bg-accent/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
              {t.collection.subtitle}
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl">
              {t.collection.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Digital Wearables */}
            <Card className="p-8 space-y-6 bg-card hover:shadow-lg transition-shadow">
              <CollectionSlideshow
                images={collectionImages.digital}
                alt="Digital Wearables"
              />
              <div className="space-y-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">
                  {t.collection.digital.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.collection.digital.description}
                </p>
                <Button className="w-full">{t.collection.view}</Button>
              </div>
            </Card>

            {/* Phygital Pairs */}
            <Card className="p-8 space-y-6 bg-primary text-primary-foreground hover:shadow-lg transition-shadow">
              <CollectionSlideshow
                images={collectionImages.phygital}
                alt="Phygital Pairs"
              />
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-primary-foreground/20 text-xs tracking-wider rounded-sm">
                  {t.collection.phygital.badge}
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">
                  {t.collection.phygital.title}
                </h3>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">
                  {t.collection.phygital.description}
                </p>
                <Button variant="secondary" className="w-full">
                  {t.collection.view}
                </Button>
              </div>
            </Card>

            {/* Limited Editions */}
            <Card className="p-8 space-y-6 bg-card hover:shadow-lg transition-shadow">
              <CollectionSlideshow
                images={collectionImages.limited}
                alt="Limited Editions"
              />
              <div className="space-y-4">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">
                  {t.collection.limited.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.collection.limited.description}
                </p>
                <Button className="w-full">{t.collection.view}</Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Proof of Taste */}
      <section id="proof" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-square bg-muted relative overflow-hidden rounded-sm order-2 md:order-1">
              <img
                src="/luxury-nft-authentication-certificate-chanel-digit.jpg"
                alt="NFT Authentication Certificate"
                className="w-full h-full object-cover"
                width={600}
                height={600}
                loading="lazy"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
                {t.proof.subtitle}
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight">
                {t.proof.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t.proof.description}
              </p>
              <div className="pt-4 space-y-3">
                {t.proof.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary mt-2 rounded-full" />
                    <p className="text-sm">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section
        id="sustainability"
        className="py-24 px-6 lg:px-8 bg-secondary/50"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
            {t.sustainability.subtitle}
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight">
            {t.sustainability.title}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t.sustainability.description}
          </p>
          <div className="grid sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2">
              <p className="text-4xl font-[family-name:var(--font-playfair)]">
                100%
              </p>
              <p className="text-sm text-muted-foreground">
                {t.sustainability.stats.carbon}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-[family-name:var(--font-playfair)]">
                0
              </p>
              <p className="text-sm text-muted-foreground">
                {t.sustainability.stats.waste}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-[family-name:var(--font-playfair)]">
                ∞
              </p>
              <p className="text-sm text-muted-foreground">
                {t.sustainability.stats.longevity}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Boutique CTA */}
      <section id="boutique" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Card className="p-12 md:p-16 bg-primary text-primary-foreground text-center space-y-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <img
                src="/chanel-metaverse-boutique-interior.jpg"
                alt="Virtual Boutique Background"
                className="w-full h-full object-cover"
                width={1200}
                height={800}
                loading="lazy"
              />
            </div>
            <div className="absolute top-8 right-8 opacity-20 z-10">
              <img
                src="/chanel-logo.png"
                alt="Chanel"
                className="h-20 w-auto invert"
                width={200}
                height={80}
                loading="lazy"
              />
            </div>
            <div className="absolute bottom-8 left-8 opacity-20 z-10">
              <img
                src="/decentraland-logo.jpg"
                alt="Decentraland"
                className="h-16 w-auto rounded-sm"
                width={160}
                height={64}
                loading="lazy"
              />
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl leading-tight relative z-10">
              {t.boutique.title}
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed relative z-10">
              {t.boutique.description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 relative z-10">
              <Link href="/waitlist">
                <Button
                  size="lg"
                  variant="secondary"
                  className="min-w-[200px]"
                  aria-label="Join waitlist"
                >
                  {t.boutique.enter}
                </Button>
              </Link>
              <a
                href="https://play.decentraland.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="min-w-[200px] border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                  aria-label="Get coordinates in Decentraland"
                >
                  {t.boutique.coordinates}
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/chanel-logo.png"
                  alt="Chanel"
                  className="h-6 w-auto dark:invert"
                  width={60}
                  height={24}
                />
                <span className="text-xs opacity-40" aria-hidden="true">
                  ×
                </span>
                <img
                  src="/decentraland-logo.jpg"
                  alt="Decentraland"
                  className="h-5 w-auto rounded-sm"
                  width={50}
                  height={20}
                />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">
                {t.footer.collection}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#collection"
                    className="hover:text-foreground transition-colors"
                  >
                    {t.collection.digital.title}
                  </a>
                </li>
                <li>
                  <a
                    href="#collection"
                    className="hover:text-foreground transition-colors"
                  >
                    {t.collection.phygital.title}
                  </a>
                </li>
                <li>
                  <a
                    href="#collection"
                    className="hover:text-foreground transition-colors"
                  >
                    {t.collection.limited.title}
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">
                {t.footer.about}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#phygital"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    {t.nav.phygital}
                  </a>
                </li>
                <li>
                  <a
                    href="#sustainability"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    {t.nav.sustainability}
                  </a>
                </li>
                <li>
                  <a
                    href="#boutique"
                    className="hover:text-foreground transition-colors"
                  >
                    {t.nav.boutique}
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide">
                {t.footer.connect}
              </h3>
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
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Discord
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
