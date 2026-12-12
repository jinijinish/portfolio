'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderProps {
  navItems?: NavItem[];
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ navItems = DEFAULT_NAV_ITEMS }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const navRef = useRef<HTMLElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);

  // Active index derived from current route
  const currentIndex = Math.max(
    0,
    navItems.findIndex((n) => n.href === pathname)
  );

  // Navigate to a given nav index (clamped)
  const goToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(idx, navItems.length - 1));
      const target = navItems[clamped];
      if (target.href !== pathname) router.push(target.href);
    },
    [navItems, pathname, router]
  );

  /* ----------------------------------------------------------------
     Scroll detection for premium glass effect
     ---------------------------------------------------------------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ----------------------------------------------------------------
     Desktop: wheel / keyboard horizontal intent → route navigation
     (touch events removed — mobile uses natural scroll instead)
     ---------------------------------------------------------------- */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 768) return; // skip on mobile

    let lock = false;

    const isInteractive = (el: EventTarget | null): boolean => {
      if (!(el instanceof HTMLElement)) return false;
      return el.closest('a, button, input, textarea, select, [data-no-nav]') !== null;
    };

    const onWheel = (e: WheelEvent) => {
      if (lock || Math.abs(e.deltaY) < 12) return;
      if (isInteractive(e.target)) return;
      lock = true;
      if (e.deltaY > 0) goToIndex(currentIndex + 1);
      else goToIndex(currentIndex - 1);
      window.setTimeout(() => {
        lock = false;
      }, 900);
    };

    const onKey = (e: KeyboardEvent) => {
      if (isInteractive(e.target)) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goToIndex(currentIndex + 1);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goToIndex(currentIndex - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
    };
  }, [currentIndex, goToIndex]);

  /* ----------------------------------------------------------------
     Desktop: keep active nav item centered in the scrollable rail
     ---------------------------------------------------------------- */
  useEffect(() => {
    if (activeRef.current && navRef.current) {
      const nav = navRef.current;
      const el = activeRef.current;
      const offset = el.offsetTop - nav.clientHeight / 2 + el.clientHeight / 2;
      nav.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }, [currentIndex, pathname]);

  /* ----------------------------------------------------------------
     Mobile menu: body lock + escape + resize
     ---------------------------------------------------------------- */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onEsc);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* =========================================================
          Right Sidebar — Desktop (unchanged, luxury rail)
          ========================================================= */}
      <aside className="fixed top-0 right-0 z-50 hidden md:flex h-[100dvh] w-[64px] flex-col items-center border-l border-white/[0.05] bg-[#141416]/60 backdrop-blur-xl">
        <div className="flex shrink-0 items-center justify-center pt-6 pb-4 w-full">
          <a
            href="/"
            aria-label="Home"
            className="group flex items-center justify-center focus:outline-none"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:scale-110"
            >
              <g transform="rotate(-45 14 14)">
                <rect x="6" y="4" width="16" height="3.2" rx="1" fill="#FF4D4D" />
                <rect x="4" y="9.5" width="20" height="3.5" rx="1" fill="#E11D2A" />
                <rect x="5" y="15.5" width="18" height="3.5" rx="1" fill="#B91C1C" />
                <rect x="7" y="21" width="14" height="3" rx="1" fill="#7F1D1D" />
              </g>
            </svg>
          </a>
        </div>

        <div className="flex flex-1 w-full flex-col items-center overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-6">
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="flex flex-col items-center gap-4 lg:gap-6 py-2"
          >
            {navItems.map((item: NavItem) => {
              const isActive: boolean = pathname === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  ref={isActive ? activeRef : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative flex flex-col items-center text-[8px] lg:text-[9px] font-medium uppercase tracking-[0.08em] leading-[1.3] transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-neutral-500 hover:text-white'
                  }`}
                >
                  {item.label.split('').map((letter, idx) => (
                    <span key={idx} className="block">
                      {letter === ' ' ? '\u00A0' : letter}
                    </span>
                  ))}

                  <span
                    className={`absolute -right-2.5 top-1/2 -translate-y-1/2 h-1 w-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-[#E11D2A] scale-100'
                        : 'bg-transparent scale-0 group-hover:bg-neutral-600 group-hover:scale-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* =========================================================
          Mobile — Floating Luxury Pill Header
          ========================================================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ease-out ${
          scrolled ? 'pt-2 px-3' : 'pt-0 px-0'
        }`}
      >
        <div
          className={`flex h-12 items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? 'rounded-2xl border border-white/[0.06] bg-[#141416]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)] px-5'
              : 'border-b border-white/[0.05] bg-[#141416]/90 backdrop-blur-md px-5'
          }`}
        >
          <a href="/" aria-label="Home" className="focus:outline-none">
            <svg
              width="18"
              height="18"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g transform="rotate(-45 14 14)">
                <rect x="6" y="4" width="16" height="3.2" rx="1" fill="#FF4D4D" />
                <rect x="4" y="9.5" width="20" height="3.5" rx="1" fill="#E11D2A" />
                <rect x="5" y="15.5" width="18" height="3.5" rx="1" fill="#B91C1C" />
                <rect x="7" y="21" width="14" height="3" rx="1" fill="#7F1D1D" />
              </g>
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:text-white active:scale-95 transition-all duration-200 focus:outline-none"
          >
            <svg className="h-4 w-4" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* =========================================================
          Mobile — Fullscreen Luxury Overlay Menu
          ========================================================= */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ease-out ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0a0a0c]/95 backdrop-blur-2xl"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu content */}
        <div
          className={`relative flex h-full flex-col justify-center px-8 pt-16 pb-12 transition-transform duration-500 ease-out ${
            mobileMenuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navItems.map((item: NavItem, idx: number) => {
              const isActive = pathname === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${idx * 50 + 100}ms` : '0ms',
                  }}
                  className={`group flex items-baseline gap-4 py-3 transition-all duration-500 ${
                    mobileMenuOpen
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-4'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums tracking-widest transition-colors ${
                      isActive ? 'text-[#E11D2A]' : 'text-neutral-600'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <span
                    className={`relative text-2xl font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-neutral-400 group-hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute -right-3 top-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-[#E11D2A]" />
                    )}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div
            className={`mt-6 flex items-center justify-between transition-all duration-500 ${
              mobileMenuOpen
                ? 'opacity-100 translate-y-0 delay-500'
                : 'opacity-0 translate-y-2'
            }`}
          >
            <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-600">
              Menu
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-600">
              {String(currentIndex + 1).padStart(2, '0')} / {String(navItems.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;