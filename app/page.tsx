'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionValores from './components/SectionValores';
import SectionPlanes from './components/SectionPlanes';
import SectionPorQue from './components/SectionPorQue';
import CTAFinal from './components/CTAFinal';
import DiagonalDivider from './components/DiagonalDivider';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const ATTENDANCE_SYSTEM_ENABLED = false; // Temporalmente desactivado — cambiar a true para reactivar el registro de asistencia

  const heroImages = [
    '/Images/gym-hero1.jpeg',
    '/Images/gym-hero2.jpeg',
    '/Images/gym-hero3.jpeg',
    '/Images/gym-hero4.jpeg',
    '/Images/gym-grupal2.jpg',
  ];

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => {
        setSent(false);
        setShowForm(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [sent]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const { error } = await supabase.from("control_atencion").insert([
        {
          nombre_usuario: formData.get("nombre"),
          email_usuario: formData.get("email"),
          profesional_asignado: "Cata",
        },
      ]);
      if (error) throw error;
      setSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'system-ui, sans-serif', position: 'relative', overflowX: 'hidden', backgroundColor: 'var(--bg-primary)' }}>

      <Navbar hoveredLink={hoveredLink} setHoveredLink={setHoveredLink} />

      <Hero
        currentImage={currentImage}
        setCurrentImage={setCurrentImage}
        heroImages={heroImages}
        showForm={showForm}
        setShowForm={setShowForm}
        sent={sent}
        loading={loading}
        handleSubmit={handleSubmit}
        ATTENDANCE_SYSTEM_ENABLED={ATTENDANCE_SYSTEM_ENABLED}
      />

      <DiagonalDivider fill="#D85A30" />
      <SectionValores />
      <DiagonalDivider fill="#D85A30" flip />
      <SectionPlanes />
      <DiagonalDivider fill="#1a1a1a" />
      <SectionPorQue />
      <DiagonalDivider fill="#D85A30" />
      <CTAFinal />

      <WhatsAppButton />

      <Footer />

    </div>
  );
}
