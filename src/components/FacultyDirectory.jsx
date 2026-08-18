import React, { useState } from 'react';
import { Search, Award, Sparkles, ArrowRight, UserCheck } from 'lucide-react';
import { teachersData } from '../data/teachers';

export default function FacultyDirectory({ onSelectTeacher }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: 'Semua Pengajar' },
    { id: 'Piano', label: 'Piano' },
    { id: 'Vocal', label: 'Vocal' },
    { id: 'Guitar', label: 'Guitar' },
    { id: 'Strings', label: 'Strings (Biola, Viola, Cello)' },
  ];

  const filteredTeachers = teachersData.filter((teacher) => {
    const matchesCategory =
      selectedFilter === 'all' ||
      teacher.category.toLowerCase() === selectedFilter.toLowerCase() ||
      teacher.instruments.some((inst) =>
        inst.toLowerCase().includes(selectedFilter.toLowerCase())
      );

    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.credentials.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="pengajar" className="py-24 bg-oat-light/60 border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-chiffon-border shadow-subtle">
            <UserCheck className="w-3.5 h-3.5 text-brass-dark" />
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              Faculty Directory
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ebony tracking-tight">
            Dewan Pengajar Berkualifikasi Konservatori
          </h2>

          <p className="text-sm sm:text-base text-smoky-text leading-relaxed">
            Dipimpin oleh para musisi berpendidikan formal dari institut musik terkemuka di Eropa, Australia, dan Asia yang berdedikasi membimbing potensi musikal setiap siswa.
          </p>
        </div>

        {/* Filter Pills & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedFilter === tab.id
                    ? 'bg-ebony text-brass shadow-subtle'
                    : 'bg-white text-slate-text border border-chiffon-border hover:bg-oat'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-smoky-text absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau instrumen..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-chiffon-border text-xs sm:text-sm text-slate-text placeholder:text-smoky-text/70 focus:border-brass focus:ring-1 focus:ring-brass transition-all"
            />
          </div>

        </div>

        {/* Teacher Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group rounded-2xl bg-white border border-chiffon-border overflow-hidden shadow-subtle hover-lift flex flex-col justify-between"
            >
              <div>
                {/* 4:5 Teacher Photo */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-oat">
                  <img
                    src={teacher.photo}
                    alt={teacher.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ebony/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Instrument Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-ebony uppercase tracking-wider border border-chiffon-border">
                    {teacher.category}
                  </div>

                  {/* Name & Title on Image Bottom */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-serif text-lg font-bold text-white leading-snug">
                      {teacher.name}
                    </h3>
                    <p className="text-[11px] text-brass-light font-medium line-clamp-1">
                      {teacher.title}
                    </p>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start gap-2 text-xs text-slate-text">
                    <Award className="w-3.5 h-3.5 text-brass-dark shrink-0 mt-0.5" />
                    <p className="text-[11px] text-smoky-text line-clamp-2 leading-relaxed">
                      {teacher.credentials}
                    </p>
                  </div>

                  {/* Specialties Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {teacher.specialties.slice(0, 2).map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-oat text-slate-text font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Profile Action */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => onSelectTeacher(teacher)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-chiffon-border bg-oat-light text-ebony font-semibold text-xs uppercase tracking-wider hover:bg-brass hover:border-brass hover:text-ebony transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brass-dark" />
                  <span>Lihat Profil & Karya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTeachers.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-chiffon-border p-8">
            <p className="text-sm text-smoky-text">
              Tidak ditemukan profil pengajar dengan kata kunci "{searchQuery}".
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
