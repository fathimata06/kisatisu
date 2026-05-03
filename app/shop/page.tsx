import Link from "next/link";
import ProductCard from "@/app/components/ProductCard";
import ScrollReveal from "@/app/components/ScrollReveal";
import { products, categories } from "@/app/lib/products";

export const metadata = {
  title: "Shop Churidars Online — Best Ethnic, Pakistani & Designer Churidars in Kasaragod & Kerala",
  description:
    "Shop KISA TISU's curated churidars online from Kasaragod, Kerala. Premium ethnic wears with chikankari and block print, Pakistani lawn and organza suits, and designer pieces with zardozi and sequin work. Best churidars in Kerala. Prices from ₹2,799. Free shipping above ₹3,999. Delivery across all Kerala districts and India.",
  openGraph: {
    title: "Shop Churidars Online | KISA TISU — Best Churidars in Kasaragod & Kerala",
    description:
      "Kasaragod and Kerala's best churidars online. Handpicked ethnic, Pakistani, and designer collections curated by hechefaar. Shop now and get delivery across Kerala.",
  },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <>
      {/* Header */}
      <section className="bg-kisa-brown-darkest pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pattern-lines opacity-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-kisa-cream/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />

        <div className="mx-auto max-w-7xl text-center relative">
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-kisa-cream/30" />
            <p className="text-[11px] tracking-[0.3em] uppercase text-kisa-cream/60 font-medium">
              {activeCategory ? activeCategory.name : "All Collections"}
            </p>
            <div className="w-8 h-px bg-kisa-cream/30" />
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-kisa-cream">
            {activeCategory ? activeCategory.name : "Shop"}
          </h1>
          {activeCategory && (
            <p className="mt-5 text-kisa-cream/45 max-w-md mx-auto">
              {activeCategory.description}
            </p>
          )}
        </div>
      </section>

      {/* Filter bar */}
      <section className="border-b border-kisa-cream/20 bg-background/95 backdrop-blur-xl sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center gap-2.5 overflow-x-auto">
          <Link
            href="/shop"
            className={`whitespace-nowrap px-5 py-2.5 rounded-full text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ${
              !category
                ? "bg-kisa-brown-darkest text-kisa-cream shadow-md shadow-kisa-brown-darkest/20"
                : "bg-kisa-cream/20 text-foreground/50 hover:bg-kisa-cream/40 hover:text-foreground/70"
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ${
                category === cat.slug
                  ? "bg-kisa-brown-darkest text-kisa-cream shadow-md shadow-kisa-brown-darkest/20"
                  : "bg-kisa-cream/20 text-foreground/50 hover:bg-kisa-cream/40 hover:text-foreground/70"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Products grid */}
      <section className="py-16 px-6 bg-background">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-10">
            <p className="text-xs text-foreground/40 tracking-wider">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
            {category && (
              <Link
                href="/shop"
                className="text-xs tracking-wider text-kisa-brown hover:text-kisa-brown-dark transition-colors flex items-center gap-2"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
                Clear filter
              </Link>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filtered.map((product, i) => (
                <ScrollReveal key={product.id} delay={(i % 4) * 0.1}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-32">
              <div className="w-16 h-16 rounded-full bg-kisa-cream/30 flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7 text-kisa-brown/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="font-serif text-2xl text-foreground/30 mb-3">
                No products found
              </p>
              <p className="text-sm text-foreground/40 mb-6">
                Try browsing a different category
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-kisa-brown hover:text-kisa-brown-dark transition-colors"
              >
                View all products
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
