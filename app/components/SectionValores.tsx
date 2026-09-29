'use client';

import { useEffect } from 'react';

// -----------------------------------------------------------------------------
//  SECCION: MAS QUE UN ESTUDIO — 4 valores con numeracion grande
//  Estilos en el <style> del final (misma convencion que Navbar/Hero).
// -----------------------------------------------------------------------------

const VALORES = [
  {
    title: 'ESPACIO SEGURO',
    text: 'Entrena sin presiones en un ambiente diseñado para tu comodidad y respeto.',
  },
  {
    title: 'SISTEMA DE HORARIOS',
    text: 'Cupos asegurados mediante nuestro sistema flexible de registro inteligente.',
  },
  {
    title: 'COMUNIDAD',
    text: 'No entrenas sola, te integras a un grupo que celebra cada uno de tus avances.',
  },
  {
    title: 'PLANIFICACIÓN',
    text: 'Entrena con propósito bajo la guía de profesionales en cada paso.',
  },
];

export default function SectionValores() {
  // Reveal al entrar en viewport (IntersectionObserver, threshold 0.15)
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-fast, .reveal-title');

    // Sin IntersectionObserver (Safari < 12.1, webviews antiguas) se revela al
    // instante: si no, el contenido quedaria invisible para siempre y el error
    // se llevaria por delante el render completo de la pagina.
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
{/* --- SECCIÓN: MÁS QUE UN ESTUDIO (valores en grid de 4 columnas) --- */}
<section className="ef-valores" id="valores">
  <img src="/Images/deco/dumbbell.svg" alt="" aria-hidden="true" className="ef-valores__deco ef-valores__deco--dumbbell" />
  <img src="/Images/deco/weight-plate.svg" alt="" aria-hidden="true" className="ef-valores__deco ef-valores__deco--plate" />
  <div className="ef-valores__inner">

    {/* El reveal vive en el eyebrow y el H2 (reveal-title con delay), ya no en
        el header: asi el titulo entra con su propio slide up y su stagger. */}
    <header className="ef-valores__head">
      <span className="label-eyebrow reveal-title">NUESTRO ENFOQUE</span>
      <h2 className="heading-display ef-valores__h2 reveal-title delay-1">
        MÁS QUE UN <span className="ef-valores__accent">ESTUDIO</span>
      </h2>
    </header>

    <div className="ef-valores__grid">
      {VALORES.map((valor, i) => (
        <div
          key={valor.title}
          className="valor-item reveal"
          style={{ transitionDelay: `${i * 80}ms` }}
        >
          <div className="valor-numero-display">{String(i + 1).padStart(2, '0')}</div>
          <h3 className="valor-titulo">{valor.title}</h3>
          <p className="valor-texto">{valor.text}</p>
        </div>
      ))}
    </div>

  </div>
</section>

<style>{`
  /* --- Seccion: MAS QUE UN ESTUDIO --- */
  .ef-valores {
    position: relative;
    overflow: hidden;
    background-color: #D85A30;
    padding-block: var(--space-section-desktop);
    padding-inline: var(--padding-inline);
  }
  .ef-valores__inner {
    max-width: var(--max-width);
    margin: 0 auto;
  }
  .ef-valores__head {
    max-width: 760px;
    margin-bottom: 80px;
  }
  .ef-valores__h2 {
    margin: 16px 0 0;
    font-size: clamp(2.5rem, 4vw, 4rem);
    color: var(--text-primary);
  }
  .ef-valores__accent {
    color: var(--color-brand);
  }
  .ef-valores__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 48px;
  }

  /* --- Item de valor --- */
  /* Numero grande tenue: elemento visual principal del item */
  .valor-numero-display {
    font-family: var(--font-display);
    font-size: 4rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.04em;
    color: rgba(216, 90, 48, 0.12);
    margin-bottom: 20px;
    transition: color 220ms ease;
  }
  .valor-item:hover .valor-numero-display {
    color: rgba(216, 90, 48, 0.28);
  }
  .valor-titulo {
    position: relative;
    margin: 0 0 12px;
    padding-bottom: 12px;
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    text-transform: uppercase;
    color: var(--text-primary);
  }
  /* Linea naranja bajo el titulo (aparece en hover) */
  .valor-titulo::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 24px;
    height: 2px;
    background: var(--color-brand);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 220ms ease;
  }
  .valor-item:hover .valor-titulo::after {
    transform: scaleX(1);
  }
  .valor-texto {
    margin: 0;
    font-family: var(--font-body);
    font-size: 0.875rem;
    line-height: 1.65;
    color: var(--text-muted);
  }

  /* --- Tablet (<=1024px): 2x2 --- */
  @media (max-width: 1024px) {
    .ef-valores__grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  /* --- Mobile (<=640px): 1 columna --- */
  @media (max-width: 640px) {
    .ef-valores {
      padding-block: var(--space-section-mobile);
    }
    .ef-valores__head {
      margin-bottom: 48px;
    }
    .ef-valores__grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }

  /* --- Decoraciones de fondo (SVG en public/Images/deco) --- */
  .ef-valores__deco {
    position: absolute;
    pointer-events: none;
    user-select: none;
  }
  .ef-valores__deco--dumbbell {
    right: -60px;
    top: 50%;
    transform: translateY(-50%);
    width: clamp(280px, 30vw, 480px);
    opacity: 0.055;
    filter: brightness(0) invert(1);
  }
  .ef-valores__deco--plate {
    left: -80px;
    bottom: -40px;
    width: clamp(180px, 18vw, 300px);
    opacity: 0.04;
    filter: brightness(0) invert(1);
  }

  /* --- Tema naranja: textos en blanco sobre el fondo #D85A30 --- */
  .ef-valores .label-eyebrow {
    color: rgba(255, 255, 255, 0.95);
  }
  .ef-valores .ef-valores__h2 {
    color: #ffffff;
  }
  .ef-valores .ef-valores__accent {
    color: #1a1a1a;
  }
  .ef-valores .valor-numero-display {
    color: rgba(255, 255, 255, 0.15);
  }
  .ef-valores .valor-item:hover .valor-numero-display {
    color: rgba(255, 255, 255, 0.30);
  }
  .ef-valores .valor-titulo {
    color: #ffffff;
  }
  .ef-valores .valor-titulo::after {
    background: rgba(255, 255, 255, 0.6);
  }
  .ef-valores .valor-texto {
    color: rgba(255, 255, 255, 0.95);
  }
`}</style>
    </>
  );
}
