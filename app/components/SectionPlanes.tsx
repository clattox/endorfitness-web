'use client';

import { useEffect } from 'react';
import Image from 'next/image';

// -----------------------------------------------------------------------------
//  SECCION PLANES (3 planes presenciales) — Variante 1 "Planes en Accion":
//  3 cards de altura fija con imagen full-bleed de fondo y el contenido
//  (eyebrow, titulo, descripcion, CTA) superpuesto al pie sobre un overlay
//  gradiente. Mismo lenguaje visual que el Hero.
//  Estilos en el <style> del final (misma convencion que Navbar/Hero).
// -----------------------------------------------------------------------------

const PLANES = [
  {
    img: '/Images/gym-hero2.jpeg',
    tag: 'GRUPAL',
    title: 'ENTRENAMIENTO GRUPAL',
    text: 'Entrena con rutinas planificadas mensualmente acompañada de personas con tu misma energía.',
    featured: false,
  },
  {
    img: '/Images/gym-hero4.jpeg',
    tag: 'PERSONALIZADO',
    title: 'ENTRENAMIENTO PERSONALIZADO',
    text: 'Un plan 100% diseñado para tus metas y tu ritmo, con atención exclusiva de un profesional.',
    featured: true,
  },
  {
    img: '/Images/adulto-senior.png',
    tag: 'SENIOR',
    title: 'CLASE PARA ADULTOS SENIOR',
    text: 'Martes y viernes 18:00 hrs. ¡Ven a liberar toda tu energía!',
    featured: false,
  },
];

export default function SectionPlanes() {
  // Reveal al entrar en viewport (IntersectionObserver, threshold 0.15)
  useEffect(() => {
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

    document.querySelectorAll('.reveal, .reveal-fast').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
{/* --- SECCIÓN PLANES: cards full-bleed con contenido superpuesto (Variante 1) --- */}
<section className="ef-planes" id="planes">
  <div className="ef-planes__inner">

    <header className="ef-planes__head reveal-fast">
      <span className="label-eyebrow">ENTRENAMIENTO PARA TI</span>
      <h2 className="heading-display ef-planes__h2">
        PLANES<br />
        <span className="ef-planes__accent">PRESENCIALES</span>
      </h2>
      <p className="ef-planes__sub">Elige la modalidad que mejor se adapta a tus objetivos.</p>
    </header>

    <div className="ef-planes__grid">
      {PLANES.map((plan, i) => (
        // El wrapper lleva el .reveal (600ms de globals.css) para no pisar la
        // transicion de hover del .plan-card (350ms): si ambas clases viven en
        // el mismo elemento, gana una sola declaracion de `transition`.
        <div
          key={plan.title}
          className="ef-planes__cell reveal"
          style={{ transitionDelay: `${i * 100}ms` }}
        >
          <div className={plan.featured ? 'plan-card plan-card--featured' : 'plan-card'}>
            {/* Imagen full-bleed de fondo */}
            <div className="plan-card__bg">
              <Image
                src={plan.img}
                alt={plan.title}
                fill
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                // Next 16: images.qualities por defecto es [75]; un quality=80
                // se coercionaria a 75 con warning y next.config.ts esta fuera de alcance.
                quality={75}
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
            </div>

            {/* Overlay gradiente: oscurece la base para que el texto se lea */}
            <div className="plan-card__overlay" aria-hidden="true" />

            {/* Contenido superpuesto en la parte inferior */}
            <div className="plan-card__content">
              <span className="plan-card__eyebrow">{plan.tag}</span>
              <h3 className="plan-card__title">{plan.title}</h3>
              <p className="plan-card__desc">{plan.text}</p>
              <a className="plan-card__cta" href="#contacto">CONOCER PLAN →</a>
            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>

<style>{`
  /* --- Seccion: PLANES PRESENCIALES (cards full-bleed) --- */
  .ef-planes {
    background-color: var(--bg-primary);
    padding-block: var(--space-section-desktop);
    padding-inline: var(--padding-inline);
  }
  .ef-planes__inner {
    max-width: var(--max-width);
    margin: 0 auto;
  }
  .ef-planes__head {
    max-width: 900px;
  }
  .ef-planes__h2 {
    margin: 16px 0 0;
    font-size: clamp(3rem, 5vw, 4.5rem);
    line-height: 0.92;
    letter-spacing: -0.045em;
    color: var(--text-primary);
  }
  .ef-planes__accent {
    color: var(--color-brand);
  }
  .ef-planes__sub {
    /* Sin preflight de Tailwind el <p> conserva su margen de navegador:
       se declara completo para fijar el aire bajo el H2 y sobre el grid. */
    margin: 20px 0 64px;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.6;
    color: var(--text-muted);
  }
  .ef-planes__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  .ef-planes__cell {
    display: flex;
  }

  /* --- Card de plan: imagen full-bleed + contenido superpuesto --- */
  .plan-card {
    position: relative;
    width: 100%;
    height: 580px;
    border-radius: var(--radius-lg);
    overflow: hidden;
    cursor: pointer;
    transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  /* Imagen de fondo (el posicionamiento es requerido por <Image fill>) */
  .plan-card__bg {
    position: absolute;
    inset: 0;
    z-index: 0;
    /* Base oscura bajo la imagen: si la foto todavia no ha pintado (o falla),
       la card se ve como una card oscura con el texto legible, en vez de un
       lienzo claro donde el degradado parecia un overlay "siempre activo". */
    background-color: #141414;
  }
  .plan-card__bg img {
    transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  /* Overlay gradiente: negro abajo -> transparente arriba */
  .plan-card__overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.88) 0%,
      rgba(0, 0, 0, 0.55) 38%,
      rgba(0, 0, 0, 0.05) 72%,
      rgba(0, 0, 0, 0) 100%
    );
    transition: background 350ms ease;
  }
  /* Contenido anclado al pie de la card */
  .plan-card__content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 2;
    padding: 32px;
    transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .plan-card__eyebrow {
    display: block;
    margin-bottom: 10px;
    font-family: var(--font-body);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-brand);
  }
  .plan-card__title {
    /* Margen neutralizado: sin preflight, <h3> trae margenes de navegador */
    margin: 0 0 12px;
    /* Altura reservada de 2 lineas en las 3 cards: "ENTRENAMIENTO PERSONALIZADO"
       ocupa 2 lineas y, con el bloque anclado al pie, empujaba su contenido 26px
       mas arriba que las otras dos. El texto se alinea abajo dentro de la caja
       reservada (el aire sobrante queda arriba, entre eyebrow y titulo), de modo
       que las 3 cards comparten fila para titulo, descripcion y CTA. */
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: calc(2 * 1.1em);
    font-family: var(--font-display);
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: #FFFFFF;
  }
  .plan-card__desc {
    margin: 0 0 20px;
    font-family: var(--font-body);
    font-size: 0.9rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.82);
  }
  .plan-card__cta {
    display: inline-block;
    font-family: var(--font-body);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    color: #FFFFFF;
    transition: letter-spacing 350ms ease;
  }

  /* --- Hover: la imagen escala, el overlay oscurece y el contenido sube --- */
  .plan-card:hover .plan-card__bg img {
    transform: scale(1.04);
  }
  .plan-card:hover .plan-card__overlay {
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.94) 0%,
      rgba(0, 0, 0, 0.65) 38%,
      rgba(0, 0, 0, 0.12) 72%,
      rgba(0, 0, 0, 0) 100%
    );
  }
  .plan-card:hover .plan-card__content {
    transform: translateY(-6px);
  }
  .plan-card:hover .plan-card__cta {
    letter-spacing: 0.1em;
  }
  /* Mismo feedback cuando el foco llega por teclado al CTA */
  .plan-card:focus-within .plan-card__content {
    transform: translateY(-6px);
  }
  .plan-card:focus-within .plan-card__cta {
    letter-spacing: 0.1em;
  }

  /* --- Card destacada (Entrenamiento Personalizado) ---
     El acento va en un ::after y NO en border-top: un border-top recorta el
     padding-box y, como .plan-card__bg / .plan-card__overlay usan inset:0 (que
     resuelve contra ese padding-box), la imagen y el degradado de la card
     destacada quedaban 3px mas abajo y 3px mas cortos que en las otras dos.
     Con ::after la geometria es identica y el acento se recorta igual contra el
     border-radius gracias al overflow:hidden del .plan-card. */
  .plan-card--featured::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    z-index: 3;
    background-color: var(--color-brand);
    pointer-events: none;
  }

  /* --- Tablet (<=1024px): 2 columnas (la tercera card baja sola) --- */
  @media (max-width: 1024px) {
    .ef-planes__grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  /* --- Mobile (<=640px): 1 columna + cards de 480px --- */
  @media (max-width: 640px) {
    .ef-planes {
      padding-block: var(--space-section-mobile);
    }
    .ef-planes__sub {
      margin-bottom: 40px;
    }
    .ef-planes__grid {
      grid-template-columns: 1fr;
    }
    .plan-card {
      height: 480px;
    }
    .plan-card__content {
      padding: 24px;
    }
    .plan-card__title {
      font-size: 1.25rem;
    }
  }
`}</style>
    </>
  );
}
