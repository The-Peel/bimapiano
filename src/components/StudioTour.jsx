import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, Compass, Shield, Sparkles, ExternalLink } from 'lucide-react';
import { studioData } from '../data/studio';
import { BIMA_WHATSAPP_NUMBER, BIMA_PHONE_TEL, BIMA_PHONE_DISPLAY } from '../utils/whatsapp';

export default function StudioTour({ onOpenBooking }) {
  return (
    <section id="studio" className="py-24 bg-white border-b border-chiffon-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-oat border border-chiffon-border">
            <Compass className="w-3.5 h-3.5 text-brass-dark" />
            <span className="text-xs font-semibold text-brass-dark uppercase tracking-widest">
              Studio & Facilities
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ebony tracking-tight">
            Suasana Studio & Fasilitas Akustik di Dago
          </h2>

          <p className="text-sm sm:text-base text-smoky-text leading-relaxed">
            Berada di lingkungan asri dan tenang di kawasan Dago Bandung, Bima Piano dirancang untuk memberikan kenyamanan maksimal bagi proses belajar dan penghayatan musik.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {studioData.facilities.map((fac, idx) => (
            <div
              key={idx}
              className="group rounded-2xl bg-white border border-chiffon-border overflow-hidden shadow-subtle hover-lift flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-oat">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ebony/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brass">
                      Fasilitas 0{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-base font-bold text-ebony group-hover:text-brass-dark transition-colors">
                    {fac.title}
                  </h3>
                  <p className="text-xs text-smoky-text leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Location & Map Section */}
        <div className="rounded-3xl bg-oat-light border border-chiffon-border p-6 sm:p-10 shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Contact Info & Hours */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-widest text-brass-dark font-bold">
                  Lokasi & Kontak Resmi
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ebony">
                  Kunjungi Studio Bima Piano
                </h3>
              </div>

              {/* Address Card */}
              <div className="p-4 rounded-2xl bg-white border border-chiffon-border space-y-1.5 shadow-subtle">
                <div className="flex items-center gap-2 text-xs font-bold text-ebony">
                  <MapPin className="w-4 h-4 text-brass-dark shrink-0" />
                  <span>{studioData.address.line1}</span>
                </div>
                <p className="text-xs text-smoky-text pl-6 leading-relaxed">
                  {studioData.address.line2}, {studioData.address.city}
                </p>
                <p className="text-[11px] text-brass-dark pl-6 italic">
                  {studioData.address.notes}
                </p>
              </div>

              {/* Quick Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${BIMA_PHONE_TEL}`}
                  className="p-3.5 rounded-xl bg-white border border-chiffon-border hover:border-brass flex items-center gap-3 transition-colors shadow-subtle"
                >
                  <div className="w-8 h-8 rounded-lg bg-oat flex items-center justify-center text-ebony shrink-0">
                    <Phone className="w-4 h-4 text-brass-dark" />
                  </div>
                  <div>
                    <span className="text-[10px] text-smoky-text uppercase font-semibold block">Telepon</span>
                    <span className="text-xs font-bold text-ebony">{BIMA_PHONE_DISPLAY}</span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${BIMA_WHATSAPP_NUMBER}?text=Halo%20Bima%20Piano%2C%20saya%20ingin%20konsultasi%20jadwal.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-white border border-chiffon-border hover:border-brass flex items-center gap-3 transition-colors shadow-subtle"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-smoky-text uppercase font-semibold block">WhatsApp</span>
                    <span className="text-xs font-bold text-ebony">+62 857 2131 1164</span>
                  </div>
                </a>
              </div>

              {/* Operating Hours */}
              <div className="p-4 rounded-2xl bg-white border border-chiffon-border space-y-2 shadow-subtle">
                <div className="flex items-center gap-2 text-xs font-bold text-ebony uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-brass-dark" />
                  <span>Jam Operasional Studio:</span>
                </div>
                <div className="space-y-1 text-xs">
                  {studioData.operatingHours.map((item, idx) => (
                    <div key={idx} className="flex justify-between py-1 border-b border-chiffon-border/50 last:border-0 text-slate-text">
                      <span className="font-medium text-smoky-text">{item.days}</span>
                      <span className="font-semibold text-ebony">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Button */}
              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brass text-ebony font-bold text-xs uppercase tracking-wider shadow-subtle hover:bg-brass-hover hover:shadow-brass-glow transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Reservasi Jadwal Trial di Studio</span>
                </button>
              </div>

            </div>

            {/* Right: Embedded Google Maps & Direct Pin */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden border border-chiffon-border shadow-elevated bg-white">
                
                {/* Responsive Map Embed */}
                <div className="aspect-[4/3] sm:aspect-[16/10] w-full relative">
                  <iframe
                    title="Peta Lokasi Bima Piano Ranggagempol Dago Bandung"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.970366606013!2d107.6117366750438!3d-6.894161393105021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e64e565bf5bb%3A0x8dd0cb774f260383!2sJl.%20Ranggagempol%20No.5%2C%20Citarum%2C%20Kec.%20Bandung%20Wetan%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040115!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>

                {/* Floating Map Footer with External Link */}
                <div className="p-4 bg-white border-t border-chiffon-border flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold text-ebony">
                      Jl. Ranggagempol No. 5, Dago — Bandung
                    </span>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Jl.+Ranggagempol+No.5,+Bandung"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ebony text-brass text-xs font-semibold hover:bg-brass hover:text-ebony transition-colors shrink-0"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
