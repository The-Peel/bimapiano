import React, { useState } from 'react';
import { Newspaper, Calendar, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { newsArticles, newsCategories } from '../data/news';
import NewsDetailModal from './NewsDetailModal';

export default function NewsSection() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredArticles = activeCategory === 'Semua'
    ? newsArticles
    : newsArticles.filter((art) => art.category === activeCategory);

  return (
    <section id="berita" className="py-24 bg-oat-light/40 border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-chiffon-border shadow-subtle">
            <Newspaper className="w-3.5 h-3.5 text-brass-dark" />
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              News & Recital Hub
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ebony tracking-tight">
            Pusat Berita, Resital & Masterclass
          </h2>

          <p className="text-sm sm:text-base text-smoky-text leading-relaxed">
            Ikuti perkembangan kegiatan sekolah musik, jadwal resital murid di auditorium, kunjungan masterclass internasional, serta tips edukasi latihan instrumen.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {newsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-ebony text-brass shadow-subtle'
                    : 'bg-white text-slate-text border border-chiffon-border hover:bg-oat'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="group rounded-2xl bg-white border border-chiffon-border overflow-hidden shadow-subtle hover-lift flex flex-col justify-between cursor-pointer transition-all"
            >
              <div>
                {/* 16:9 Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-oat">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-ebony uppercase tracking-wider border border-chiffon-border">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-smoky-text">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-brass-dark" />
                      {article.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brass-dark" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-ebony group-hover:text-brass-dark transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-smoky-text line-clamp-3 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brass-dark group-hover:text-brass-hover transition-colors">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      {selectedArticle && (
        <NewsDetailModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </section>
  );
}
