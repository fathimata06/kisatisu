import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, formatPrice } from "@/app/lib/products";
import ProductPageClient from "./ProductPageClient";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const categoryName = product.category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${product.name} — ${categoryName} Churidar | KISA TISU`,
    description: `${product.description} Price: ${formatPrice(product.price)}. Available in sizes: ${product.sizes.join(", ")}. Order via Instagram DM @kisatisu. Free shipping above ₹3,999.`,
    openGraph: {
      title: `${product.name} | KISA TISU`,
      description: product.description,
      images: product.image
        ? [`https://kisatisu.com${product.image}`]
        : undefined,
      type: "website",
    },
  };
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <div className="w-20 h-20 rounded-full bg-kisa-cream/30 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-kisa-brown/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="font-serif text-3xl text-foreground/30 mb-3">
          Product not found
        </p>
        <p className="text-sm text-foreground/40 mb-6">
          This item may have been removed or doesn&apos;t exist
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-kisa-brown hover:text-kisa-brown-dark transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const categoryName = product.category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image ? `https://kisatisu.com${product.image}` : undefined,
    brand: {
      "@type": "Brand",
      name: "KISA TISU",
    },
    category: categoryName,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "KISA TISU",
      },
      ...(product.originalPrice && {
        priceValidUntil: new Date(
          Date.now() + 90 * 24 * 60 * 60 * 1000
        ).toISOString().split("T")[0],
      }),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "500",
      bestRating: "5",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://kisatisu.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: "https://kisatisu.com/shop",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryName,
        item: `https://kisatisu.com/shop?category=${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `https://kisatisu.com/product/${product.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductPageClient product={product} related={related} />
    </>
  );
}
