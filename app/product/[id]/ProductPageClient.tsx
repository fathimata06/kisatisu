"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  formatPrice,
  getInstagramLink,
} from "@/app/lib/products";
import type { Product } from "@/app/lib/products";
import ProductCard from "@/app/components/ProductCard";
import ScrollReveal from "@/app/components/ScrollReveal";

export default function ProductPageClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [activeDetail, setActiveDetail] = useState(true);
  const [imageHover, setImageHover] = useState(false);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-kisa-brown-darkest pt-24 pb-4 px-6">
        <div className="mx-auto max-w-7xl">
          <nav className="flex items-center gap-2 text-[11px] tracking-wider text-kisa-cream/40">
            <Link href="/" className="hover:text-kisa-cream transition-colors">
              Home
            </Link>
            <svg className="w-3 h-3 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5l7 7-7 7" />
            </svg>
            <Link
              href="/shop"
              className="hover:text-kisa-cream transition-colors"
            >
              Shop
            </Link>
            <svg className="w-3 h-3 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5l7 7-7 7" />
            </svg>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-kisa-cream transition-colors capitalize"
            >
              {product.category.replace("-", " ")}
            </Link>
            <svg className="w-3 h-3 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-kisa-cream/70 truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product section */}
      <section className="bg-background py-12 sm:py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product image */}
            <div
              className="relative aspect-[3/4] rounded-3xl overflow-hidden cursor-zoom-in group"
              onMouseEnter={() => setImageHover(true)}
              onMouseLeave={() => setImageHover(false)}
            >
              {/* Gradient background (fallback / loading bg) */}
              <div
                className="absolute inset-0"
                style={{ background: product.gradient }}
              />

              {/* Product image */}
              <Image
                src={product.image!}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-700 ${
                  imageHover ? "scale-110" : "scale-100"
                }`}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />

              {/* Badges */}
              <div className="absolute top-5 left-5 flex flex-col gap-2.5 z-10">
                {product.isNew && (
                  <span className="bg-kisa-cream text-kisa-brown-darkest text-[10px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full shadow-md">
                    New Arrival
                  </span>
                )}
                {product.originalPrice && (
                  <span className="bg-white/95 text-red-600 text-[10px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full shadow-md">
                    {discount}% Off
                  </span>
                )}
              </div>

              {/* Corner accents */}
              <div className="absolute top-5 right-5 w-12 h-12 border-r border-t border-white/10 rounded-tr-xl" />
              <div className="absolute bottom-5 left-5 w-12 h-12 border-l border-b border-white/10 rounded-bl-xl" />
            </div>

            {/* Product info - sticky on desktop */}
            <div className="lg:sticky lg:top-24 lg:self-start flex flex-col">
              <p className="text-[10px] tracking-[0.2em] uppercase text-kisa-brown-light/60 font-medium mb-2">
                {product.category.replace("-", " ")}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground mb-5 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 mb-7">
                <span className="text-2xl sm:text-3xl font-semibold text-foreground">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-foreground/30 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-red-500 bg-red-50 px-2.5 py-1 rounded-full">
                      Save {formatPrice(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              <div className="w-full h-px bg-kisa-cream/30 mb-7" />

              <p className="text-foreground/60 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Size selector */}
              {product.sizes.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs tracking-[0.15em] uppercase text-foreground/50 font-medium">
                      Select Size
                    </p>
                    {!selectedSize && (
                      <p className="text-[10px] text-kisa-brown/60">
                        Choose a size to order
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[52px] px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          selectedSize === size
                            ? "bg-kisa-brown-darkest text-kisa-cream shadow-md shadow-kisa-brown-darkest/20 scale-[1.05]"
                            : "bg-kisa-cream/20 text-foreground/60 hover:bg-kisa-cream/40 hover:text-foreground"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Instagram order button */}
              <a
                href={getInstagramLink(product, selectedSize)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 w-full px-10 py-4.5 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white text-sm tracking-[0.15em] uppercase font-semibold rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-[#E1306C]/20 hover:scale-[1.01] active:scale-[0.99]"
              >
                <svg className="h-5 w-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
                Order on Instagram
              </a>

              <p className="mt-3 text-[11px] text-foreground/35 text-center">
                DM us on Instagram to place your order. We&apos;ll confirm
                availability and arrange delivery.
              </p>

              {/* Details accordion */}
              <div className="mt-10 border-t border-kisa-cream/30 pt-6">
                <button
                  onClick={() => setActiveDetail(!activeDetail)}
                  className="flex items-center justify-between w-full text-left group"
                >
                  <span className="text-xs tracking-[0.15em] uppercase font-semibold group-hover:text-kisa-brown transition-colors">
                    Product Details
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-kisa-cream/20 flex items-center justify-center transition-all ${activeDetail ? "rotate-180 bg-kisa-cream/30" : ""}`}>
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${activeDetail ? "max-h-96 mt-4" : "max-h-0"}`}>
                  <ul className="space-y-3">
                    {product.details.map((detail, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-foreground/60"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-kisa-brown/40 shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Shipping info */}
              <div className="mt-6 border-t border-kisa-cream/30 pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-kisa-cream/20 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-kisa-brown" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-foreground/70">Free Shipping</p>
                      <p className="text-[10px] text-foreground/40">Above &#8377;3,999</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-kisa-cream/20 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-kisa-brown" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-foreground/70">Quality Assured</p>
                      <p className="text-[10px] text-foreground/40">Handpicked pieces</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-20 px-6 bg-kisa-cream/15">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-12">
                <h2 className="font-serif text-3xl text-foreground">
                  You May Also Like
                </h2>
                <Link
                  href={`/shop?category=${product.category}`}
                  className="hidden sm:flex items-center gap-2 text-xs tracking-widest uppercase text-kisa-brown hover:text-kisa-brown-dark transition-colors"
                >
                  View All
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 0.1}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
