import type { Metadata } from "next";
import ScrollReveal from "@/app/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About KISA TISU — Kasaragod's Best Churidar Brand | by hechefaar, Kerala",
  description:
    "KISA TISU by hechefaar — Kasaragod, Kerala's favorite curated churidar brand. Born from a deep love for ethnic fashion, we curate the finest churidars from traditional ethnic styles, Pakistani silhouettes, to designer pieces. Delivering across Kasaragod, Kerala & India since 2024.",
  openGraph: {
    title: "About KISA TISU — Kasaragod Kerala's Best Churidar Brand",
    description:
      "Founded by hechefaar in Kasaragod, Kerala in 2024. KISA TISU curates premium churidars celebrating the rich heritage of ethnic fashion. Kerala's favorite online churidar destination.",
  },
};

const values = [
  {
    title: "Curated with Passion",
    description:
      "Every churidar in our collection is handpicked for its quality, beauty, and craftsmanship. We celebrate the rich heritage of ethnic fashion and bring you pieces that truly stand out.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
  {
    title: "Timeless Elegance",
    description:
      "From classic ethnic prints to intricate designer embroidery, our churidars are designed to transcend trends. These are pieces you will wear and love for years to come.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "Every Woman, Every Occasion",
    description:
      "Whether you need a simple ethnic churidar for daily wear, a Pakistani set for Eid, or a designer piece for a wedding — KISA TISU has the perfect churidar for every moment.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-kisa-brown-darkest pt-36 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pattern-lines opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-kisa-cream/3 rounded-full -translate-y-1/2 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-kisa-cream/30" />
            <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-cream/50 font-medium">
              Our Story
            </p>
            <div className="w-8 h-px bg-kisa-cream/30" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-kisa-cream mb-8">
            About KISA TISU
          </h1>
          <p className="text-kisa-cream/45 text-lg leading-relaxed max-w-xl mx-auto">
            A celebration of ethnic fashion from Kasaragod, Kerala — bringing
            you the finest churidars, from traditional ethnic styles to graceful
            Pakistani sets and stunning designer pieces.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 px-6 bg-background">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-12 md:gap-10">
              <div className="space-y-6 text-foreground/60 leading-relaxed">
                <p className="text-kisa-brown font-serif text-2xl text-foreground leading-snug">
                  &ldquo;I believe every woman deserves to feel extraordinary in
                  what she wears.&rdquo;
                </p>
                <p>
                  KISA TISU started in Kasaragod, Kerala with a simple passion —
                  a deep love for ethnic fashion and the belief that every woman
                  deserves access to beautiful, well-crafted churidars that make
                  her feel confident and graceful.
                </p>
                <p>
                  Growing up in Kerala surrounded by the rich colours and textures
                  of ethnic clothing, hechefaar developed an eye for quality
                  craftsmanship and a deep appreciation for the artisans behind
                  each creation.
                </p>
              </div>

              {/* Vertical divider with dot */}
              <div className="hidden md:flex flex-col items-center gap-0">
                <div className="w-px flex-1 bg-gradient-to-b from-transparent via-kisa-cream-dark/40 to-transparent" />
                <div className="w-2 h-2 rounded-full bg-kisa-brown/30 my-3 shrink-0" />
                <div className="w-px flex-1 bg-gradient-to-b from-transparent via-kisa-cream-dark/40 to-transparent" />
              </div>

              <div className="space-y-6 text-foreground/60 leading-relaxed">
                <p>
                  What began as a personal love for ethnic fashion soon became a
                  curated collection — handpicked churidars from the finest
                  sources, spanning ethnic traditions, Pakistani styles, and
                  exclusive designer pieces.
                </p>
                <p>
                  From classic block prints and chikankari to heavy embroidered
                  bridal sets, every churidar at KISA TISU is chosen for its
                  quality, beauty, and the joy it brings to the woman who wears it.
                </p>
                <p>
                  Today, KISA TISU by hechefaar has grown from a Kasaragod-based
                  passion project into Kerala&apos;s favorite online churidar
                  destination — delivering handpicked pieces to women across
                  Kerala and all of India.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 px-6 bg-kisa-cream/15 relative">
        <div className="absolute inset-0 pattern-dots opacity-[0.02]" />
        <div className="mx-auto max-w-7xl relative">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                What We Stand For
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground">
                Our Values
              </h2>
              <div className="mt-6 mx-auto w-16 h-px bg-kisa-brown/30" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.15}>
                <div className="glass-card rounded-2xl p-8 text-center h-full group hover:shadow-lg hover:shadow-kisa-cream/10 transition-all duration-500 hover:-translate-y-1">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-kisa-brown-darkest text-kisa-cream mb-7 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    {value.icon}
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-sm text-foreground/50 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship / Promise */}
      <section className="py-28 px-6 bg-background">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-brown mb-4 font-medium">
                  The KISA TISU Promise
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-foreground mb-10 leading-tight">
                  Our Promise <span className="text-kisa-brown">to You</span>
                </h2>
                <div className="space-y-8">
                  {[
                    {
                      num: "01",
                      title: "Curated with Care",
                      desc: "Every churidar is handpicked for its quality of fabric, craftsmanship, and design — ensuring you receive only the finest pieces.",
                    },
                    {
                      num: "02",
                      title: "Styled for Every Occasion",
                      desc: "From everyday ethnic wear to Pakistani party sets and heavy designer pieces for weddings, we have a churidar for every moment of your life.",
                    },
                    {
                      num: "03",
                      title: "Delivered with Love",
                      desc: "Each order is carefully inspected and beautifully packaged before it reaches you — because the experience matters as much as the piece itself.",
                    },
                  ].map((item, i) => (
                    <div key={item.num} className="flex gap-5 group">
                      <div className="shrink-0 w-12 h-12 rounded-2xl bg-kisa-cream/20 flex items-center justify-center text-kisa-brown font-serif text-lg transition-all duration-300 group-hover:bg-kisa-brown-darkest group-hover:text-kisa-cream">
                        {item.num}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1.5">
                          {item.title}
                        </h4>
                        <p className="text-sm text-foreground/50 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Decorative panel */}
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-kisa-brown-darkest">
                <div className="absolute inset-0 opacity-[0.08]">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] animate-spin-slow">
                    <div className="absolute inset-0 rounded-full border border-kisa-cream" />
                    <div className="absolute inset-10 rounded-full border border-kisa-cream" />
                    <div className="absolute inset-20 rounded-full border border-kisa-cream" />
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px]" style={{ animation: "rotate-slow 25s linear infinite reverse" }}>
                    <div className="absolute inset-0 rounded-full border border-kisa-cream rotate-30" />
                    <div className="absolute inset-12 rounded-full border border-kisa-cream rotate-60" />
                  </div>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <span className="font-serif text-4xl tracking-[0.3em] text-kisa-cream/20 mb-2">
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 bg-kisa-brown-darkest relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
        <div className="absolute top-0 left-0 w-72 h-72 bg-kisa-cream/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-kisa-cream/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

        <ScrollReveal>
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl sm:text-5xl text-kisa-cream mb-6 leading-tight">
              Let&apos;s Find Your
              <br />
              Perfect Piece
            </h2>
            <p className="text-kisa-cream/40 mb-12 leading-relaxed max-w-lg mx-auto">
              Whether you&apos;re looking for a classic ethnic churidar,
              a Pakistani set for Eid, or a designer piece for a wedding,
              we&apos;re here to help you find exactly what you need.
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
              Start a Conversation
            </a>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
