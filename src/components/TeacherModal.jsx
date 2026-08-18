import React from 'react';
import { X, Award, BookOpen, Calendar, Clock, Video, CheckCircle, Sparkles, MessageCircle } from 'lucide-react';
import { BIMA_WHATSAPP_NUMBER } from '../utils/whatsapp';

export default function TeacherModal({ teacher, onClose, onBookWithTeacher }) {
  if (!teacher) return null;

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
          aria-label="Tutup Detail Guru"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Banner with Photo */}
        <div className="relative bg-gradient-to-r from-ebony via-ebony-800 to-ebony-950 p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden shrink-0 border-2 border-brass shadow-elevated bg-ebony-900">
              <img
                src={teacher.photo}
                alt={teacher.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center sm:text-left space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brass/20 text-brass text-[11px] font-semibold uppercase tracking-wider border border-brass/30">
                {teacher.category} Faculty
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {teacher.name}
              </h3>
              <p className="text-xs sm:text-sm text-brass-light font-medium">
                {teacher.title}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 pt-1 text-xs text-chiffon-border">
                <Award className="w-3.5 h-3.5 text-brass" />
                <span>{teacher.experience}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          
          {/* Credentials Card */}
          <div className="p-4 rounded-2xl bg-oat-light border border-chiffon-border space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-text uppercase tracking-wider">
              <Award className="w-4 h-4 text-brass-dark" />
              <span>Gelar Akademis & Kualifikasi Resmi:</span>
            </div>
            <p className="text-xs sm:text-sm text-ebony font-semibold leading-relaxed">
              {teacher.credentials}
            </p>
          </div>

          {/* Biography */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-ebony uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brass-dark" />
              <span>Biografi & Rekam Jejak</span>
            </h4>
            <p className="text-xs sm:text-sm text-smoky-text leading-relaxed">
              {teacher.bio}
            </p>
          </div>

          {/* Philosophy */}
          <div className="p-4 rounded-2xl bg-brass-50 border border-brass-light/50 italic text-xs sm:text-sm text-ebony leading-relaxed">
            <span className="font-serif text-lg font-bold text-brass-dark not-italic mr-1">“</span>
            {teacher.philosophy}
            <span className="font-serif text-lg font-bold text-brass-dark not-italic ml-1">”</span>
          </div>

          {/* Video Showcase Highlight */}
          {teacher.videoHighlight && (
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-ebony uppercase tracking-wider flex items-center gap-2">
                <Video className="w-4 h-4 text-brass-dark" />
                <span>Cuplikan Penampilan / Karya Musik</span>
              </h4>
              <div className="p-4 rounded-2xl bg-ebony text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-ebony-800">
                <div className="space-y-1">
                  <span className="text-[10px] text-brass uppercase tracking-widest font-semibold block">
                    {teacher.videoHighlight.platform}
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-white">
                    {teacher.videoHighlight.title}
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brass text-ebony text-xs font-semibold shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{teacher.videoHighlight.duration}</span>
                </div>
              </div>
            </div>
          )}

          {/* Specialties */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-ebony uppercase tracking-wider">
              Spesialisasi Pengajaran
            </h4>
            <div className="flex flex-wrap gap-2">
              {teacher.specialties.map((spec, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-chiffon-border text-xs font-medium text-slate-text shadow-subtle"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-brass-dark" />
                  <span>{spec}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Weekly Schedule Availability */}
          <div className="space-y-2 pt-2">
            <h4 className="text-sm font-bold text-ebony uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brass-dark" />
              <span>Jadwal Mengajar di Studio Dago</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {teacher.schedules.map((sch, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-chiffon-border bg-oat-light flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-ebony">{sch.day}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        sch.status === 'Available'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {sch.status}
                    </span>
                  </div>
                  <p className="text-xs text-smoky-text mt-1">{sch.time}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-oat-light border-t border-chiffon-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href={`https://wa.me/${BIMA_WHATSAPP_NUMBER}?text=Halo%20Bima%20Piano%2C%20saya%20tertarik%20dengan%20profil%20pengajar%20${encodeURIComponent(teacher.name)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-chiffon-border bg-white text-slate-text hover:bg-oat text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4 text-emerald-700" />
            <span>Tanya via WhatsApp</span>
          </a>

          <button
            onClick={() => {
              onClose();
              onBookWithTeacher(teacher);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-brass text-ebony-950 font-bold text-xs uppercase tracking-wider shadow-subtle hover:bg-brass-hover hover:shadow-brass-glow transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Pilih Guru & Jadwalkan Sesi</span>
          </button>
        </div>

      </div>
    </div>
  );
}
