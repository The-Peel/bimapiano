import React, { useState, useEffect } from 'react';
import { Music, MessageCircle, Menu, X, Calendar, Sparkles } from 'lucide-react';
import { BIMA_WHATSAPP_NUMBER } from '../utils/whatsapp';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Resital & Konser', href: '#resital' },
    { name: 'Pengajar (Faculty)', href: '#pengajar' },
    { name: 'Jadwal Ajar', href: '#jadwal' },
    { name: 'Pengumuman & Edukasi', href: '#berita' },
    { name: 'Studio & Kontak', href: '#studio' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav shadow-subtle py-3.5'
          : 'bg-ivory/80 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, '#beranda')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-ebony text-brass flex items-center justify-center shadow-subtle transition-transform duration-300 group-hover:scale-105">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ebony block leading-tight">
                Bima Piano
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase font-semibold text-brass-dark block">
                Bandung Music Academy
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-text hover:text-brass-dark transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brass after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${BIMA_WHATSAPP_NUMBER}?text=Halo%20Bima%20Piano%2C%20saya%20ingin%20bertanya%20seputar%20kursus%20musik.`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-text hover:text-brass-dark hover:bg-oat transition-colors border border-chiffon-border"
              title="Konsultasi WhatsApp"
              aria-label="Chat WhatsApp Bima Piano"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brass text-ebony-950 font-semibold text-xs uppercase tracking-wider shadow-subtle hover:bg-brass-hover hover:shadow-brass-glow transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Trial Class</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-ebony hover:bg-oat lg:hidden"
            aria-label="Buka Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-5 border-t border-chiffon-border bg-white rounded-2xl p-4 shadow-elevated animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-2 rounded-lg text-base font-medium text-slate-text hover:bg-oat hover:text-brass-dark transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-3 border-t border-chiffon-border flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brass text-ebony font-semibold text-sm uppercase tracking-wider shadow-subtle hover:bg-brass-hover"
              >
                <Calendar className="w-4 h-4" />
                <span>Jadwalkan Trial Class</span>
              </button>

              <a
                href={`https://wa.me/${BIMA_WHATSAPP_NUMBER}?text=Halo%20Bima%20Piano%2C%20saya%20ingin%20bertanya%20seputar%20kursus%20musik.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-chiffon-border text-slate-text hover:bg-oat text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
