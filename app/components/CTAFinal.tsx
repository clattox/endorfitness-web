'use client';

import { useEffect } from 'react';

// -----------------------------------------------------------------------------
//  SECCION: CTA FINAL — fondo naranja solido + headline grande + boton WhatsApp
//  Estilos en el <style> del final (misma convencion que Navbar/Hero).
// -----------------------------------------------------------------------------

export default function CTAFinal() {
  // Reveal al entrar en viewport (IntersectionObserver, threshold 0.15)
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-fast');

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
{/* --- SECCIÓN: CTA FINAL --- */}
<section className="ef-cta">
  <img src="/Images/deco/motion-lines.svg" alt="" aria-hidden="true" className="ef-cta__deco ef-cta__deco--lines" />
  <img src="/Images/deco/weight-plate.svg" alt="" aria-hidden="true" className="ef-cta__deco ef-cta__deco--plate" />
  <div className="ef-cta__inner">
    <p className="ef-cta__eyebrow reveal-fast">DA EL SIGUIENTE PASO</p>
    <h2 className="ef-cta__headline reveal" style={{ transitionDelay: '100ms' }}>
      ¿LISTA PARA<br />EMPEZAR?
    </h2>
    <p className="ef-cta__sub reveal" style={{ transitionDelay: '200ms' }}>
      Encuentra el entrenamiento que se adapta a ti.
    </p>
    <a
      className="ef-cta__btn reveal"
      href="https://wa.me/56966862346"
      target="_blank"
      style={{ transitionDelay: '200ms' }}
    >
      QUIERO ENTRENAR
    </a>
  </div>
</section>

<style>{`
  /* --- Seccion: CTA FINAL --- */
  /* Nota: el proyecto no carga el preflight de Tailwind (globals.css usa
     @tailwind base, sintaxis v3 ignorada por v4), asi que <h2>/<p> conservan
     los margenes del navegador: aqui se neutralizan explicitamente. */
  .ef-cta {
    position: relative;
    overflow: hidden;
    background-color: #D85A30;
    padding-block: 10rem; /* 160px */
    padding-inline: clamp(1.25rem, 4vw, 4rem);
  }
  .ef-cta__inner {
    max-width: 1280px;
    margin: 0 auto;
    text-align: center;
  }
  .ef-cta__eyebrow {
    margin: 0 0 24px;
    font-family: var(--font-body);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.65);
  }
  .ef-cta__headline {
    margin: 0 0 24px;
    font-family: var(--font-display);
    font-size: clamp(3rem, 6vw, 5rem);
    font-weight: 700;
    line-height: 0.94;
    letter-spacing: -0.045em;
    text-transform: uppercase;
    color: #FFFFFF;
  }
  .ef-cta__sub {
    max-width: 400px;
    margin: 0 auto 48px;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.82);
  }
  .ef-cta__btn {
    display: inline-block;
    background-color: #FFFFFF;
    color: #993C1D;
    font-family: var(--font-body);
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    padding: 16px 40px;
    border-radius: var(--radius-pill);
    transition: background-color 220ms ease, transform 220ms ease;
  }
  .ef-cta__btn:hover {
    background-color: #F5F5F3;
    transform: translateY(-2px);
  }
  /* El boton tambien hace reveal: mientras entra usa la transicion de .reveal
     (600ms) y, ya visible, vuelve a la suya para que el hover sea de 220ms. */
  .ef-cta__btn.reveal:not(.visible) {
    transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1),
                transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  /* --- Mobile (<=640px): mitad de aire vertical --- */
  @media (max-width: 640px) {
    .ef-cta {
      padding-block: 6rem; /* 96px */
    }
  }

  /* --- Decoraciones de fondo (SVG en public/Images/deco) --- */
  .ef-cta__deco {
    position: absolute;
    pointer-events: none;
    user-select: none;
  }
  .ef-cta__deco--lines {
    right: -20px;
    top: 50%;
    transform: translateY(-50%);
    width: clamp(200px, 22vw, 360px);
    opacity: 0.12;
    filter: brightness(0) invert(1);
  }
  .ef-cta__deco--plate {
    left: -60px;
    bottom: -40px;
    width: clamp(160px, 16vw, 260px);
    opacity: 0.08;
    filter: brightness(0) invert(1);
  }
`}</style>
    </>
  );
}
