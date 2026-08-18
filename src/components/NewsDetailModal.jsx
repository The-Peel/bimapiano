import React, { useState } from 'react';
import { X, Calendar, Clock, Share2, MessageCircle, Check, Copy } from 'lucide-react';

export default function NewsDetailModal({ article, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = `*${article.title}*\n\nBaca pengumuman & berita terbaru dari Bima Piano Bandung: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ebony/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-elevated border border-chiffon-border overflow-hidden my-8 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-ebony hover:bg-oat border border-chiffon-border transition-colors shadow-subtle"
          aria-label="Tutup Berita"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cover Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-ebony">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ebony/90 via-ebony/30 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <span className="px-3 py-1 rounded-full bg-brass text-ebony text-[10px] font-bold uppercase tracking-wider">
              {article.category}
            </span>
            <h3 className="font-serif text-xl sm:text-3xl font-bold text-white leading-tight">
              {article.title}
            </h3>
            <div className="flex items-center gap-4 text-xs text-chiffon-border/90 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brass" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brass" />
                {article.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Article Body Content */}
        <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto space-y-4">
          <div
            className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-text leading-relaxed space-y-3"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-oat-light border-t border-chiffon-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Share ke WhatsApp</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-chiffon-border bg-white text-slate-text text-xs font-semibold hover:bg-oat transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tautan Disalin!' : 'Salin Tautan'}</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="text-xs font-semibold text-ebony hover:underline"
          >
            Tutup Berita
          </button>
        </div>

      </div>
    </div>
  );
}
