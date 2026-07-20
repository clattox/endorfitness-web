import type { Metadata } from 'next';
import { Bebas_Neue } from 'next/font/google';
import Link from 'next/link';

// Fuente display condensada — la usamos SOLO para titulares grandes,
// el cuerpo de texto sigue en system-ui para no pelear con el resto del sitio.
const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Dojo Ichigeki Cañete | Endorfitness',
  description:
    'Karate Kyokushin y Kickboxing Ichigeki en Cañete. Entrenamos el cuerpo, fortalecemos el carácter.',
};

// Paleta propia del dojo — deliberadamente NO reutiliza las variables
// --color-brand / --bg-primary del sitio principal, para que se note
// la separación de marca que pidió el cliente.
export const DOJO = {
  black: '#0B0B0C',
  redDark: '#7A0A1D',
  red: '#C4122E',
  paper: '#F4F0E6',
  grey: '#9A9690',
};

export default function DojoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={bebas.variable}
      style={{
        backgroundColor: DOJO.black,
        color: DOJO.paper,
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      {/* --- MINI NAV: separa claramente que estamos "saliendo" del sitio del gym --- */}
      <nav
        style={{
          padding: '18px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          borderBottom: `1px solid rgba(244,240,230,0.12)`,
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: '12px',
            letterSpacing: '1px',
            color: DOJO.grey,
            textDecoration: 'none',
            textTransform: 'uppercase',
          }}
        >
          ← Endorfitness
        </Link>
        <Link
          href="/dojo-ichigeki"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            letterSpacing: '1px',
            color: DOJO.paper,
            textDecoration: 'none',
          }}
        >
          DOJO ICHIGEKI <span style={{ color: DOJO.red }}>CAÑETE</span>
        </Link>
      </nav>

      {children}

      {/* --- CTA WHATSAPP: mismo patrón del sitio principal para mantener conversión --- */}
      <a
        href="https://wa.me/56966862346"
        target="_blank"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: DOJO.red,
          padding: '12px 24px',
          borderRadius: '50px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          zIndex: 100,
          boxShadow: '0 10px 24px rgba(196,18,46,0.4)',
          color: DOJO.paper,
          fontWeight: 700,
          fontSize: '14px',
        }}
      >
        Consultar cupo
      </a>
    </div>
  );
}
