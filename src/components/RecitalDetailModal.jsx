import React, { useState } from 'react';
import { X, Calendar, MapPin, Users, Music2, MessageCircle, Copy, Check, Sparkles } from 'lucide-react';

export default function RecitalDetailModal({ recital, onClose, onOpenTrialBooking }) {
  const [copied, setCopied] = useState(false);

  if (!recital) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = `*Dokumentasi Konser Bima Piano: ${recital.title}*\n\nVenue: ${recital.venue}\nTanggal: ${recital.date}\n\nBaca ulasan & dokumentasi lengkapnya di: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ebony/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-elevated border border-chiffon-border overflow-hidden my-8 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-ebony hover:bg-oat border border-chiffon-border transition-colors shadow-subtle"
          aria-label="Tutup Detail Resital"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cover Photo & Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-ebony">
          <img
            src={recital.image}
            alt={recital.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ebony via-ebony/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brass text-ebony text-[10px] font-bold uppercase tracking-wider">
              {recital.category}
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              {recital.title}
            </h3>

            <div className="flex flex-wrap items-center gap-4 text-xs text-chiffon-border/90 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brass" />
                {recital.date}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brass" />
                {recital.venue}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[55vh] overflow-y-auto space-y-6">
          
          {/* Quick Info Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-oat-light border border-chiffon-border text-xs">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-brass-dark shrink-0" />
              <div>
                <span className="text-smoky-text block text-[10px] uppercase font-bold">Penampil:</span>
                <span className="font-semibold text-ebony">{recital.performers}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brass-dark shrink-0" />
              <div>
                <span className="text-smoky-text block text-[10px] uppercase font-bold">Lokasi Panggung:</span>
                <span className="font-semibold text-ebony">{recital.venue}</span>
              </div>
            </div>
          </div>

          {/* Repertoire Highlights */}
          {recital.repertoire && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-ebony uppercase tracking-wider flex items-center gap-2">
                <Music2 className="w-3.5 h-3.5 text-brass-dark" />
                <span>Karya Musik yang Ditampilkan:</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {recital.repertoire.map((piece, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-white border border-chiffon-border text-xs font-medium text-slate-text shadow-subtle"
                  >
                    🎼 {piece}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Full Narrative Content */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-ebony uppercase tracking-wider">
              Liputan & Dokumentasi Lengkap
            </h4>
            <div
              className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-text leading-relaxed space-y-3"
              dangerouslySetInnerHTML={{ __html: recital.content }}
            />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-oat-light border-t border-chiffon-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors shadow-subtle"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Share ke WhatsApp</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-chiffon-border bg-white text-slate-text text-xs font-semibold hover:bg-oat transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tautan Disalin!' : 'Salin Tautan'}</span>
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              if (onOpenTrialBooking) onOpenTrialBooking();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brass text-ebony font-bold text-xs uppercase tracking-wider hover:bg-brass-hover transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gabung & Tampil di Resital</span>
          </button>
        </div>

      </div>
    </div>
  );
}
