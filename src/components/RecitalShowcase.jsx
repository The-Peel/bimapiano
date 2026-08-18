import React, { useState } from 'react';
import { Calendar, MapPin, Sparkles, ArrowRight, Award, Music, BookOpen } from 'lucide-react';
import { recitalsData, recitalCategories } from '../data/recitals';
import RecitalDetailModal from './RecitalDetailModal';

export default function RecitalShowcase({ onOpenTrialBooking }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua Konser');
  const [activeRecital, setActiveRecital] = useState(null);

  const filteredRecitals = selectedCategory === 'Semua Konser'
    ? recitalsData
    : recitalsData.filter((r) => r.category === selectedCategory);

  return (
    <section id="resital" className="py-24 bg-white border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-oat border border-chiffon-border shadow-subtle">
            <Music className="w-3.5 h-3.5 text-brass-dark" />
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              Concerts & Recitals Archive
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ebony tracking-tight">
            Resital & Konser Musik Bima Piano
          </h2>

          <p className="text-sm sm:text-base text-smoky-text leading-relaxed">
            Saksikan dedikasi, panggung prestasi, dan dokumentasi konser musik klasik & kontemporer yang telah diselenggarakan oleh para siswa dan dewan pengajar Bima Piano di Bandung.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {recitalCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-ebony text-brass shadow-subtle'
                    : 'bg-oat text-slate-text hover:bg-oat-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Recital Highlight Card */}
        {selectedCategory === 'Semua Konser' && recitalsData[0] && (
          <div
            onClick={() => setActiveRecital(recitalsData[0])}
            className="mb-12 rounded-3xl bg-oat-light border border-chiffon-border overflow-hidden shadow-elevated hover-lift cursor-pointer transition-all group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
              <div className="lg:col-span-7 relative h-72 sm:h-96 w-full overflow-hidden bg-ebony">
                <img
                  src={recitalsData[0].image}
                  alt={recitalsData[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ebony/80 via-ebony/20 to-transparent lg:hidden" />
                <div className="absolute top-4 left-4 bg-brass text-ebony font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider shadow-subtle">
                  ⭐ Featured Concert
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-10 space-y-4">
                <div className="flex items-center gap-3 text-xs text-smoky-text">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-text">
                    <Calendar className="w-3.5 h-3.5 text-brass-dark" />
                    {recitalsData[0].date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-brass-dark font-medium line-clamp-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {recitalsData[0].venue}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ebony group-hover:text-brass-dark transition-colors leading-tight">
                  {recitalsData[0].title}
                </h3>

                <p className="text-xs sm:text-sm text-smoky-text leading-relaxed line-clamp-3">
                  {recitalsData[0].summary}
                </p>

                {/* Repertoire Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {recitalsData[0].repertoire.slice(0, 3).map((r, i) => (
                    <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-chiffon-border text-slate-text font-medium">
                      🎼 {r}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ebony text-brass text-xs font-bold uppercase tracking-wider group-hover:bg-brass group-hover:text-ebony transition-all">
                    <span>Baca Liputan Konser</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recital Grid (News-like cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(selectedCategory === 'Semua Konser' ? filteredRecitals.slice(1) : filteredRecitals).map((recital) => (
            <article
              key={recital.id}
              onClick={() => setActiveRecital(recital)}
              className="group rounded-2xl bg-white border border-chiffon-border overflow-hidden shadow-subtle hover-lift flex flex-col justify-between cursor-pointer transition-all"
            >
              <div>
                {/* 16:9 Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-oat">
                  <img
                    src={recital.image}
                    alt={recital.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ebony/60 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-ebony uppercase tracking-wider border border-chiffon-border">
                    {recital.category}
                  </div>

                  {/* Date badge */}
                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold text-brass-light">
                      <Calendar className="w-3.5 h-3.5" />
                      {recital.date}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-brass-dark font-semibold">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="line-clamp-1">{recital.venue}</span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-ebony group-hover:text-brass-dark transition-colors leading-snug">
                    {recital.title}
                  </h3>

                  <p className="text-xs text-smoky-text line-clamp-3 leading-relaxed">
                    {recital.summary}
                  </p>

                  {/* Repertoire tags */}
                  {recital.repertoire && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {recital.repertoire.slice(0, 2).map((item, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-oat text-slate-text font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Action */}
              <div className="px-6 pb-6 pt-0">
                <div className="pt-3 border-t border-chiffon-border/60 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brass-dark group-hover:text-brass-hover transition-colors">
                    <span>Baca Dokumentasi</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[11px] text-smoky-text">
                    {recital.performers.split('&')[0]}
                  </span>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      {activeRecital && (
        <RecitalDetailModal
          recital={activeRecital}
          onClose={() => setActiveRecital(null)}
          onOpenTrialBooking={onOpenTrialBooking}
        />
      )}
    </section>
  );
}
