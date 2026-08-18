import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, User, CheckCircle2, AlertCircle } from 'lucide-react';
import { schedulesData, daysOfWeek } from '../data/schedules';

export default function ScheduleMatrix({ onBookSlot }) {
  const [selectedDay, setSelectedDay] = useState('Semua');
  const [selectedInstrument, setSelectedInstrument] = useState('Semua');

  const instrumentsList = ['Semua', 'Piano', 'Vocal', 'Guitar', 'Violin', 'Cello'];

  const filteredSchedules = schedulesData.filter((slot) => {
    const matchesDay = selectedDay === 'Semua' || slot.day === selectedDay;
    const matchesInstrument = selectedInstrument === 'Semua' || slot.instrument.toLowerCase() === selectedInstrument.toLowerCase();
    return matchesDay && matchesInstrument;
  });

  return (
    <section id="jadwal" className="py-24 bg-white border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-oat border border-chiffon-border">
            <Calendar className="w-3.5 h-3.5 text-brass-dark" />
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              Schedule & Availability Matrix
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ebony tracking-tight">
            Jadwal Ajar & Ketersediaan Slot Mingguan
          </h2>

          <p className="text-sm sm:text-base text-smoky-text leading-relaxed">
            Pilih hari dan instrumen yang Anda minati untuk melihat ketersediaan kelas tatap muka di Studio Bima Piano, Jl. Ranggagempol Dago.
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-4 mb-10">
          
          {/* Day Filters */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-bold text-slate-text uppercase tracking-wider shrink-0 mr-2">
              Hari:
            </span>
            {['Semua', ...daysOfWeek].map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all shrink-0 ${
                  selectedDay === day
                    ? 'bg-ebony text-brass shadow-subtle'
                    : 'bg-oat text-slate-text hover:bg-oat-dark'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Instrument Filters */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-bold text-slate-text uppercase tracking-wider shrink-0 mr-2">
              Instrumen:
            </span>
            {instrumentsList.map((inst) => (
              <button
                key={inst}
                onClick={() => setSelectedInstrument(inst)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                  selectedInstrument === inst
                    ? 'bg-brass text-ebony font-semibold shadow-subtle'
                    : 'bg-white text-slate-text border border-chiffon-border hover:bg-oat'
                }`}
              >
                {inst}
              </button>
            ))}
          </div>

        </div>

        {/* Schedule Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchedules.map((slot) => {
            const isAvailable = slot.status === 'Tersedia';
            const isAlmostFull = slot.status === 'Hampir Penuh';
            const isFull = slot.status === 'Penuh';

            return (
              <div
                key={slot.id}
                className="group rounded-2xl bg-white border border-chiffon-border p-6 shadow-subtle hover-lift flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Bar: Day, Time & Availability Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-ebony">{slot.day}</span>
                        <span className="text-xs text-brass-dark font-semibold px-2 py-0.5 rounded-md bg-brass-50">
                          {slot.instrument}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-smoky-text">
                        <Clock className="w-3.5 h-3.5 text-brass-dark" />
                        <span>{slot.time} WIB</span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 ${
                        isAvailable
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : isAlmostFull
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {isAvailable && <CheckCircle2 className="w-3 h-3" />}
                      {isAlmostFull && <AlertCircle className="w-3 h-3" />}
                      {slot.status}
                    </span>
                  </div>

                  {/* Level & Teacher */}
                  <div className="p-3.5 rounded-xl bg-oat-light border border-chiffon-border space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-ebony">
                      <User className="w-3.5 h-3.5 text-brass-dark shrink-0" />
                      <span className="line-clamp-1">{slot.teacher}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-smoky-text">
                      <MapPin className="w-3.5 h-3.5 text-brass-dark shrink-0" />
                      <span>{slot.room}</span>
                    </div>
                    <div className="pt-1 text-[11px] text-slate-text border-t border-chiffon-border/60 font-medium">
                      Jenjang: {slot.level}
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-5 mt-2 border-t border-chiffon-border/60">
                  <button
                    disabled={isFull}
                    onClick={() => onBookSlot(slot)}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                      isFull
                        ? 'bg-oat text-smoky-text cursor-not-allowed'
                        : 'bg-ebony text-brass hover:bg-brass hover:text-ebony shadow-subtle'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isFull ? 'Slot Penuh (Waiting List)' : 'Book Sesi Ini'}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Info Note */}
        <div className="mt-12 p-5 rounded-2xl bg-oat border border-chiffon-border text-center max-w-2xl mx-auto space-y-1">
          <p className="text-xs font-bold text-ebony">
            Butuh jadwal khusus di luar matriks di atas?
          </p>
          <p className="text-xs text-smoky-text">
            Kami juga menyediakan sesi privat fleksibel untuk persiapan ujian dan murid dewasa. Hubungi WhatsApp admin di <strong>+62 857 2131 1164</strong>.
          </p>
        </div>

      </div>
    </section>
  );
}
