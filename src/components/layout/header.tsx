'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/creators', label: 'Creators' },
    {
      href: 'https://github.com/charity-darko/african_oss_spotlight',
      label: 'Contribute on GitHub',
      external: true,
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-6 lg:px-8">
      <div
        className={`container mx-auto transition-all duration-300 rounded-2xl ${
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border shadow-lg shadow-primary/5'
            : 'bg-background/60 backdrop-blur-md border border-border/40'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 flex items-center justify-center transition-transform group-hover:scale-110">
                <img
                  src="/africa-logo.png"
                  alt="African OSS Spotlight"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-lg hidden sm:inline-block">
                African OSS Spotlight
              </span>
              <span className="font-bold text-lg sm:hidden">AOSS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-medium transition-colors hover:text-primary rounded-lg hover:bg-primary/5"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium transition-colors hover:text-primary rounded-lg hover:bg-primary/5"
                >
                  {link.label}
                </Link>
              ),
            )}
            <Button asChild size="sm" className="ml-4">
              <Link href="/nominate">Nominate a Creator</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-primary/5 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 px-4 border-t">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 text-sm font-medium transition-colors hover:text-primary hover:bg-primary/5 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 text-sm font-medium transition-colors hover:text-primary hover:bg-primary/5 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ),
              )}
              <div className="pt-2">
                <Button asChild className="w-full">
                  <Link href="/nominate" onClick={() => setMobileMenuOpen(false)}>
                    Nominate a Creator
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
