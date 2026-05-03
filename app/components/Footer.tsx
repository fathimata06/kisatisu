import Link from "next/link";
import Image from "next/image";

const shopLinks = [
  { href: "/shop?category=ethnic-wears", label: "Ethnic Wears" },
  { href: "/shop?category=pakistani", label: "Pakistani" },
  { href: "/shop?category=designer-wears", label: "Designer Wears" },
];

const companyLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/shop", label: "Collections" },
];

export default function Footer() {
  return (
    <footer className="bg-kisa-brown-darkest text-kisa-cream/70">
      {/* Newsletter-style CTA strip */}
      <div className="border-b border-kisa-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-2xl text-kisa-cream mb-1">
                Stay in the Loop
              </h3>
              <p className="text-sm text-kisa-cream/40">
                Follow us on Instagram for new drops, styling tips, and exclusive offers.
              </p>
            </div>
            <a
              href="https://instagram.com/kisatisu"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full border border-kisa-cream/20 bg-kisa-cream/5 px-7 py-3 text-[11px] tracking-[0.15em] uppercase text-kisa-cream transition-all duration-300 hover:bg-kisa-cream hover:text-kisa-brown-darkest"
            >
              <svg
                className="h-4 w-4 transition-transform group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
              Follow @kisatisu
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.jpg"
                alt="KISA TISU by hechefaar"
                width={56}
                height={56}
                className="rounded-full object-cover"
              />
              <div>
                <p className="font-serif text-base tracking-[0.15em] text-kisa-cream">
                  KISA TISU
                </p>
                <p className="text-[9px] tracking-[0.2em] text-kisa-cream/35 uppercase">
                  by hechefaar
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-kisa-cream/40 max-w-xs">
              Grace in every thread. Kasaragod, Kerala&apos;s favorite curated
              churidar brand — celebrating the artistry of ethnic churidars with
              timeless elegance. Delivering across Kerala &amp; India.
            </p>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold tracking-[0.2em] uppercase text-kisa-cream">
              Shop
            </h3>
            <ul className="space-y-3.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-kisa-cream flex items-center gap-2 group"
                  >
                    <div className="w-0 h-px bg-kisa-cream transition-all group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold tracking-[0.2em] uppercase text-kisa-cream">
              Company
            </h3>
            <ul className="space-y-3.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-kisa-cream flex items-center gap-2 group"
                  >
                    <div className="w-0 h-px bg-kisa-cream transition-all group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold tracking-[0.2em] uppercase text-kisa-cream">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="https://ig.me/m/kisatisu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-kisa-cream group"
                >
                  <div className="w-8 h-8 rounded-lg bg-kisa-cream/5 flex items-center justify-center transition-colors group-hover:bg-kisa-cream/10">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  Instagram DM
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@kisatisu.com"
                  className="flex items-center gap-3 transition-colors hover:text-kisa-cream group"
                >
                  <div className="w-8 h-8 rounded-lg bg-kisa-cream/5 flex items-center justify-center transition-colors group-hover:bg-kisa-cream/10">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 4L12 13 2 4" />
                    </svg>
                  </div>
                  hello@kisatisu.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/kisatisu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-kisa-cream group"
                >
                  <div className="w-8 h-8 rounded-lg bg-kisa-cream/5 flex items-center justify-center transition-colors group-hover:bg-kisa-cream/10">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  @kisatisu
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-kisa-cream/8">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-kisa-cream/30">
            &copy; {new Date().getFullYear()} KISA TISU by hechefaar. All rights reserved.
          </p>
          <p className="text-[11px] text-kisa-cream/25 italic font-serif tracking-wider">
            Grace in every thread
          </p>
        </div>
      </div>
    </footer>
  );
}
