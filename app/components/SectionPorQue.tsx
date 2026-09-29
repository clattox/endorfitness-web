'use client';

import { useEffect } from 'react';

// -----------------------------------------------------------------------------
//  SECCION: POR QUE ELEGIRNOS — editorial a 2 columnas (texto + 3 razones)
//  Estilos en el <style> del final (misma convencion que Navbar/Hero).
// -----------------------------------------------------------------------------

const RAZONES = [
  {
    title: 'ALTO RENDIMIENTO',
    text: 'Programas diseñados para maximizar tus capacidades físicas mediante el control metabólico.',
  },
  {
    title: 'STAFF EXPERTO',
    text: 'Atención personalizada con profesionales dedicados a guiar cada paso de tu entrenamiento.',
  },
  {
    title: 'ESTAMOS EN CAÑETE',
    text: 'Un espacio equipado con tecnología de punta para tu bienestar físico y mental.',
  },
];

export default function SectionPorQue() {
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
{/* --- SECCIÓN: POR QUÉ ELEGIRNOS (2 columnas: editorial + razones) --- */}
<section className="ef-porq" id="porque">
  <img src="/Images/deco/kettlebell.svg" alt="" aria-hidden="true" className="ef-porq__deco ef-porq__deco--kettlebell" />
  <div className="ef-porq__inner">
    <div className="ef-porq__grid">

      {/* Columna izquierda: eyebrow + headline editorial. El reveal vive en cada
          uno (reveal-title), no en la columna, para que entren escalonados. */}
      <div className="ef-porq__left">
        <span className="label-eyebrow reveal-title">POR QUÉ ENDOR</span>
        <h2 className="porq-headline reveal-title delay-1">
          Entrenar mejor empieza por entrenar con propósito.
        </h2>
      </div>

      {/* Columna derecha: 3 razones separadas por linea, sin cards */}
      <div className="ef-porq__right">
        {RAZONES.map((razon, i) => (
          <div
            key={razon.title}
            className="porq-item reveal"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <span className="porq-numero">{String(i + 1).padStart(2, '0')}</span>
            <hr className="porq-divider" />
            <h3 className="porq-titulo">{razon.title}</h3>
            <p className="porq-desc">{razon.text}</p>
          </div>
        ))}
      </div>

    </div>
  </div>
</section>

<style>{`
  /* --- Seccion: POR QUE ELEGIRNOS --- */
  .ef-porq {
    position: relative;
    overflow: hidden;
    background-color: #1a1a1a;
    border-top: 1px solid var(--border-brand);
    padding-block: var(--space-section-desktop);
    padding-inline: var(--padding-inline);
  }
  .ef-porq__inner {
    max-width: var(--max-width);
    margin: 0 auto;
  }
  .ef-porq__grid {
    display: grid;
    grid-template-columns: 45% 55%;
    gap: 64px;
  }
  .porq-headline {
    max-width: 400px;
    margin: 24px 0 0;
    font-family: var(--font-display);
    font-size: clamp(2.25rem, 3.5vw, 3.75rem);
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.04em;
    color: var(--text-primary);
  }
  .ef-porq__right {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  /* --- Bloque de razon --- */
  .porq-numero {
    display: block;
    margin-bottom: 16px;
    font-family: var(--font-display);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: var(--color-brand);
  }
  .porq-divider {
    border: none;
    border-top: 1px solid #D9D9D5;
    margin: 0 0 20px;
  }
  .porq-titulo {
    margin: 0 0 8px;
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    text-transform: uppercase;
    color: var(--text-primary);
  }
  .porq-desc {
    margin: 0;
    font-family: var(--font-body);
    font-size: 0.875rem;
    line-height: 1.65;
    color: var(--text-muted);
  }

  /* --- <=900px: 1 columna (texto arriba, razones abajo) --- */
  @media (max-width: 900px) {
    .ef-porq__grid {
      grid-template-columns: 1fr;
      gap: 48px;
    }
    .porq-headline {
      max-width: 100%;
    }
  }
  /* --- Mobile (<=640px): mismo ritmo vertical que las otras secciones --- */
  @media (max-width: 640px) {
    .ef-porq {
      padding-block: var(--space-section-mobile);
    }
  }

  /* --- Decoraciones de fondo (SVG en public/Images/deco) --- */
  .ef-porq__deco {
    position: absolute;
    pointer-events: none;
    user-select: none;
  }
  .ef-porq__deco--kettlebell {
    right: -40px;
    top: 50%;
    transform: translateY(-50%);
    width: clamp(200px, 20vw, 340px);
    opacity: 0.05;
    filter: brightness(0) invert(1);
  }

  /* --- Tema oscuro: texto en blanco sobre el fondo #1a1a1a --- */
  .ef-porq .porq-headline {
    color: #ffffff;
  }
  .ef-porq .porq-titulo {
    color: #ffffff;
  }
  .ef-porq .porq-desc {
    color: rgba(255, 255, 255, 0.65);
  }
  .ef-porq .label-eyebrow {
    color: var(--color-brand);
  }
  .ef-porq .porq-divider {
    border-top-color: rgba(255, 255, 255, 0.12);
  }
`}</style>
    </>
  );
}
