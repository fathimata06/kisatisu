import Link from "next/link";
import Image from "next/image";
import { type Product, formatPrice } from "@/app/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      {/* Image area */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4">
        {/* Gradient background (always present as fallback/loading bg) */}
        <div
          className="absolute inset-0"
          style={{ background: product.gradient }}
        />

        {/* Product image */}
        <Image
          src={product.image!}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.isNew && (
            <span className="bg-kisa-cream text-kisa-brown-darkest text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-sm">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-white/95 text-red-600 text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-sm">
              Sale
            </span>
          )}
        </div>

        {/* Hover overlay with slide-up info */}
        <div className="absolute inset-0 product-overlay opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Quick view - slides up from bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
          <div className="flex items-center justify-between">
            <span className="text-white/90 text-xs tracking-widest uppercase font-medium">
              View Details
            </span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* Shimmer line on hover */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Product info */}
      <div className="space-y-1.5 px-1">
        <p className="text-[10px] tracking-[0.2em] uppercase text-kisa-brown-light/60 font-medium">
          {product.category.replace("-", " ")}
        </p>
        <h3 className="font-serif text-lg text-foreground group-hover:text-kisa-brown transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-foreground">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-sm text-foreground/30 line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-[10px] font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
                {Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )}
                % OFF
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
