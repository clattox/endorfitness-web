'use client';

import { useEffect } from 'react';
import Image from 'next/image';

// -----------------------------------------------------------------------------
//  HERO - Imagen full-bleed (detras de la navbar fija) + titulo superpuesto.
//  La imagen es el poster/fallback del video futuro (ver bloque VIDEO FUTURO).
//  Carrusel de imagenes + formulario de asistencia (logica existente intacta).
// -----------------------------------------------------------------------------

interface HeroProps {
  currentImage: number;
  setCurrentImage: React.Dispatch<React.SetStateAction<number>>;
  heroImages: string[];
  showForm: boolean;
  setShowForm: React.Dispatch<React.SetStateAction<boolean>>;
  sent: boolean;
  loading: boolean;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  ATTENDANCE_SYSTEM_ENABLED: boolean;
}

export default function Hero({
  currentImage,
  setCurrentImage,
  heroImages,
  showForm,
  setShowForm,
  sent,
  loading,
  handleSubmit,
  ATTENDANCE_SYSTEM_ENABLED,
}: HeroProps) {
  // Entrada cinematografica: los .hero-content-item aparecen al montar (el hero
  // ya esta en pantalla, no hay scroll que esperar) con su delay inline.
  useEffect(() => {
    const items = document.querySelectorAll('.hero-content-item');
    items.forEach((el) => el.classList.remove('visible'));
    const timer = setTimeout(() => {
      items.forEach((el) => el.classList.add('visible'));
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
{/* --- HERO: imagen full-bleed detras de la navbar fija --- */}
<header className="ef-hero">
  {/* Imagen de fondo (carrusel) — poster/fallback del video futuro */}
  {heroImages.map((img, i) => (
    <Image
      key={img}
      src={img}
      alt="Endorfitness estudio de entrenamiento"
      fill
      sizes="100vw"
      // Next 16: images.qualities por defecto es [75]; un quality=85 se
      // coercionaria a 75 con warning y next.config.ts esta fuera de alcance.
      quality={75}
      // Next 16: `priority` quedo deprecado a favor de `preload` (1a imagen / LCP)
      preload={i === 0}
      style={{
        objectFit: 'cover',
        objectPosition: 'center',
        opacity: i === currentImage ? 1 : 0,
        transition: 'opacity 1.2s ease-in-out',
      }}
    />
  ))}

  {/* VIDEO FUTURO — descomentar cuando lleguen los archivos de Cata
  <video
    autoPlay
    muted
    loop
    playsInline
    poster="/Images/gym-hero1.jpeg"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
  >
    <source src="/videos/hero.mp4" type="video/mp4" />
    <source src="/videos/hero.webm" type="video/webm" />
  </video>
  */}

  {/* Overlay: gradiente lateral en desktop / vertical en mobile */}
  <div className="ef-hero__overlay" aria-hidden="true" />

  {/* Contenido superpuesto sobre la imagen */}
  {!showForm && (
    <div className="ef-hero__content">
      <div className="ef-hero__inner">
        <div className="ef-hero__text">
          <p
            className="label-eyebrow ef-hero__eyebrow hero-content-item"
            style={{ transitionDelay: '0ms' }}
          >
            <span className="ef-hero__eyebrow-line" aria-hidden="true" />
            Entrenamiento Inteligente
          </p>

          <h1 className="ef-hero__title ef-hero__h1 hero-content-item" style={{ transitionDelay: '100ms' }}>
            POTENCIA TU<br />
            <span className="ef-hero__title-brand">MENTE</span><br />
            ENTRENA TU<br />
            CUERPO
          </h1>

          <p className="ef-hero__subtitle hero-content-item" style={{ transitionDelay: '200ms' }}>
            Entrenamiento funcional, personalizado y artes marciales en Cañete. Descubre tu mejor versión.
          </p>

          {/* El wrapper lleva el reveal: el <a> conserva su hover sin delay */}
          <div className="ef-hero__cta-reveal hero-content-item" style={{ transitionDelay: '300ms' }}>
            <a href="#planes" className="ef-hero__cta">
              Ver Planes
            </a>
          </div>
        </div>
      </div>
    </div>
  )}

  {/* Formulario de asistencia: superpuesto y centrado sobre el hero */}
  {showForm && ATTENDANCE_SYSTEM_ENABLED && (
    <div className="ef-hero__form-layer">
      <div className="bg-surface ef-hero__form-card">
        {!sent ? (
          <form onSubmit={handleSubmit}>
            <h2 style={{ fontSize: '20px', fontWeight: '900', marginBottom: '30px', textTransform: 'uppercase', color: 'var(--text-primary)' }}>Confirmar <span className="text-brand">Ingreso</span></h2>
            <input name="nombre" required placeholder="tu nombre" className="bg-input" style={{ width: '100%', border: '1px solid var(--border-input)', padding: '15px', borderRadius: '15px', color: 'var(--text-primary)', marginBottom: '15px', outline: 'none' }} />
            <input name="email" type="email" required placeholder="alumno@endorfitness.cl" className="bg-input" style={{ width: '100%', border: '1px solid var(--border-input)', padding: '15px', borderRadius: '15px', color: 'var(--text-primary)', marginBottom: '25px', outline: 'none' }} />
            <button disabled={loading} style={{ width: '100%', backgroundColor: 'var(--color-brand)', color: 'white', padding: '18px', borderRadius: '15px', fontWeight: '800', border: 'none', cursor: 'pointer', minHeight: '54px' }}>
              {loading ? 'SINCRONIZANDO...' : 'CONFIRMAR INGRESO'}
            </button>
            <button onClick={() => setShowForm(false)} style={{ display: 'block', width: '100%', marginTop: '15px', padding: '12px 0', fontSize: '12px', color: 'var(--text-muted)', cursor: 'pointer', background: 'none', border: 'none', minHeight: '44px', textAlign: 'center' }}>VOLVER ATRÁS</button>
          </form>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-primary)' }}>¡REGISTRO EXITOSO!</h3>
            <p className="text-brand">Dalo todo en la clase 💪🏻</p>
          </div>
        )}
      </div>
    </div>
  )}

  {/* Indicadores del carrusel: lineas (no dots) */}
  <div className="ef-hero__indicators">
    <div className="ef-hero__inner">
      <div className="ef-hero__indicators-row">
        {heroImages.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrentImage(i)}
            className={i === currentImage ? 'ef-hero__indicator ef-hero__indicator--active' : 'ef-hero__indicator'}
            aria-label={`Ir a imagen ${i + 1}`}
            aria-current={i === currentImage}
          />
        ))}
      </div>
    </div>
  </div>
</header>

<style>{`
  /* --- Hero full-bleed: alto de ventana (nunca 100vh) --- */
  .ef-hero {
    position: relative;
    min-height: 88vh;
    overflow: hidden;
    background-color: var(--bg-primary);
  }
  /* --- Overlay: gradiente lateral (desktop) --- */
  .ef-hero__overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.62) 0%,
      rgba(0, 0, 0, 0.35) 42%,
      rgba(0, 0, 0, 0.08) 72%,
      rgba(0, 0, 0, 0) 100%
    );
  }
  /* --- Contenido: centrado vertical sobre la imagen (desktop) --- */
  .ef-hero__content {
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
    /* 80px arriba: compensa la navbar fija. 96px abajo: reserva la franja de los
       indicadores (bottom 32px) para que no crucen el CTA en viewports bajos. */
    padding-top: 80px;
    padding-bottom: 96px;
  }
  .ef-hero__inner {
    width: 100%;
    max-width: var(--max-width);
    margin: 0 auto;
    padding-inline: clamp(1.25rem, 4vw, 4rem);
  }
  .ef-hero__text {
    max-width: 600px;
  }
  /* --- Eyebrow --- */
  .ef-hero__eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 20px;
    color: #FFFFFF;
  }
  .ef-hero__eyebrow-line {
    display: inline-block;
    flex-shrink: 0;
    width: 28px;
    height: 2px;
    background-color: var(--color-brand);
  }
  /* --- Titular --- */
  .ef-hero__title {
    font-family: var(--font-display);
    font-size: clamp(2.75rem, 6vw, 5.75rem);
    font-weight: 700;
    line-height: 0.94;
    letter-spacing: -0.045em;
    text-transform: uppercase;
    color: #FFFFFF;
    margin: 0 0 28px;
  }
  .ef-hero__title-brand {
    color: var(--color-brand);
  }
  /* --- Subtitulo --- */
  .ef-hero__subtitle {
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.82);
    max-width: 480px;
    margin: 0 0 40px;
  }
  /* --- CTA --- */
  .ef-hero__cta-reveal {
    display: inline-block;
  }
  .ef-hero__cta {
    display: inline-block;
    background-color: var(--color-brand);
    color: #FFFFFF;
    border-radius: var(--radius-pill);
    padding: 14px 32px;
    font-family: var(--font-body);
    font-size: 0.875rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    transition: background-color 220ms ease-out, transform 220ms ease-out;
  }
  .ef-hero__cta:hover {
    background-color: var(--color-brand-dark);
    transform: translateY(-2px);
  }
  /* --- Indicadores: lineas, no dots --- */
  .ef-hero__indicators {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 32px;
    z-index: 3;
  }
  .ef-hero__indicators-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .ef-hero__indicator {
    width: 20px;
    height: 2px;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background-color: rgba(255, 255, 255, 0.4);
    cursor: pointer;
    transition: width 220ms ease, background-color 220ms ease;
  }
  .ef-hero__indicator--active {
    width: 28px;
    background-color: #FFFFFF;
  }
  /* --- Formulario de asistencia: capa que cubre el hero --- */
  .ef-hero__form-layer {
    position: absolute;
    inset: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background-color: rgba(0, 0, 0, 0.6);
  }
  .ef-hero__form-card {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
    padding: 40px;
    border-radius: 30px;
    border: 1px solid var(--border-subtle);
    text-align: left;
  }
  /* --- Mobile: contenido abajo + overlay vertical + indicadores sobre el texto --- */
  @media (max-width: 768px) {
    .ef-hero {
      min-height: 82vh;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding-bottom: 48px;
    }
    .ef-hero__overlay {
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.08) 15%,
        rgba(0, 0, 0, 0.22) 42%,
        rgba(0, 0, 0, 0.75) 100%
      );
    }
    /* El contenido vuelve al flujo: queda anclado abajo por el padding del header */
    .ef-hero__content {
      position: static;
      top: auto;
      transform: none;
      padding: 0;
    }
    .ef-hero__inner {
      padding-inline: 24px;
    }
    .ef-hero__text {
      max-width: 100%;
    }
    .ef-hero__title {
      font-size: clamp(2.5rem, 13vw, 3.5rem);
    }
    .ef-hero__subtitle {
      max-width: 100%;
    }
    /* Los indicadores suben por encima del texto (order -1) manteniendo su padding */
    .ef-hero__indicators {
      position: static;
      right: auto;
      bottom: auto;
      order: -1;
      margin-bottom: 16px;
    }
  }
  /* --- Desktop con poca altura (<=780px): H1 mas compacto para que el eyebrow
     no entre en la franja de la navbar fija (80px) y el CTA no toque los
     indicadores (bottom 32px) --- */
  @media (min-width: 769px) and (max-height: 780px) {
    .ef-hero__h1 {
      font-size: clamp(2.25rem, 4.5vw, 3.75rem);
      margin-bottom: 16px;
    }
    .ef-hero__subtitle {
      font-size: 0.9rem;
      margin-bottom: 24px;
    }
  }
`}</style>
    </>
  );
}
