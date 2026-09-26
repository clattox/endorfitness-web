'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

// -----------------------------------------------------------------------------
//  NAVBAR - Navegacion principal (logo + badge Acondicionamiento)
//  Fixed + blur al hacer scroll. Logo en tipografia display, CTA tipo pill.
// -----------------------------------------------------------------------------

/**
 * Props conservadas por compatibilidad con `app/page.tsx` (que sigue pasandolas).
 * El hover del badge ahora se resuelve 100% con CSS (:hover), por lo que este
 * componente ya no las consume; se dejan opcionales para no romper el caller.
 */
interface NavbarProps {
  hoveredLink?: string | null;
  setHoveredLink?: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function Navbar(_props: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    // Estado correcto tambien si la pagina carga/recarga ya con scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
{/* --- NAVEGACIÓN --- */}
<nav className={scrolled ? 'ef-nav ef-nav--scrolled' : 'ef-nav'}>
  <div className="ef-nav__inner">
    <div className="ef-nav__logo">
      <Image
        src="/logo-navbar.png"
        alt="Endorfitness"
        width={40}
        height={40}
        className="ef-nav__logo-img"
        priority
      />
      <span className="ef-nav__logo-text">
        ESTUDIO <span className="ef-nav__logo-brand">ENDORFITNESS</span>
      </span>
    </div>

    <a href="#planes" className="ef-nav__cta">
      ACONDICIONAMIENTO
    </a>
  </div>
</nav>

<style>{`
  /* --- Contenedor fijo (transparente sobre el contenido) --- */
  .ef-nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 50;
    background-color: transparent;
    border-bottom: 1px solid transparent;
    font-family: var(--font-body);
    transition: background-color 300ms ease, border-color 300ms ease;
  }
  /* --- Estado con scroll: blanco translucido + blur --- */
  .ef-nav--scrolled {
    background-color: rgba(255, 255, 255, 0.88);
    border-bottom-color: rgba(17, 17, 17, 0.07);
    -webkit-backdrop-filter: blur(16px);
    backdrop-filter: blur(16px);
  }
  /* --- Fila interna (logo izquierda / CTA derecha) --- */
  .ef-nav__inner {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    max-width: var(--max-width);
    margin: 0 auto;
    padding-inline: clamp(1.25rem, 4vw, 4rem);
    height: 80px;
  }
  /* --- Logo --- */
  .ef-nav__logo {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    color: var(--text-primary);
  }
  .ef-nav__logo-text {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 15px;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 300ms ease;
  }
  .ef-nav__logo-brand {
    color: var(--color-brand);
    transition: color 300ms ease;
  }
  .ef-nav__logo-img {
    transition: filter 300ms ease;
  }
  /* --- Navbar transparente (sin scroll): el logo va en blanco sobre el hero --- */
  .ef-nav:not(.ef-nav--scrolled) .ef-nav__logo-text {
    color: #FFFFFF;
  }
  .ef-nav:not(.ef-nav--scrolled) .ef-nav__logo-brand {
    color: #FFFFFF;
  }
  .ef-nav:not(.ef-nav--scrolled) .ef-nav__logo-img {
    filter: brightness(0) invert(1);
  }
  /* --- CTA badge --- */
  .ef-nav__cta {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background-color: var(--color-brand);
    color: #FFFFFF;
    border-radius: var(--radius-pill);
    padding: 0.65rem 1.25rem;
    font-family: var(--font-body);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
    transition: background-color 220ms ease-out, transform 220ms ease-out;
  }
  .ef-nav__cta:hover {
    background-color: var(--color-brand-dark);
    transform: translateY(-1px);
  }
  /* --- Mobile: una sola fila (no columna) --- */
  @media (max-width: 768px) {
    .ef-nav__inner {
      height: 68px;
    }
    .ef-nav__logo-text {
      font-size: 13px;
    }
  }
  /* --- Pantallas angostas: compactar para mantener la fila --- */
  @media (max-width: 480px) {
    .ef-nav__inner {
      padding-inline: 1rem;
      gap: 8px;
    }
    .ef-nav__logo-text {
      font-size: 12px;
    }
    .ef-nav__cta {
      padding: 0.5rem 0.8rem;
      font-size: 10px;
      letter-spacing: 0.05em;
    }
  }
  /* --- Telefonos muy angostos (<=375px): mismo criterio del diseño anterior --- */
  @media (max-width: 375px) {
    .ef-nav__logo-text {
      font-size: 11px;
    }
    .ef-nav__cta {
      padding: 0.45rem 0.75rem;
      font-size: 9px;
      letter-spacing: 0.04em;
    }
  }
`}</style>
    </>
  );
}
