'use client';

// -----------------------------------------------------------------------------
//  BOTON FLOTANTE DE WHATSAPP
// -----------------------------------------------------------------------------

export default function WhatsAppButton() {
  return (
    <>
{/* --- BOTÓN WHATSAPP --- */}
<a 
  href="https://wa.me/56966862346" 
  target="_blank" 
  className="pill-whatsapp"
  style={{ 
    position: 'fixed', bottom: '100px', right: '30px', backgroundColor: '#23583A', 
    padding: '12px 24px', borderRadius: '50px', display: 'flex', justifyContent: 'center', 
    alignItems: 'center', gap: '12px', textDecoration: 'none', zIndex: 100, 
    boxShadow: '0 10px 20px rgba(0,0,0,0.3)', color: 'white', fontWeight: '700' 
  }}
>
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 0 1-13 8l-4 1 1-4A9 9 0 1 1 21 12z"/>
    <path d="M9 10h6"/>
    <path d="M9 14h4"/>
  </svg>
  <span style={{ fontSize: '15px' }}>¿Cómo puedo ayudarte?</span>
</a>
    </>
  );
}
