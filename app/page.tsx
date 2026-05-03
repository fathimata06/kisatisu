import Link from "next/link";
import ProductCard from "./components/ProductCard";
import Marquee from "./components/Marquee";
import ScrollReveal from "./components/ScrollReveal";
import HeroParticles from "./components/HeroParticles";
import { categories, getFeaturedProducts, getNewArrivals, formatPrice } from "./lib/products";

const faqs = [
  {
    question: "What is KISA TISU?",
    answer:
      "KISA TISU is a curated ethnic fashion brand by hechefaar, based in Kasaragod, Kerala. We specialize in premium churidars with three categories: ethnic wears (block print, chikankari, mirror work), Pakistani styles (lawn suits, organza, karandi, khaddar), and designer wear (sequin, zardozi, velvet, and bridal sets). We're known as one of the best churidar brands in Kasaragod and Kerala.",
  },
  {
    question: "Where is KISA TISU based?",
    answer:
      "KISA TISU is based in Kasaragod, Kerala, India. We deliver churidars across all of Kerala — including Kasaragod, Kannur, Kozhikode, Malappuram, Thrissur, Kochi, Thiruvananthapuram — and throughout India. You can shop online and get your churidars delivered to your doorstep anywhere in Kerala or India.",
  },
  {
    question: "How can I buy churidars online in Kasaragod and Kerala?",
    answer:
      "You can browse our full collection at kisatisu.com and order via Instagram DM @kisatisu. Simply pick the churidar you love, tell us your size, and we'll deliver it to your doorstep in Kasaragod, anywhere in Kerala, or across India. Free shipping on orders above ₹3,999.",
  },
  {
    question: "What is the best churidar shop in Kasaragod?",
    answer:
      "KISA TISU by hechefaar is Kasaragod's top-rated curated churidar brand with a 4.9-star rating from 500+ happy customers. We offer the best selection of ethnic wears, Pakistani churidars, and designer pieces in Kasaragod and Kerala — all available to shop online with home delivery.",
  },
  {
    question: "What types of churidars does KISA TISU sell?",
    answer:
      "We sell three main categories of churidars: (1) Ethnic Wears — traditional Indian churidars with block print, chikankari embroidery, mirror work, and thread embroidery. (2) Pakistani — premium lawn suits, organza sets, karandi, and khaddar churidars. (3) Designer Wears — luxury pieces with zardozi embroidery, sequin work, velvet fabric, and bridal collections. All available for delivery across Kerala and India.",
  },
  {
    question: "What is the price range at KISA TISU?",
    answer:
      "Our ethnic wear churidars range from ₹2,799 to ₹3,799. Pakistani churidars are ₹3,599 to ₹5,499. Designer wear churidars range from ₹7,999 to ₹12,999. We also offer seasonal discounts on select pieces. Free shipping across Kerala and India on orders above ₹3,999.",
  },
  {
    question: "Does KISA TISU deliver to all districts in Kerala?",
    answer:
      "Yes! We deliver to every district in Kerala — Kasaragod, Kannur, Wayanad, Kozhikode, Malappuram, Palakkad, Thrissur, Ernakulam, Kochi, Idukki, Kottayam, Alappuzha, Pathanamthitta, Kollam, and Thiruvananthapuram. We also ship across all of India. Free shipping on orders above ₹3,999.",
  },
  {
    question: "Does KISA TISU offer free shipping in Kerala?",
    answer:
      "Yes! We offer free shipping on all orders above ₹3,999 across Kerala and all of India. Orders from Kasaragod and nearby Kerala districts typically arrive within 3-5 business days.",
  },
  {
    question: "What sizes are available at KISA TISU?",
    answer:
      "Most of our churidars are available in sizes S, M, L, and XL. Some ethnic wear pieces also come in XS and XXL. Custom sizing is available for select bridal and designer pieces — just reach out via Instagram DM @kisatisu.",
  },
  {
    question: "What fabrics does KISA TISU use?",
    answer:
      "We use premium fabrics including pure cotton, georgette, organza, Pakistani lawn, karandi, khaddar, net, raw silk, velvet, rayon, and cotton-silk blends — each selected for the specific design and occasion.",
  },
  {
    question: "Can I buy Pakistani churidars online in Kerala?",
    answer:
      "Yes! KISA TISU offers the best collection of Pakistani churidars available online in Kerala. Our Pakistani range includes lawn suits, organza sets, karandi churidars, and khaddar winter sets — priced from ₹3,599 to ₹5,499. Order via Instagram DM @kisatisu and get it delivered anywhere in Kerala.",
  },
  {
    question: "Where can I find bridal and designer churidars in Kerala?",
    answer:
      "KISA TISU offers a stunning range of designer and bridal churidars available online from Kasaragod, Kerala. Our designer collection includes zardozi work, sequin embroidery, velvet pieces, and our signature Champagne Bridal Churidar. Custom sizing available. Browse at kisatisu.com or DM @kisatisu on Instagram.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const testimonials = [
  {
    name: "Ayesha M.",
    location: "Kasaragod, Kerala",
    text: "The best churidar collection in Kasaragod! The Ivory Chikankari set was absolutely stunning. The fabric quality and embroidery are beyond what I expected at this price point. So glad we have KISA TISU right here in Kerala.",
  },
  {
    name: "Fathima R.",
    location: "Kochi, Kerala",
    text: "Ordered a Pakistani lawn set for Eid and it was perfect! The fit, the print, everything. Delivery to Kochi was super fast. Will definitely order again from KISA TISU.",
  },
  {
    name: "Noor S.",
    location: "Malappuram, Kerala",
    text: "KISA TISU has the best curated churidar collection in Kerala. Every piece feels special and ordering through Instagram DMs is so convenient. The delivery across Kerala is quick too!",
  },
];

const marqueeItems = [
  "Handpicked Collections",
  "Free Shipping Above \u20b93,999",
  "New Arrivals Every Week",
  "Pakistani \u2022 Ethnic \u2022 Designer",
  "From Kasaragod, Kerala",
  "Delivering Across India",
  "DM Us on Instagram",
];

export default function Home() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();

  return (
    <>
      {/* ======= HERO ======= */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-kisa-brown-darkest">
        {/* Glitter / sparkle particle canvas */}
        <HeroParticles />

        {/* Animated background circles */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] animate-spin-slow">
            <div className="absolute inset-0 rounded-full border border-kisa-cream" />
            <div className="absolute inset-12 rounded-full border border-kisa-cream" />
            <div className="absolute inset-24 rounded-full border border-kisa-cream" />
            <div className="absolute inset-36 rounded-full border border-kisa-cream" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px]" style={{ animation: "rotate-slow 30s linear infinite reverse" }}>
            <div className="absolute inset-0 rounded-full border border-kisa-cream rotate-45" />
            <div className="absolute inset-16 rounded-full border border-kisa-cream rotate-45" />
            <div className="absolute inset-32 rounded-full border border-kisa-cream rotate-45" />
          </div>
        </div>

        {/* Radial glow behind title */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(232,200,140,0.08)_0%,transparent_70%)]" />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-kisa-brown-darkest/80 via-transparent to-kisa-brown-darkest/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-kisa-brown-darkest/40 via-transparent to-kisa-brown-darkest/40" />

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <div className="mb-6 animate-fade-up">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-px bg-kisa-cream/30" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-kisa-cream/50">
                Kasaragod, Kerala &bull; Est. 2024
              </span>
              <div className="w-12 h-px bg-kisa-cream/30" />
            </div>
          </div>

          <h1 className="shimmer-text font-serif text-7xl sm:text-8xl md:text-9xl tracking-[0.3em] font-semibold mb-4 animate-fade-up-delay-1">
            KISA TISU
          </h1>

          <p className="text-xs sm:text-sm tracking-[0.4em] uppercase text-kisa-cream/50 mb-2 animate-fade-up-delay-2">
            by hechefaar
          </p>

          <div className="my-8 animate-fade-up-delay-2">
            <div className="inline-flex items-center gap-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-kisa-cream/30" />
              <div className="w-1.5 h-1.5 rounded-full bg-kisa-cream/40" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-kisa-cream/30" />
            </div>
          </div>

          <p className="text-lg sm:text-xl tracking-[0.2em] uppercase text-kisa-cream/60 font-light mb-14 animate-fade-up-delay-3">
            Grace in Every Thread
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up-delay-4">
            <Link
              href="/shop"
              className="group relative inline-flex items-center justify-center px-10 py-4 text-xs tracking-[0.3em] uppercase font-semibold text-kisa-brown-darkest bg-kisa-cream rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-kisa-cream/20 hover:scale-[1.02]"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-kisa-cream-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            <a
              href="https://ig.me/m/kisatisu"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 px-10 py-4 text-xs tracking-[0.3em] uppercase font-semibold text-kisa-cream border border-kisa-cream/30 rounded-full transition-all duration-300 hover:bg-kisa-cream/10 hover:border-kisa-cream/50"
            >
              <svg className="h-4 w-4 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
              Get in Touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-kisa-cream/30 animate-bounce-gentle">
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 13l5 5 5-5M7 7l5 5 5-5" />
          </svg>
        </div>
      </section>

      {/* ======= MARQUEE BANNER ======= */}
      <Marquee
        items={marqueeItems}
        className="py-4 bg-kisa-brown-dark text-kisa-cream/70 text-xs tracking-[0.2em] uppercase font-medium"
      />

      {/* ======= CATEGORIES ======= */}
      <section className="py-28 px-6 bg-background">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                Curated Collections
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground">
                Shop by Category
              </h2>
              <div className="mt-6 mx-auto w-16 h-px bg-kisa-brown/30" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 0.15}>
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden block"
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                    style={{ background: cat.gradient }}
                  />
                  {/* Diagonal line pattern */}
                  <div className="absolute inset-0 pattern-lines" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                      <h3 className="font-serif text-3xl text-white mb-2">
                        {cat.name}
                      </h3>
                      <p className="text-sm text-white/60 mb-5 max-w-[240px]">
                        {cat.description}
                      </p>
                      <div className="flex items-center gap-3 text-kisa-cream-light text-[11px] tracking-[0.2em] uppercase font-medium">
                        <span>Explore</span>
                        <div className="w-6 h-px bg-kisa-cream-light transition-all duration-300 group-hover:w-10" />
                        <svg
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute top-5 right-5 w-10 h-10 border border-white/10 rounded-full transition-all duration-500 group-hover:scale-150 group-hover:opacity-0" />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======= NEW ARRIVALS TICKER ======= */}
      {newArrivals.length > 0 && (
        <section className="py-20 px-6 bg-kisa-cream/15 relative overflow-hidden">
          <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
          <div className="mx-auto max-w-7xl relative">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2 h-2 rounded-full bg-kisa-brown animate-pulse-soft" />
                    <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown font-medium">
                      Just Dropped
                    </p>
                  </div>
                  <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
                    New Arrivals
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="group flex items-center gap-3 text-sm tracking-widest uppercase text-kisa-brown hover:text-kisa-brown-dark transition-colors"
                >
                  View All
                  <div className="w-5 h-px bg-kisa-brown transition-all group-hover:w-8" />
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>

            {/* Horizontal scroll on mobile, grid on desktop */}
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0">
              {newArrivals.slice(0, 4).map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.1} className="min-w-[260px] sm:min-w-[280px] lg:min-w-0 snap-start">
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ======= FEATURED PRODUCTS ======= */}
      <section className="py-28 px-6 bg-background">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16 gap-4">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                  Handpicked for You
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
                  Featured Pieces
                </h2>
              </div>
              <Link
                href="/shop"
                className="group flex items-center gap-3 text-sm tracking-widest uppercase text-kisa-brown hover:text-kisa-brown-dark transition-colors"
              >
                View All
                <div className="w-5 h-px bg-kisa-brown transition-all group-hover:w-8" />
                <svg
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======= BRAND STORY ======= */}
      <section className="py-28 px-6 bg-kisa-cream/10 relative overflow-hidden">
        <div className="absolute inset-0 pattern-lines" />
        <div className="mx-auto max-w-7xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Decorative panel */}
            <ScrollReveal>
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-kisa-brown-darkest">
                {/* Animated concentric circles */}
                <div className="absolute inset-0 opacity-[0.08]">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] animate-spin-slow">
                    <div className="absolute inset-0 rounded-full border border-kisa-cream" />
                    <div className="absolute inset-8 rounded-full border border-kisa-cream" />
                    <div className="absolute inset-16 rounded-full border border-kisa-cream" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px]" style={{ animation: "rotate-slow 25s linear infinite reverse" }}>
                    <div className="absolute inset-0 rounded-full border border-kisa-cream rotate-45" />
                    <div className="absolute inset-10 rounded-full border border-kisa-cream rotate-45" />
                  </div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span className="font-serif text-5xl tracking-[0.3em] text-kisa-cream/20">
                    KISA TISU
                  </span>
                  <span className="text-[10px] tracking-[0.4em] text-kisa-cream/15 uppercase">
                    Grace in Every Thread
                  </span>
                </div>
                {/* Corner accents */}
                <div className="absolute top-6 left-6 w-12 h-12 border-l border-t border-kisa-cream/10 rounded-tl-lg" />
                <div className="absolute bottom-6 right-6 w-12 h-12 border-r border-b border-kisa-cream/10 rounded-br-lg" />
              </div>
            </ScrollReveal>

            {/* Text */}
            <ScrollReveal delay={0.2}>
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                  Our Story
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-foreground mb-8 leading-tight">
                  Where Craft Meets
                  <br />
                  <span className="text-kisa-brown">Timeless Style</span>
                </h2>
                <div className="w-12 h-px bg-kisa-brown/30 mb-8" />
                <div className="space-y-5 text-foreground/65 leading-relaxed">
                  <p>
                    Born in Kasaragod, Kerala from a deep love for ethnic fashion,
                    KISA TISU curates the finest churidars — from traditional
                    ethnic styles and graceful Pakistani silhouettes to stunning
                    designer pieces for grand occasions. Every set is chosen with
                    care, quality, and an eye for timeless elegance.
                  </p>
                  <p>
                    We believe every woman in Kerala and beyond deserves to feel
                    extraordinary — and the right churidar can do exactly that.
                  </p>
                </div>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 mt-10 text-sm tracking-widest uppercase text-kisa-brown hover:text-kisa-brown-dark transition-colors"
                >
                  Read More
                  <div className="w-5 h-px bg-kisa-brown transition-all group-hover:w-8" />
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ======= TESTIMONIALS ======= */}
      <section className="py-28 px-6 bg-background relative">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                Loved by Women Everywhere
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
                What Our Customers Say
              </h2>
              <div className="mt-6 mx-auto w-16 h-px bg-kisa-brown/30" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.15}>
                <div className="glass-card rounded-2xl p-8 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-kisa-brown" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-foreground/65 leading-relaxed flex-1 text-sm italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-6 pt-5 border-t border-kisa-cream/40">
                    <p className="font-serif text-base text-foreground">{t.name}</p>
                    <p className="text-[11px] tracking-wider text-foreground/40 uppercase mt-0.5">
                      {t.location}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ======= STATS BANNER ======= */}
      <section className="py-16 px-6 bg-kisa-brown-dark">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Happy Customers" },
              { number: "200+", label: "Unique Designs" },
              { number: "12", label: "Collections" },
              { number: "4.9", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl sm:text-4xl text-kisa-cream mb-1">
                  {stat.number}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-kisa-cream/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======= INSTAGRAM CTA ======= */}
      <section className="py-28 px-6 bg-kisa-brown-darkest relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-5 pattern-dots" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-kisa-cream/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-kisa-cream/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

        <ScrollReveal>
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-cream/50 mb-4 font-medium">
              Personal Styling
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-kisa-cream mb-6 leading-tight">
              Need Help Choosing?
            </h2>
            <p className="text-kisa-cream/45 mb-12 leading-relaxed max-w-lg mx-auto">
              Our team is here to help you find the perfect churidar for any
              occasion. DM us on Instagram for personalized recommendations,
              sizing guidance, and custom orders.
            </p>
            <a
              href="https://ig.me/m/kisatisu"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-4 bg-kisa-cream text-kisa-brown-darkest text-sm tracking-[0.2em] uppercase font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-kisa-cream/15 hover:scale-[1.02]"
            >
              <svg className="h-5 w-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
              DM on Instagram
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* ======= FAQ (LLM SEO) ======= */}
      <section className="py-28 px-6 bg-background">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                Common Questions
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
                Frequently Asked
              </h2>
              <div className="mt-6 mx-auto w-16 h-px bg-kisa-brown/30" />
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <details className="group glass-card rounded-2xl overflow-hidden">
                  <summary className="flex items-center justify-between cursor-pointer px-7 py-5 text-foreground font-medium text-sm sm:text-base list-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <svg
                      className="w-4 h-4 shrink-0 ml-4 text-kisa-brown/50 transition-transform duration-300 group-open:rotate-180"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="px-7 pb-6 text-sm text-foreground/60 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ======= BOTTOM MARQUEE ======= */}
      <Marquee
        items={[
          "Ethnic Wears",
          "Pakistani Styles",
          "Designer Pieces",
          "Bridal Collections",
          "Chikankari",
          "Block Print",
          "Mirror Work",
          "Zardozi",
        ]}
        reverse
        separator="\u2726"
        className="py-3 bg-kisa-cream/20 text-kisa-brown/50 text-[11px] tracking-[0.25em] uppercase"
      />
    </>
  );
}
