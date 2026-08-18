import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, ArrowLeft, Sparkles, MessageCircle, Calendar, User, Music, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { createWhatsAppBookingUrl, BIMA_WHATSAPP_NUMBER } from '../utils/whatsapp';
import { daysOfWeek } from '../data/schedules';
import { teachersData } from '../data/teachers';

export default function BookingModal({
  isOpen,
  onClose,
  prefilledInstrument = '',
  prefilledTeacher = '',
  prefilledDay = '',
  prefilledTime = '',
}) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    instrument: 'Piano',
    level: 'Anak-anak (Usia 4 - 8 Tahun)',
    preferredDay: 'Sabtu',
    preferredTime: '10:00 - 11:00 WIB',
    teacherName: '',
    studentName: '',
    parentName: '',
    phoneWA: '',
    notes: '',
  });

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setStep(1);
      setFormData((prev) => ({
        ...prev,
        instrument: prefilledInstrument || prev.instrument || 'Piano',
        teacherName: prefilledTeacher || prev.teacherName || '',
        preferredDay: prefilledDay || prev.preferredDay || 'Sabtu',
        preferredTime: prefilledTime || prev.preferredTime || '10:00 - 11:00 WIB',
      }));
    }
  }, [isOpen, prefilledInstrument, prefilledTeacher, prefilledDay, prefilledTime]);

  if (!isOpen) return null;

  const instrumentsList = ['Piano', 'Vocal', 'Guitar', 'Violin', 'Viola', 'Cello'];

  const levelsList = [
    'Anak-anak (Usia 4 - 8 Tahun)',
    'Remaja (Usia 9 - 16 Tahun)',
    'Dewasa / Hobi / Mahasiswa (17+ Tahun)',
    'Persiapan Ujian ABRSM / Trinity College London',
    'Persiapan Konservatori / Kompetisi Musik'
  ];

  const timeSlots = [
    'Pagi (09:00 - 11:00 WIB)',
    'Siang (13:00 - 15:00 WIB)',
    'Sore (15:30 - 17:30 WIB)',
    'Malam (17:30 - 19:00 WIB)'
  ];

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Step 3 Submission
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if canvas not available
      }
    }
  };

  const handleWhatsAppRedirect = () => {
    const url = createWhatsAppBookingUrl(formData);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ebony/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white w-full max-w-xl rounded-3xl shadow-elevated border border-chiffon-border overflow-hidden my-6 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-ebony hover:bg-oat border border-chiffon-border transition-colors shadow-subtle"
          aria-label="Tutup Formulir"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-ebony to-ebony-800 p-6 sm:p-8 text-white">
          <div className="space-y-1 pr-8">
            <span className="text-[10px] uppercase tracking-widest text-brass font-bold">
              Bima Piano • Dago Bandung
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Jadwalkan Trial Class
            </h3>
            <p className="text-xs sm:text-sm text-chiffon-border/90">
              Sesi konsultasi & pengenalan instrumen langsung bersama pengajar.
            </p>
          </div>

          {/* 3-Step Progress Indicator */}
          {!isSubmitted && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
              {[
                { num: 1, label: 'Instrumen' },
                { num: 2, label: 'Jadwal' },
                { num: 3, label: 'Data Diri' },
              ].map((s, idx) => (
                <div key={s.num} className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step === s.num
                        ? 'bg-brass text-ebony ring-4 ring-brass/20'
                        : step > s.num
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/20 text-white/60'
                    }`}
                  >
                    {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </div>
                  <span className="text-xs font-medium hidden sm:inline text-white/90">
                    {s.label}
                  </span>
                  {idx < 2 && (
                    <div className="w-8 sm:w-12 h-[1px] bg-white/20 mx-1" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          
          {/* SUCCESS STATE */}
          {isSubmitted ? (
            <div className="text-center py-6 space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center shadow-subtle">
                <Sparkles className="w-8 h-8 text-emerald-600" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-2xl font-bold text-ebony">
                  Pendaftaran Trial Terkirim!
                </h4>
                <p className="text-xs sm:text-sm text-smoky-text max-w-md mx-auto leading-relaxed">
                  Terima kasih, <strong>{formData.studentName || 'Calon Siswa'}</strong>. Kami telah menyiapkan pesan konfirmasi otomatis untuk admin Bima Piano.
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-oat-light border border-chiffon-border text-left text-xs space-y-1.5 max-w-md mx-auto">
                <div className="flex justify-between py-1 border-b border-chiffon-border/60">
                  <span className="text-smoky-text">Instrumen:</span>
                  <span className="font-bold text-ebony">{formData.instrument}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-chiffon-border/60">
                  <span className="text-smoky-text">Jenjang:</span>
                  <span className="font-semibold text-slate-text">{formData.level}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-chiffon-border/60">
                  <span className="text-smoky-text">Jadwal:</span>
                  <span className="font-semibold text-slate-text">{formData.preferredDay}, {formData.preferredTime}</span>
                </div>
                {formData.teacherName && (
                  <div className="flex justify-between py-1">
                    <span className="text-smoky-text">Pilihan Guru:</span>
                    <span className="font-semibold text-slate-text">{formData.teacherName}</span>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Action Button */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full inline-flex items-center justify-center gap-3 py-4 rounded-xl bg-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-subtle hover:bg-emerald-700 transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                  <span>Kirim Pesan ke WhatsApp Admin</span>
                </button>

                <p className="text-[11px] text-smoky-text">
                  Atau simpan nomor WhatsApp resmi kami di <strong>+62 857 2131 1164</strong>
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="text-xs text-smoky-text hover:text-ebony underline"
                >
                  Selesai & Tutup Jendela
                </button>
              </div>
            </div>
          ) : (
            
            /* STEP BY STEP FORM */
            <form onSubmit={handleNextStep} className="space-y-6">
              
              {/* STEP 1: Instrument & Level */}
              {step === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  
                  {/* Choose Instrument */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider flex items-center gap-1.5">
                      <Music className="w-3.5 h-3.5 text-brass-dark" />
                      <span>1. Pilih Instrumen Musik:</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {instrumentsList.map((inst) => (
                        <button
                          key={inst}
                          type="button"
                          onClick={() => setFormData({ ...formData, instrument: inst })}
                          className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                            formData.instrument === inst
                              ? 'bg-ebony text-brass border-ebony shadow-subtle'
                              : 'bg-white text-slate-text border-chiffon-border hover:bg-oat'
                          }`}
                        >
                          {inst}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Choose Level */}
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-brass-dark" />
                      <span>2. Jenjang / Usia Calon Siswa:</span>
                    </label>
                    <div className="space-y-2">
                      {levelsList.map((lvl) => (
                        <label
                          key={lvl}
                          className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                            formData.level === lvl
                              ? 'bg-brass-50 border-brass text-ebony font-semibold'
                              : 'bg-white border-chiffon-border text-slate-text hover:bg-oat-light'
                          }`}
                        >
                          <input
                            type="radio"
                            name="level"
                            checked={formData.level === lvl}
                            onChange={() => setFormData({ ...formData, level: lvl })}
                            className="text-brass focus:ring-brass"
                          />
                          <span>{lvl}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* STEP 2: Preferred Day & Time */}
              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  
                  {/* Day Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brass-dark" />
                      <span>Pilih Hari Belajar yang Diinginkan:</span>
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {daysOfWeek.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredDay: d })}
                          className={`py-2.5 px-2 rounded-xl border text-xs font-semibold text-center transition-all ${
                            formData.preferredDay === d
                              ? 'bg-ebony text-brass border-ebony shadow-subtle'
                              : 'bg-white text-slate-text border-chiffon-border hover:bg-oat'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slot Selection */}
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider">
                      Rentang Waktu:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {timeSlots.map((ts) => (
                        <button
                          key={ts}
                          type="button"
                          onClick={() => setFormData({ ...formData, preferredTime: ts })}
                          className={`p-3 rounded-xl border text-xs font-medium text-left transition-all ${
                            formData.preferredTime === ts
                              ? 'bg-brass-50 border-brass text-ebony font-bold'
                              : 'bg-white border-chiffon-border text-slate-text hover:bg-oat-light'
                          }`}
                        >
                          {ts}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Teacher Preference */}
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider">
                      Pilihan Pengajar (Opsional):
                    </label>
                    <select
                      value={formData.teacherName}
                      onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                      className="w-full p-3 rounded-xl bg-white border border-chiffon-border text-xs text-slate-text focus:border-brass focus:ring-1 focus:ring-brass"
                    >
                      <option value="">Rekomendasi dari Bima Piano (Bebas)</option>
                      {teachersData.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name} ({t.category})
                        </option>
                      ))}
                    </select>
                  </div>

                </div>
              )}

              {/* STEP 3: Student & Parent Contact Info */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  
                  <div>
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider block mb-1">
                      Nama Calon Murid *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Gabriella / Michael"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full p-3 rounded-xl bg-white border border-chiffon-border text-xs sm:text-sm text-slate-text focus:border-brass focus:ring-1 focus:ring-brass"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider block mb-1">
                      Nama Orang Tua / Wali (Untuk Siswa Anak/Remaja)
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Ibu Rina / Bpk. Hendra"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full p-3 rounded-xl bg-white border border-chiffon-border text-xs sm:text-sm text-slate-text focus:border-brass focus:ring-1 focus:ring-brass"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider block mb-1 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-brass-dark" />
                      <span>Nomor WhatsApp Aktif *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={formData.phoneWA}
                      onChange={(e) => setFormData({ ...formData, phoneWA: e.target.value })}
                      className="w-full p-3 rounded-xl bg-white border border-chiffon-border text-xs sm:text-sm text-slate-text focus:border-brass focus:ring-1 focus:ring-brass"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ebony uppercase tracking-wider block mb-1">
                      Catatan / Pengalaman Musik Sebelumnya (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Pernah belajar otodidak / baru pertama kali / persiapan ujian..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full p-3 rounded-xl bg-white border border-chiffon-border text-xs sm:text-sm text-slate-text focus:border-brass focus:ring-1 focus:ring-brass"
                    />
                  </div>

                </div>
              )}

              {/* Navigation Buttons */}
              <div className="pt-4 border-t border-chiffon-border flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-chiffon-border text-xs font-semibold text-slate-text hover:bg-oat"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Kembali</span>
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brass text-ebony font-bold text-xs uppercase tracking-wider shadow-subtle hover:bg-brass-hover hover:shadow-brass-glow transition-all ml-auto"
                >
                  <span>{step === 3 ? 'Kirim Pendaftaran Trial' : 'Langkah Berikutnya'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
