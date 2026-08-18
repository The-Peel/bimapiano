import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecitalShowcase from './components/RecitalShowcase';
import FacultyDirectory from './components/FacultyDirectory';
import TeacherModal from './components/TeacherModal';
import ScheduleMatrix from './components/ScheduleMatrix';
import NewsSection from './components/NewsSection';
import StudioTour from './components/StudioTour';
import Testimonials from './components/Testimonials';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTeacherModal, setSelectedTeacherModal] = useState(null);

  const [bookingPrefill, setBookingPrefill] = useState({
    instrument: 'Piano',
    teacher: '',
    day: 'Sabtu',
    time: '10:00 - 11:00 WIB',
  });

  const handleOpenGeneralBooking = () => {
    setBookingPrefill({
      instrument: 'Piano',
      teacher: '',
      day: 'Sabtu',
      time: '10:00 - 11:00 WIB',
    });
    setIsBookingOpen(true);
  };

  const handleSelectTeacherForBooking = (teacher) => {
    setSelectedTeacherModal(null);
    setBookingPrefill((prev) => ({
      ...prev,
      instrument: teacher.category || 'Piano',
      teacher: teacher.name,
    }));
    setIsBookingOpen(true);
  };

  const handleBookScheduleSlot = (slot) => {
    setBookingPrefill({
      instrument: slot.instrument,
      teacher: slot.teacher,
      day: slot.day,
      time: slot.time,
    });
    setIsBookingOpen(true);
  };

  const handleExploreRecitals = () => {
    const el = document.getElementById('resital');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-slate-text flex flex-col selection:bg-brass-100 selection:text-ebony">
      
      {/* Navigation */}
      <Navbar onOpenBooking={handleOpenGeneralBooking} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={handleOpenGeneralBooking}
          onExploreRecitals={handleExploreRecitals}
        />

        {/* 2. Recital & Concerts Showcase (Dokumentasi Resital Bima Piano) */}
        <RecitalShowcase
          onOpenTrialBooking={handleOpenGeneralBooking}
        />

        {/* 3. Faculty & Teacher Directory */}
        <FacultyDirectory
          onSelectTeacher={(teacher) => setSelectedTeacherModal(teacher)}
        />

        {/* 4. Schedule & Availability Matrix */}
        <ScheduleMatrix
          onBookSlot={handleBookScheduleSlot}
        />

        {/* 5. Announcements & Educational News Hub */}
        <NewsSection />

        {/* 6. Studio Facilities Tour & Location Dago */}
        <StudioTour
          onOpenBooking={handleOpenGeneralBooking}
        />

        {/* 7. Student & Parent Testimonials */}
        <Testimonials />

      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenGeneralBooking} />

      {/* Modals */}
      <TeacherModal
        teacher={selectedTeacherModal}
        onClose={() => setSelectedTeacherModal(null)}
        onBookWithTeacher={handleSelectTeacherForBooking}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        prefilledInstrument={bookingPrefill.instrument}
        prefilledTeacher={bookingPrefill.teacher}
        prefilledDay={bookingPrefill.day}
        prefilledTime={bookingPrefill.time}
      />

    </div>
  );
}
