import React from 'react';
import { Star, MessageSquareQuote } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-20 bg-oat-light/40 border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-chiffon-border shadow-subtle">
            <MessageSquareQuote className="w-3.5 h-3.5 text-brass-dark" />
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              Student & Parent Stories
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ebony tracking-tight">
            Pengalaman Belajar di Bima Piano
          </h2>

          <p className="text-sm text-smoky-text">
            Cerita inspiratif dari orang tua, murid aktif, dan lulusan ujian sertifikasi musik.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((testi) => (
            <div
              key={testi.id}
              className="rounded-2xl bg-white border border-chiffon-border p-6 shadow-subtle hover-lift flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* 5 Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(testi.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brass text-brass" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-text leading-relaxed italic">
                  "{testi.comment}"
                </p>
              </div>

              {/* Author */}
              <div className="pt-5 mt-4 border-t border-chiffon-border flex items-center gap-3">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="w-10 h-10 rounded-full object-cover border border-brass/50 shrink-0"
                />
                <div>
                  <h4 className="font-serif text-xs font-bold text-ebony">{testi.name}</h4>
                  <p className="text-[11px] text-smoky-text">{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
