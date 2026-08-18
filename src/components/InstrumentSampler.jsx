import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { instrumentsData } from '../data/instruments';
import { audioSampler } from '../utils/audioSampler';

export default function InstrumentSampler({ onSelectInstrumentForBooking }) {
  const [activePlayingId, setActivePlayingId] = useState(null);
  const [selectedTab, setSelectedTab] = useState('all');

  useEffect(() => {
    return () => {
      audioSampler.stopCurrent();
    };
  }, []);

  const handlePlayToggle = (instrumentId) => {
    if (activePlayingId === instrumentId) {
      audioSampler.stopCurrent();
      setActivePlayingId(null);
    } else {
      audioSampler.playInstrument(instrumentId, () => {
        setActivePlayingId(null);
      });
      setActivePlayingId(instrumentId);
    }
  };

  const filteredInstruments = selectedTab === 'all'
    ? instrumentsData
    : selectedTab === 'strings'
    ? instrumentsData.filter(i => ['violin', 'viola', 'cello'].includes(i.id))
    : instrumentsData.filter(i => i.id === selectedTab);

  return (
    <section id="instrumen" className="py-24 bg-white border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-oat border border-chiffon-border">
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              Interactive Sound Sampler
            </span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ebony tracking-tight">
            Jelajahi Karakter 6 Instrumen Musik
          </h2>
          
          <p className="text-sm sm:text-base text-smoky-text leading-relaxed">
            Dengarkan cuplikan keindahan nada masing-masing instrumen dan temukan suara yang paling selaras dengan kepribadian dan tujuan bermusik Anda.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {[
              { id: 'all', label: 'Semua Instrumen (6)' },
              { id: 'piano', label: 'Piano' },
              { id: 'vocal', label: 'Vocal' },
              { id: 'guitar', label: 'Guitar' },
              { id: 'strings', label: 'Strings (Biola, Viola, Cello)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedTab === tab.id
                    ? 'bg-ebony text-brass shadow-subtle'
                    : 'bg-oat text-slate-text hover:bg-oat-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Instruments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredInstruments.map((instrument) => {
            const isPlaying = activePlayingId === instrument.id;

            return (
              <div
                key={instrument.id}
                className={`group rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isPlaying
                    ? 'border-brass ring-2 ring-brass/20 shadow-elevated'
                    : 'border-chiffon-border hover-lift shadow-subtle'
                }`}
              >
                {/* Top Image & Badge */}
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-oat">
                    <img
                      src={instrument.image}
                      alt={instrument.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ebony/70 via-transparent to-transparent" />
                    
                    {/* Minimum Age Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-ebony border border-chiffon-border">
                      Mulai: {instrument.minAge}
                    </div>

                    {/* Category Tag */}
                    <div className="absolute bottom-3 left-4 text-white">
                      <span className="text-[10px] uppercase tracking-widest text-brass font-bold">
                        {instrument.category}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-white leading-tight">
                        {instrument.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs font-semibold text-brass-dark italic">
                      "{instrument.tagline}"
                    </p>
                    
                    <p className="text-xs text-smoky-text leading-relaxed">
                      {instrument.description}
                    </p>

                    {/* Sound Sampler Controller Box */}
                    <div
                      className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        isPlaying
                          ? 'bg-brass-50 border-brass text-ebony'
                          : 'bg-oat-light border-chiffon-border hover:bg-oat'
                      }`}
                    >
                      <button
                        onClick={() => handlePlayToggle(instrument.id)}
                        className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 ${
                          isPlaying
                            ? 'bg-ebony text-brass shadow-subtle'
                            : 'bg-brass text-ebony hover:bg-brass-hover'
                        }`}
                        aria-label={`Putar cuplikan suara instrumen ${instrument.name}`}
                      >
                        {isPlaying ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5" />
                            <span>Stop Audio</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Dengar Suara</span>
                          </>
                        )}
                      </button>

                      {/* 4-Bar Soundwave Visualizer */}
                      <div className="flex items-center gap-1 h-5 pr-2">
                        <span
                          className={`w-1 rounded-full bg-brass-dark transition-all ${
                            isPlaying ? 'h-full animate-wave-bar-1' : 'h-2 opacity-40'
                          }`}
                        />
                        <span
                          className={`w-1 rounded-full bg-brass-dark transition-all ${
                            isPlaying ? 'h-full animate-wave-bar-2' : 'h-3 opacity-40'
                          }`}
                        />
                        <span
                          className={`w-1 rounded-full bg-brass-dark transition-all ${
                            isPlaying ? 'h-full animate-wave-bar-3' : 'h-1.5 opacity-40'
                          }`}
                        />
                        <span
                          className={`w-1 rounded-full bg-brass-dark transition-all ${
                            isPlaying ? 'h-full animate-wave-bar-4' : 'h-2.5 opacity-40'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Syllabus Bullet Highlights */}
                    <div className="space-y-1.5 pt-2">
                      <h4 className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                        Fokus Kurikulum:
                      </h4>
                      {instrument.syllabus.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px] text-smoky-text">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brass-dark shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="px-6 pb-6 pt-2 border-t border-chiffon-border/60">
                  <button
                    onClick={() => onSelectInstrumentForBooking(instrument.name)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-chiffon-border bg-white text-ebony font-semibold text-xs uppercase tracking-wider hover:bg-brass hover:border-brass hover:text-ebony transition-all group-hover:border-brass/80"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-brass-dark" />
                    <span>Pilih & Jadwalkan Sesi</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
