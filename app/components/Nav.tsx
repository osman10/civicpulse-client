"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
}

interface NavItem {
  label: string;
  href: string;
}

const Logo = ({ className = "" }: LogoProps) => (
  <Link
    href="#home"
    className={`inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 ${className}`}
  >
    <Image
      src="/Logo.jpg"
      alt="Brand logo"
      width={120}
      height={32}
      className="h-8 w-auto rounded object-contain"
    />
  </Link>
);

const navLinks: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [activeHref, setActiveHref] = useState<string>("#home");

  const handleSelect = (href: string) => (_e: MouseEvent<HTMLAnchorElement>) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header className="w-full bg-white text-slate-900 shadow-sm md:bg-[var(--color-dark-green,#153531)] md:text-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-0">
        {/* Visible below md, hidden at md and above */}
        <div className="flex items-center md:hidden">
          <Logo />
        </div>

        {/* Desktop Links: larger text and thicker bottom underline */}
        <nav aria-label="Primary" className="hidden h-full items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleSelect(link.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-full items-center text-base font-medium transition after:absolute after:-bottom-px after:left-0 after:h-1 after:w-full after:origin-left after:transition-transform after:duration-200 lg:text-lg ${
                  isActive
                    ? "text-orange-300 after:scale-x-100 after:bg-orange-300"
                    : "text-white/85 after:scale-x-0 after:bg-orange-300 hover:text-orange-300 hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Hamburger Button: pink bg, hidden at md and above */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev: boolean) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md bg-pink-500 p-2 text-white transition hover:bg-pink-600 md:hidden"
        >
          {menuOpen ? (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer: pink bg, hidden at md and above */}
      {menuOpen && (
        <nav aria-label="Mobile" className="border-t border-pink-400/40 bg-pink-500 px-4 py-3 text-white md:hidden">
          <ul className="container mx-auto flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={handleSelect(link.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-block rounded-md px-3 py-2 text-base font-medium transition hover:bg-pink-600 hover:text-orange-200 ${
                      isActive
                        ? "text-orange-200 underline decoration-orange-200 decoration-[3px] underline-offset-4"
                        : "text-white hover:underline hover:decoration-orange-200 hover:decoration-[3px] hover:underline-offset-4"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Nav;