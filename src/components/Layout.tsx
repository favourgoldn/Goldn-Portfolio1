import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background-primary)] text-[var(--color-text-primary)]">
      <header className="sticky top-0 z-50 w-full border-b border-sky-100 bg-white/75 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-6 lg:px-12">
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-[var(--color-text-primary)]">
            PIXELFORGE STUDIO<span className="text-[var(--color-accent-primary)]">.</span>
          </Link>
          <nav className="hidden md:flex gap-8">
            <NavItem href="/#work" isHome={isHome}>Work</NavItem>
            <NavItem href="/#services" isHome={isHome}>Services</NavItem>
            <NavItem href="/#process" isHome={isHome}>Process</NavItem>
            <NavItem href="/#about" isHome={isHome}>About</NavItem>
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex h-10 items-center justify-center rounded-full bg-[var(--color-accent-primary)] px-6 text-sm font-medium text-white shadow-sm shadow-sky-200 transition-all hover:bg-sky-600 hover:shadow-md"
          >
            Start Project
          </a>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-sky-100 bg-gradient-to-b from-white to-[#E6F0FA]/40 py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl lg:text-5xl font-display font-medium tracking-tight text-[var(--color-text-primary)] mb-8">
            Ready To Build Something <span className="text-[var(--color-accent-primary)]">Exceptional?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center rounded-full bg-[var(--color-accent-primary)] px-8 text-base font-semibold text-white shadow-lg shadow-sky-200 transition-all hover:bg-sky-600 hover:shadow-xl"
            >
              Start Project
            </a>
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center rounded-full border border-sky-200 bg-white/80 px-8 text-base font-medium text-[var(--color-text-primary)] shadow-sm transition-all hover:bg-sky-50/50"
            >
              Book Discovery Call
            </a>
          </div>
          <div className="mt-20 border-t border-sky-100 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-[var(--color-text-secondary)]">
            <p>© {new Date().getFullYear()} Pixelforge Studio. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[var(--color-accent-primary)] transition-colors">Twitter</a>
              <a href="#" className="hover:text-[var(--color-accent-primary)] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[var(--color-accent-primary)] transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ href, children, isHome }: { href: string; children: ReactNode; isHome: boolean }) {
  // If we are on home, we can use anchor links directly, otherwise navigate to home + anchor.
  const Tag = isHome ? "a" : Link;
  const to = isHome ? href.substring(1) : href;

  return (
    <Tag
      // @ts-ignore
      href={isHome ? to : undefined}
      to={!isHome ? to : undefined}
      className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
    >
      {children}
    </Tag>
  );
}
