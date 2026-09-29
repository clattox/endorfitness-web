'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// -----------------------------------------------------------------------------
//  PLANES PRESENCIALES — Carousel editorial cinematografico ("PlansCarousel").
//  Un solo stage full-bleed de 1280px donde los 5 slides se apilan: el activo
//  entra con un fundido + Ken Burns y su contenido aparece escalonado (numero,
//  titulo, descripcion, CTA). Autoplay de 5s que se pausa al hover y que se
//  desactiva por completo con prefers-reduced-motion.
//  page.tsx importa este archivo con el nombre SectionPlanes (default export),
//  asi que su import no necesita cambios.
//  Estilos en el <style> del final (misma convencion que Hero/Navbar/Valores).
// -----------------------------------------------------------------------------

// Todos los CTA de los planes abren el WhatsApp del estudio (mismo numero que
// el boton flotante y el CTA final).
const WHATSAPP_URL = 'https://wa.me/56966862346';

const SLIDES = [
  {
    img: '/Images/gym-hero1.jpeg',
    tag: 'ENTRENAMIENTO GRUPAL',
    num: '01',
    title: ['ENTRENA', 'EN GRUPO'],
    desc: 'Entrena con rutinas planificadas mensualmente acompañada de personas con tu misma energía.',
    href: WHATSAPP_URL,
  },
  {
    img: '/Images/gym-grupal2.jpg',
    tag: 'ENTRENAMIENTO GRUPAL',
    num: '02',
    title: ['ENERGÍA', 'COLECTIVA'],
    desc: 'Cada sesión grupal está diseñada para mantenerte en movimiento y superar tus límites.',
    href: WHATSAPP_URL,
  },
  {
    img: '/Images/gym-hero4.jpeg',
    tag: 'ENTRENAMIENTO PERSONALIZADO',
    num: '03',
    title: ['PLAN', 'A TU MEDIDA'],
    desc: 'Un plan 100% diseñado para tus metas y tu ritmo, con atención exclusiva de un profesional.',
    href: WHATSAPP_URL,
  },
  {
    img: '/Images/gym-equipamiento.jpg',
    tag: 'ENTRENAMIENTO PERSONALIZADO',
    num: '04',
    title: ['EQUIPO', 'PROFESIONAL'],
    desc: 'Accede a equipamiento de primer nivel con la guía de un especialista dedicado a ti.',
    href: WHATSAPP_URL,
  },
  {
    img: '/Images/adulto-senior.png',
    tag: 'ADULTOS SENIOR',
    num: '05',
    title: ['CLASE', 'SENIOR'],
    desc: 'Martes y viernes 18:00 hrs. Un espacio diseñado para moverse con respeto y propósito.',
    href: WHATSAPP_URL,
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD_PX = 50;

export default function PlansCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Sin IntersectionObserver (Safari < 12.1, webviews antiguas) `inView` debe
  // arrancar en true o el autoplay jamas arrancaria. El inicializador se evalua
  // tambien en SSR (donde tampoco existe IO), pero `inView` no participa del
  // render: no hay mismatch de hidratacion.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  const sectionRef = useRef<HTMLElement | null>(null);
  // clientX del touchstart; null = no hay gesto en curso.
  const touchStartX = useRef<number | null>(null);

  const total = SLIDES.length;
  const totalLabel = String(total).padStart(2, '0');

  // El indice se normaliza en un solo lugar: los 5 slides rotan en loop tanto
  // por autoplay como por flechas, indicadores o swipe.
  const goTo = useCallback(
    (index: number) => setActive(((index % total) + total) % total),
    [total]
  );

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // ♿ prefers-reduced-motion: apaga el autoplay (el CSS tambien apaga el
  // Ken Burns y las transiciones de entrada).
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  // Reveal del header + estado "en pantalla". A diferencia del barrido global
  // de las otras secciones, este observer solo mira dentro del propio <section>.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Fallback sin IntersectionObserver: el observer nunca revelaria el header,
    // asi que se hace a mano y se corta aca (`inView` ya arranco en true).
    if (typeof IntersectionObserver === 'undefined') {
      section.querySelectorAll('.reveal-fast, .reveal-title').forEach((el) => el.classList.add('visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    section.querySelectorAll('.reveal-fast, .reveal-title').forEach((el) => revealObserver.observe(el));

    // El teclado y el autoplay solo actuan cuando el carousel esta a la vista.
    const viewObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setInView(entry.isIntersecting)),
      { threshold: 0.25 }
    );
    viewObserver.observe(section);

    return () => {
      revealObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  // ▶ Autoplay: 5s por slide. Depende de `active`, asi que cada cambio (manual
  // o automatico) reinicia el reloj; el hover lo pausa y reduced-motion lo apaga.
  useEffect(() => {
    if (paused || reducedMotion || !inView) return;
    const timer = setTimeout(() => goTo(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, paused, reducedMotion, inView, goTo]);

  // ⌨️ Flechas izquierda/derecha, solo mientras el carousel esta en pantalla y
  // el foco no esta escribiendo en un campo del formulario de asistencia.
  useEffect(() => {
    if (!inView) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) {
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inView, goNext, goPrev]);

  // 📱 Swipe tactil: umbral de 50px para no confundirlo con el scroll vertical.
  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null) return;

    const deltaX = (event.changedTouches[0]?.clientX ?? startX) - startX;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;

    if (deltaX < 0) goNext();
    else goPrev();
  };

  // 🖱 El autoplay se pausa solo mientras el puntero esta sobre el carousel o
  // sus indicadores. Antes el pause vivia en el <section> completo, asi que
  // pasar el mouse por el header (mitad superior de la seccion) detenia el
  // autoplay sin que el usuario estuviera mirando un slide.
  const pauseAutoplay = useCallback(() => setPaused(true), []);
  const resumeAutoplay = useCallback(() => setPaused(false), []);

  return (
    <>
{/* --- SECCIÓN PLANES: carousel editorial cinematográfico (PlansCarousel) --- */}
<section
  className="ef-plans"
  id="planes"
  ref={sectionRef}
  role="region"
  aria-roledescription="carrusel"
  aria-label="Planes presenciales"
>
  <div className="ef-plans__inner">

    <header className="ef-plans__head">
      <div className="ef-plans__head-text">
        <span className="label-eyebrow reveal-title">ENTRENAMIENTO PARA TI</span>
        {/* El reveal-title va en cada linea del H2 (no en el <h2>) para que
            PLANES y PRESENCIALES entren una despues de la otra. */}
        <h2 className="heading-display ef-plans__h2">
          <span className="ef-plans__h2-line reveal-title delay-1">PLANES</span><br />
          <span className="ef-plans__accent ef-plans__h2-line reveal-title delay-2">PRESENCIALES</span>
        </h2>
        <p className="ef-plans__sub reveal-title delay-3">ENTRENA A TU MANERA.</p>
        <p className="ef-plans__sub2 reveal-title" style={{ transitionDelay: '320ms' }}>Tres formas de entrenar. Un mismo objetivo: avanzar.</p>
      </div>

      {/* Flechas prev/next: circulos de 44px en la esquina superior derecha */}
      <div className="ef-plans__nav">
        <button
          type="button"
          className="ef-plans__nav-btn"
          onClick={goPrev}
          aria-label="Ver el plan anterior"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
            <path d="M11 3.5 5.5 9 11 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          className="ef-plans__nav-btn"
          onClick={goNext}
          aria-label="Ver el siguiente plan"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
            <path d="M7 3.5 12.5 9 7 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </header>

    {/* Stage: los 5 slides viven apilados; solo el activo es visible y focusable */}
    <div
      className="ef-plans-carousel"
      onMouseEnter={pauseAutoplay}
      onMouseLeave={resumeAutoplay}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {SLIDES.map((slide, i) => {
        const isActive = i === active;
        return (
          <article
            key={slide.num}
            className={isActive ? 'ef-plans-carousel__slide is-active' : 'ef-plans-carousel__slide'}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slide.num} de ${totalLabel}: ${slide.title.join(' ')}`}
            aria-hidden={!isActive}
            // `inert` saca del tab order el CTA de los slides ocultos: aria-hidden
            // solo no alcanza, el enlace seguiria siendo focusable por teclado.
            inert={!isActive}
          >
            {/* role="img" va en el wrapper de la imagen y no en el <article>: si
                envolviera titulo y CTA, ese contenido quedaria fuera del arbol
                de accesibilidad (los hijos de role="img" son presentacionales). */}
            <div
              className="ef-plans-carousel__media"
              role="img"
              aria-label={`${slide.tag}: ${slide.title.join(' ')}`}
            >
              <Image
                src={slide.img}
                alt=""
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                // Next 16: images.qualities por defecto es [75] (otro valor se
                // coercionaria con warning) y `priority` quedo deprecado a favor
                // de `preload`, que es lo que pide el 1er slide (el LCP); el resto
                // entra en lazy.
                quality={75}
                preload={i === 0}
                loading={i === 0 ? 'eager' : 'lazy'}
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
            </div>

            <div className="ef-plans-carousel__overlay" aria-hidden="true" />

            <div className="ef-plans-carousel__content">
              <span className="ef-plans-carousel__num">
                <span className="ef-plans-carousel__num-line" aria-hidden="true" />
                {slide.num}
              </span>
              <h3 className="ef-plans-carousel__title">
                {slide.title[0]}<br />{slide.title[1]}
              </h3>
              <p className="ef-plans-carousel__desc">{slide.desc}</p>
              {/* CTA externo: abre WhatsApp en pestana nueva; rel="noopener" evita
                  que la pestana externa pueda manipular la del sitio. */}
              <a
                className="ef-plans-carousel__cta"
                href={slide.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                CONOCER PLAN →
              </a>
            </div>
          </article>
        );
      })}
    </div>

    {/* Indicadores: barras horizontales + contador 01 / 05. Comparten el
        hover-pause con el stage: el puntero suele pasar por aqui al navegar. */}
    <div
      className="ef-plans-carousel__indicators"
      onMouseEnter={pauseAutoplay}
      onMouseLeave={resumeAutoplay}
    >
      <div className="ef-plans-carousel__bars">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.num}
            type="button"
            className={i === active ? 'ef-plans-carousel__bar is-active' : 'ef-plans-carousel__bar'}
            onClick={() => goTo(i)}
            aria-label={`Ir al plan ${slide.num}: ${slide.title.join(' ')}`}
            aria-current={i === active ? 'true' : undefined}
          />
        ))}
      </div>
      <span className="ef-plans-carousel__counter" aria-hidden="true">
        {SLIDES[active].num}
        <span className="ef-plans-carousel__counter-sep"> / </span>
        {totalLabel}
      </span>
    </div>

  </div>
</section>

<style>{`
  /* --- Seccion: PLANES PRESENCIALES (carousel editorial cinematografico) --- */
  .ef-plans {
    background-color: var(--bg-primary);
    padding-block: var(--space-section-desktop);
    padding-inline: var(--padding-inline);
  }
  .ef-plans__inner {
    max-width: var(--max-width);
    margin: 0 auto;
  }

  /* --- Header: texto a la izquierda, flechas circulares arriba a la derecha --- */
  .ef-plans__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 32px;
  }
  .ef-plans__head-text {
    max-width: 900px;
  }
  .ef-plans__h2 {
    margin: 16px 0 0;
    font-size: clamp(3rem, 5vw, 4.5rem);
    line-height: 0.92;
    letter-spacing: -0.045em;
    color: var(--text-primary);
  }
  /* Cada linea del H2 es un bloque inline: el reveal-title necesita una caja
     propia para poder desplazarse (los inline puros ignoran el transform). */
  .ef-plans__h2-line {
    display: inline-block;
  }
  .ef-plans__accent {
    color: var(--color-brand); /* #D85A30 */
  }
  .ef-plans__sub {
    /* Sin preflight de Tailwind el <p> conserva su margen de navegador: se
       declara completo para fijar el aire bajo el H2. */
    margin: 24px 0 0;
    font-family: var(--font-display);
    font-size: clamp(1.05rem, 1.6vw, 1.35rem);
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--text-primary);
  }
  .ef-plans__sub2 {
    margin: 8px 0 0;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.6;
    color: var(--text-muted);
  }

  /* --- Flechas prev/next: circulos de 44px --- */
  .ef-plans__nav {
    display: flex;
    flex-shrink: 0;
    gap: 10px;
  }
  .ef-plans__nav-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 1px solid rgba(17, 17, 17, 0.15);
    border-radius: var(--radius-pill);
    background-color: transparent;
    color: var(--text-primary);
    cursor: pointer;
    /* Sobrescribe el 'button { transition: all 0.2s ease }' de globals.css */
    transition: background-color 220ms ease-out, border-color 220ms ease-out, color 220ms ease-out;
  }
  .ef-plans__nav-btn:hover {
    background-color: #111111; /* = --text-primary */
    border-color: #111111;
    color: #FFFFFF;
  }
  .ef-plans__nav-btn:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 2px;
  }

  /* --- Carousel: stage full-bleed donde los 5 slides se apilan --- */
  .ef-plans-carousel {
    position: relative;
    margin-top: 56px;
    height: clamp(580px, 70vw, 780px);
    border-radius: var(--radius-lg); /* 20px */
    overflow: hidden;
    /* Base oscura bajo la foto: si la imagen todavia no ha pintado (o falla),
       el bloque sigue siendo un lienzo oscuro con el texto legible. */
    background-color: #141414;
    /* El swipe horizontal es nuestro; el vertical sigue scrolleando la pagina. */
    touch-action: pan-y;
  }
  /* Saliente: 400ms hasta opacidad 0, -3% y scale(.98) */
  .ef-plans-carousel__slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transform: translateX(-3%) scale(0.98);
    transition: opacity 400ms cubic-bezier(0.22, 1, 0.36, 1),
                transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }
  /* Entrante: 800ms hasta opacidad 1 y su posicion final (por encima del saliente) */
  .ef-plans-carousel__slide.is-active {
    z-index: 1;
    opacity: 1;
    transform: translateX(0) scale(1);
    transition-duration: 800ms;
    pointer-events: auto;
  }
  /* Envoltorio de la imagen: el posicionamiento es requerido por <Image fill> */
  .ef-plans-carousel__media {
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  /* Ken Burns solo en el slide activo: 5s, la misma duracion que el autoplay */
  .ef-plans-carousel__media img {
    transform: scale(1);
  }
  .ef-plans-carousel__slide.is-active .ef-plans-carousel__media img {
    animation: ef-plans-kenburns 5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  @keyframes ef-plans-kenburns {
    from { transform: scale(1); }
    to { transform: scale(1.025); }
  }
  /* Overlay: negro abajo -> transparente arriba, para que el texto se lea */
  .ef-plans-carousel__overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.85) 0%,
      rgba(0, 0, 0, 0.45) 40%,
      rgba(0, 0, 0, 0.05) 80%,
      rgba(0, 0, 0, 0) 100%
    );
  }
  /* Contenido anclado abajo a la izquierda */
  .ef-plans-carousel__content {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    padding: 48px;
  }
  .ef-plans-carousel__num {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: var(--color-brand); /* #D85A30 */
  }
  .ef-plans-carousel__num-line {
    display: block;
    width: 24px;
    height: 2px;
    background-color: var(--color-brand);
  }
  .ef-plans-carousel__title {
    margin: 16px 0 0;
    font-family: var(--font-display);
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 700;
    line-height: 0.95;
    letter-spacing: -0.04em;
    text-transform: uppercase;
    color: #FFFFFF;
  }
  .ef-plans-carousel__desc {
    margin: 16px 0 0;
    max-width: 440px;
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.55;
    color: rgba(255, 255, 255, 0.85);
  }
  /* CTA: solo texto + flecha, sin boton rectangular */
  .ef-plans-carousel__cta {
    display: inline-block;
    margin-top: 28px;
    font-family: var(--font-body);
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--color-brand); /* #D85A30 */
    transition: letter-spacing 300ms ease-out, opacity 300ms ease-out;
  }
  .ef-plans-carousel__cta:hover {
    letter-spacing: 0.16em;
    opacity: 0.85;
  }
  .ef-plans-carousel__cta:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 4px;
  }

  /* --- Entrada escalonada del contenido en cada cambio de slide ---
     La animacion cuelga de .is-active: al ganar la clase, el navegador aplica
     el animation-name y el ciclo se reproduce de nuevo (numero 0ms, titulo
     60ms, descripcion 140ms, CTA 220ms; 500ms cada uno). */
  .ef-plans-carousel__content > * {
    opacity: 0;
  }
  .ef-plans-carousel__slide.is-active .ef-plans-carousel__num {
    animation: ef-plans-rise-sm 500ms cubic-bezier(0.22, 1, 0.36, 1) 0ms both;
  }
  .ef-plans-carousel__slide.is-active .ef-plans-carousel__title {
    animation: ef-plans-rise 500ms cubic-bezier(0.22, 1, 0.36, 1) 60ms both;
  }
  .ef-plans-carousel__slide.is-active .ef-plans-carousel__desc {
    animation: ef-plans-rise 500ms cubic-bezier(0.22, 1, 0.36, 1) 140ms both;
  }
  .ef-plans-carousel__slide.is-active .ef-plans-carousel__cta {
    animation: ef-plans-rise 500ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both;
  }
  @keyframes ef-plans-rise {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes ef-plans-rise-sm {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* --- Indicadores: barras horizontales + contador 01 / 05 --- */
  .ef-plans-carousel__indicators {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    margin-top: 24px;
  }
  .ef-plans-carousel__bars {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .ef-plans-carousel__bar {
    position: relative;
    width: 20px;
    height: 2px;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background-color: rgba(17, 17, 17, 0.2);
    cursor: pointer;
    transition: width 320ms cubic-bezier(0.22, 1, 0.36, 1), background-color 320ms ease-out;
  }
  /* La barra mide 2px pero su area clickeable es de 24px de alto */
  .ef-plans-carousel__bar::after {
    content: '';
    position: absolute;
    inset: -11px 0;
  }
  .ef-plans-carousel__bar.is-active {
    width: 32px;
    background-color: var(--color-brand); /* #D85A30 */
  }
  .ef-plans-carousel__bar:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 4px;
  }
  .ef-plans-carousel__counter {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--text-primary);
  }
  .ef-plans-carousel__counter-sep {
    color: var(--text-dim);
  }

  /* --- Mobile (<=640px): stage mas alto, radio y padding mas chicos --- */
  @media (max-width: 640px) {
    .ef-plans {
      padding-block: var(--space-section-mobile);
    }
    /* El H2 y las 2 flechas no caben en la misma fila: el nav baja de linea */
    .ef-plans__head {
      flex-direction: column;
      gap: 0;
    }
    .ef-plans__h2 {
      font-size: clamp(2.5rem, 12vw, 3rem);
    }
    .ef-plans__nav {
      order: 2;
      margin-top: 24px;
    }
    .ef-plans-carousel {
      margin-top: 32px;
      height: clamp(480px, 75vw, 560px);
      border-radius: 18px;
    }
    .ef-plans-carousel__content {
      padding: 32px 24px;
    }
    .ef-plans-carousel__desc {
      max-width: 100%;
      font-size: 15px;
    }
  }

  /* --- Reduced motion: sin Ken Burns ni transiciones de entrada --- */
  @media (prefers-reduced-motion: reduce) {
    .ef-plans-carousel__slide,
    .ef-plans-carousel__slide.is-active {
      transform: none;
      transition: none;
    }
    .ef-plans-carousel__slide.is-active .ef-plans-carousel__media img {
      animation: none;
    }
    /* Esta regla necesita 3 clases para ganarle a las animaciones escalonadas */
    .ef-plans-carousel__slide.is-active .ef-plans-carousel__content > * {
      opacity: 1;
      animation: none;
    }
  }
`}</style>
    </>
  );
}
