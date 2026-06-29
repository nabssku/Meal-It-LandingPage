"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import siteData from "@/data/siteData.json";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const { logoText, navLinks, actions } = siteData.global.header;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 w-full transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-surface-container-high shadow-sm"
          : "bg-surface border-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 h-full max-w-[1280px] mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-primary font-plus-jakarta">
            {logoText}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href={actions.loginHref}
            className="inline-block text-sm font-bold text-on-surface-variant hover:text-primary transition-colors active:scale-95 duration-200"
          >
            {actions.loginText}
          </Link>
          <Link
            href={actions.ctaHref}
            className="inline-block bg-primary text-white hover:bg-primary/90 px-6 py-2 rounded-full text-sm font-bold soft-shadow transition-all active:scale-95 duration-200 text-center"
          >
            {actions.ctaText}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-primary focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[28px]">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-surface-container-high shadow-lg px-6 py-6 flex flex-col gap-4 z-40 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold py-2 border-b border-surface-container-low transition-colors ${
                  isActive ? "text-primary font-bold" : "text-on-surface-variant"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="flex flex-col gap-3 pt-4">
            <Link
              href={actions.loginHref}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 text-base font-bold text-on-surface-variant hover:text-primary transition-colors rounded-xl border border-outline-variant/30 active:scale-95 duration-200"
            >
              {actions.loginText}
            </Link>
            <Link
              href={actions.ctaHref}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 text-base font-bold bg-primary text-white rounded-xl shadow-md hover:bg-primary/90 active:scale-95 transition-all duration-200"
            >
              {actions.ctaText}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
