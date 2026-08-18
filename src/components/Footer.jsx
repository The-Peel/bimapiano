import React from 'react';
import { Music, MapPin, Phone, MessageCircle, Mail, ArrowUp } from 'lucide-react';
import InstagramIcon from './icons/InstagramIcon';
import { BIMA_WHATSAPP_NUMBER, BIMA_PHONE_DISPLAY, BIMA_PHONE_TEL, BIMA_ADDRESS } from '../utils/whatsapp';

export default function Footer({ onOpenBooking }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ebony text-white pt-16 pb-12 border-t border-ebony-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-ebony-800">
          
          {/* Brand Col (2 cols span) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brass text-ebony flex items-center justify-center shadow-subtle">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white block">
                  Bima Piano
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-brass block">
                  Bandung Music Academy
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-chiffon-border/80 max-w-sm leading-relaxed italic">
              "Discover Your Sound. Begin Your Journey."
            </p>

            <p className="text-xs text-chiffon-border/60 max-w-sm leading-relaxed">
              Institusi pendidikan musik klasik & kontemporer berstandar internasional yang berdedikasi membimbing potensi musikalitas siswa di Dago Bandung sejak usia dini hingga tingkat lanjut.
            </p>

            {/* Social & WhatsApp Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/bimapiano"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-ebony-800 border border-white/10 flex items-center justify-center text-brass hover:bg-brass hover:text-ebony transition-all"
                aria-label="Instagram Bima Piano"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${BIMA_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-ebony-800 border border-white/10 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all"
                aria-label="WhatsApp Bima Piano"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`tel:${BIMA_PHONE_TEL}`}
                className="w-9 h-9 rounded-xl bg-ebony-800 border border-white/10 flex items-center justify-center text-brass hover:bg-brass hover:text-ebony transition-all"
                aria-label="Telepon Bima Piano"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Program Kursus */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-brass uppercase tracking-wider">
              Program Instrumen
            </h4>
            <ul className="space-y-2 text-xs text-chiffon-border/80">
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Piano (Klasik & Pop)</a></li>
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Vokal (Klasik & Kontemporer)</a></li>
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Gitar Akustik & Fingerstyle</a></li>
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Biola (Violin)</a></li>
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Viola (Alto Strings)</a></li>
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Cello (Violoncello)</a></li>
            </ul>
          </div>

          {/* Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-brass uppercase tracking-wider">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs text-chiffon-border/80">
              <li><a href="#beranda" className="hover:text-brass transition-colors">Beranda Utama</a></li>
              <li><a href="#resital" className="hover:text-brass transition-colors">Dokumentasi Resital & Konser</a></li>
              <li><a href="#pengajar" className="hover:text-brass transition-colors">Dewan Pengajar (Faculty)</a></li>
              <li><a href="#jadwal" className="hover:text-brass transition-colors">Jadwal Ajar & Slot</a></li>
              <li><a href="#berita" className="hover:text-brass transition-colors">Pengumuman & Edukasi</a></li>
              <li><a href="#studio" className="hover:text-brass transition-colors">Tur Studio & Peta Dago</a></li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="text-brass hover:underline font-semibold"
                >
                  Daftar Trial Class →
                </button>
              </li>
            </ul>
          </div>

          {/* Lokasi & Kontak */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-brass uppercase tracking-wider">
              Studio & Kantor
            </h4>
            <div className="space-y-2.5 text-xs text-chiffon-border/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                <span>{BIMA_ADDRESS}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brass shrink-0" />
                <a href={`tel:${BIMA_PHONE_TEL}`} className="hover:text-brass">{BIMA_PHONE_DISPLAY}</a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${BIMA_WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-brass">
                  +62 857 2131 1164
                </a>
              </div>
              <div className="flex items-center gap-2">
                <InstagramIcon className="w-4 h-4 text-brass shrink-0" />
                <a href="https://instagram.com/bimapiano" target="_blank" rel="noopener noreferrer" className="hover:text-brass">
                  @bimapiano
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-chiffon-border/50">
          <p>© {new Date().getFullYear()} Bima Piano (Bandung Music Academy). All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs text-brass hover:text-brass-light transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
