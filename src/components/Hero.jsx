import React from 'react';
import { Sparkles, ArrowRight, Award, ShieldCheck, MapPin, Play } from 'lucide-react';

export default function Hero({ onOpenBooking, onExploreRecitals }) {
  return (
    <section
      id="beranda"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-ivory via-oat-light to-ivory border-b border-chiffon-border"
    >
      {/* Subtle Acoustic Background Curves & Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-[-100px] right-[-100px] w-96 h-96 rounded-full bg-brass/15 blur-3xl" />
        <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 rounded-full bg-brass/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Location & Prestige Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-chiffon-border shadow-subtle">
              <span className="flex h-2 w-2 rounded-full bg-brass animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-brass-dark" />
              <span className="text-xs font-semibold text-slate-text tracking-wide">
                Jl. Ranggagempol No. 5, Dago — Bandung
              </span>
            </div>

            {/* Main Headline (Playfair Display) */}
            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ebony leading-[1.12]">
                Discover Your Sound. <br />
                <span className="text-brass-dark italic font-normal">Begin Your Journey.</span>
              </h1>
              
              <p className="text-base sm:text-lg text-smoky-text max-w-2xl mx-auto lg:mx-0 leading-relaxed pt-2">
                Pendidikan musik klasik & kontemporer berkelas dengan kurikulum internasional (ABRSM & Trinity), pengajar berlatar belakang konservatori, serta ruang studio akustik profesional di jantung Dago Bandung.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-brass text-ebony-950 font-semibold text-sm uppercase tracking-wider shadow-subtle hover:bg-brass-hover hover:shadow-brass-glow transition-all active:scale-95 group"
              >
                <Sparkles className="w-4 h-4 text-ebony group-hover:rotate-12 transition-transform" />
                <span>Jadwalkan Trial Class</span>
                <ArrowRight className="w-4 h-4 text-ebony group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreRecitals}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white text-slate-text font-medium text-sm border border-chiffon-border hover:bg-oat hover:border-brass transition-all"
              >
                <Sparkles className="w-4 h-4 text-brass-dark" />
                <span>Lihat Resital & Konser</span>
              </button>
            </div>

            {/* Key Trust Badges */}
            <div className="pt-6 border-t border-chiffon-border/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white border border-chiffon-border flex items-center justify-center shrink-0 mt-0.5 text-brass-dark">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ebony">Standar ABRSM & Trinity</h4>
                  <p className="text-[11px] text-smoky-text">London Exam Center Prep</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white border border-chiffon-border flex items-center justify-center shrink-0 mt-0.5 text-brass-dark">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ebony">Konservatori & Master</h4>
                  <p className="text-[11px] text-smoky-text">Pengajar Bergelar Resmi</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-white border border-chiffon-border flex items-center justify-center shrink-0 mt-0.5 text-brass-dark">
                  <span className="font-serif font-bold text-xs">6+</span>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-ebony">Instrumen Musik</h4>
                  <p className="text-[11px] text-smoky-text">Piano, Vocal, Guitar, Strings</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-brass/30 via-transparent to-brass/10 -rotate-1 blur-sm pointer-events-none" />

              {/* Main Card */}
              <div className="relative rounded-2xl overflow-hidden bg-white border border-chiffon-border shadow-elevated">
                <div className="relative h-72 sm:h-96 w-full overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=1200&auto=format&fit=crop"
                    alt="Grand Piano di Bima Piano Music School Bandung"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ebony/80 via-ebony/20 to-transparent" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-chiffon-border shadow-subtle flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-semibold text-ebony">Pendaftaran Trial Dibuka</span>
                  </div>

                  {/* Bottom Image Caption */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs uppercase tracking-widest text-brass-light font-semibold">Studio Ranggagempol</p>
                    <h3 className="font-serif text-lg font-bold text-white">Atmosphere yang Menginspirasi Jiwa</h3>
                  </div>
                </div>

                {/* Sub-card Information Strip */}
                <div className="p-5 bg-white space-y-3">
                  <div className="flex items-center justify-between text-xs text-smoky-text">
                    <span>Program: <strong>Piano, Vokal, Biola, Cello, Gitar</strong></span>
                    <span className="text-brass-dark font-semibold">Dago — Bandung</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-chiffon-border">
                    <div className="flex -space-x-2 overflow-hidden">
                      <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" alt="Teacher" />
                      <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" alt="Teacher" />
                      <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" alt="Teacher" />
                    </div>
                    <span className="text-xs font-medium text-slate-text">8+ Pengajar Konservatori Senior</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
