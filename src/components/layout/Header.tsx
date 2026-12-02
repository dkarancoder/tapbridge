import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { Logo } from "../common/Logo";
import { Button, Container } from "../common";
import { useCart } from "../../context/CartContext";
import { cn } from "../../utils/cn";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Customize", to: "/customize" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openCart } = useCart();
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-[100] w-full pt-[env(safe-area-inset-top)] transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-white/8 bg-[#050506]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-[72px] min-h-[72px] items-center justify-between gap-4">
          <Logo showTagline />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3.5 py-2 text-[13px] font-medium transition",
                    isActive
                      ? "bg-white/8 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart with ${totalItems} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200 transition hover:border-white/25 hover:text-white"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-black">
                  {totalItems}
                </span>
              )}
            </button>
            <Button to="/customize" size="sm" className="hidden sm:inline-flex">
              Book Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

    </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[calc(72px+env(safe-area-inset-top))] z-[99] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            className="drawer-enter absolute right-0 top-0 h-full w-[min(86vw,360px)] overflow-y-auto border-l border-white/10 bg-[#0a0a0c] p-6"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      "rounded-xl px-4 py-3.5 text-base font-medium transition",
                      isActive
                        ? "bg-white/8 text-white"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/track-order"
                className={({ isActive }) =>
                  cn(
                    "rounded-xl px-4 py-3.5 text-base font-medium transition",
                    isActive
                      ? "bg-white/8 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                Track Order
              </NavLink>
            </div>
            <div className="mt-6 border-t border-white/8 pt-6">
              <Button to="/customize" fullWidth>
                Book Your NFC QR Code
              </Button>
              <p className="mt-5 text-center text-[11px] uppercase tracking-[0.25em] text-zinc-600">
                Connect. Tap. Review.
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/8 bg-[#070708]">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-500">
              Bridging businesses with better digital experiences through customized
              NFC + QR products that make collecting Google Reviews effortless.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="TapBridge on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-white/30 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="TapBridge on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-white/30 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v6h4v-6h3.2l.8-4h-4V9c0-.6.4-1 1-1Z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/917880112049`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Chat with TapBridge on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-emerald-400/40 hover:text-emerald-300"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.2 0-.4 0-.5l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.8a11.6 11.6 0 0 0 4.6 4.3c1.7.8 2.4.8 3.2.7.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.4Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-500">
              <li><Link to="/shop" className="transition hover:text-white">Shop Products</Link></li>
              <li><Link to="/customize" className="transition hover:text-white">Customize Your Product</Link></li>
              <li><Link to="/how-it-works" className="transition hover:text-white">How It Works</Link></li>
              <li><Link to="/track-order" className="transition hover:text-white">Track Your Order</Link></li>
              <li><Link to="/faq" className="transition hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-500">
              <li><Link to="/about" className="transition hover:text-white">About TapBridge</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">Contact Us</Link></li>
              <li><Link to="/payment-instructions" className="transition hover:text-white">Payment Instructions</Link></li>
              <li><a href="https://wa.me/917880112049" target="_blank" rel="noreferrer noopener" className="transition hover:text-white">WhatsApp Support</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Policies
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-500">
              <li><Link to="/terms" className="transition hover:text-white">Terms &amp; Conditions</Link></li>
              <li><Link to="/privacy" className="transition hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/shipping-policy" className="transition hover:text-white">Shipping Policy</Link></li>
              <li><Link to="/cancellation-refund" className="transition hover:text-white">Cancellation &amp; Refund</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-7 text-xs text-zinc-600 sm:flex-row sm:items-center">
          <p>© {year} TapBridge. All rights reserved.</p>
          <p className="uppercase tracking-[0.24em]">Connect. Tap. Review.</p>
        </div>
      </Container>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex-1 pt-[72px]">{children}</main>
    <Footer />
  </div>
);