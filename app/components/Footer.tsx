'use client';

import Image from 'next/image';

// -----------------------------------------------------------------------------
//  FOOTER - Marca + navegacion + contacto + linea inferior con credito ClauNet
//  Estilos en el <style> del final (misma convencion que Navbar/Hero).
//  3 columnas en desktop, 1 columna en mobile (<=768px).
// -----------------------------------------------------------------------------

export default function Footer() {
  return (
    <>
{/* --- FOOTER --- */}
<footer className="ef-footer">
  <div className="ef-footer__inner">

    {/* Columna 1: Marca */}
    <div className="ef-footer__col">
      <div className="ef-footer__logo">
        <Image
          src="/logo-navbar.png"
          width={36}
          height={36}
          alt="Endorfitness"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
        <span className="ef-footer__brand">
          ESTUDIO <span style={{ color: '#D85A30' }}>ENDORFITNESS</span>
        </span>
      </div>
      <p className="ef-footer__desc">
        Estudio de entrenamiento funcional, personalizado y artes marciales en Cañete.
      </p>
    </div>

    {/* Columna 2: Navegacion */}
    <div className="ef-footer__col">
      <p className="ef-footer__col-title">NAVEGACIÓN</p>
      <nav className="ef-footer__nav">
        <a href="#planes">Planes presenciales</a>
        <a href="https://wa.me/56966862346" target="_blank">Contacto</a>
        <a href="/politica-privacidad">Política de privacidad</a>
      </nav>
    </div>

    {/* Columna 3: Contacto */}
    <div className="ef-footer__col">
      <p className="ef-footer__col-title">CONTACTO</p>
      <div className="ef-footer__contact">
        <p>Cañete, Biobío, Chile</p>
        <a href="https://wa.me/56966862346" target="_blank">
          WhatsApp
        </a>
      </div>
    </div>

  </div>

  {/* Linea inferior */}
  <div className="ef-footer__bottom">
    <span>© {new Date().getFullYear()} Endorfitness. Todos los derechos reservados.</span>
    <a href="https://claunet.cl" target="_blank" className="ef-footer__credit">
      Desarrollado por ClauNet
    </a>
  </div>
</footer>

<style>{`
  /* --- Seccion: FOOTER --- */
  /* Nota: el proyecto no carga el preflight de Tailwind, asi que se neutralizan
     explicitamente los margenes por defecto de <p> para respetar el diseño. */
  .ef-footer {
    background-color: #111111;
  }
  .ef-footer__inner {
    max-width: 1280px;
    margin: 0 auto;
    padding-inline: clamp(1.25rem, 4vw, 4rem);
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 48px;
    padding-block: 64px;
  }
  .ef-footer__logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .ef-footer__brand {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 700;
    color: #FFFFFF;
  }
  .ef-footer__desc {
    max-width: 260px;
    margin: 0;
    font-family: var(--font-body);
    font-size: 0.875rem;
    line-height: 1.6;
    color: #888888;
  }
  .ef-footer__col-title {
    margin: 0 0 20px;
    font-family: var(--font-body);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #FFFFFF;
  }
  .ef-footer__nav,
  .ef-footer__contact {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ef-footer__nav a,
  .ef-footer__contact a,
  .ef-footer__contact p {
    margin: 0;
    font-family: var(--font-body);
    font-size: 0.875rem;
    color: #888888;
    text-decoration: none;
    transition: color 200ms ease;
  }
  .ef-footer__nav a:hover,
  .ef-footer__contact a:hover {
    color: #D85A30;
  }
  .ef-footer__bottom {
    max-width: 1280px;
    margin: 0 auto;
    padding-inline: clamp(1.25rem, 4vw, 4rem);
    padding-block: 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }
  .ef-footer__bottom span {
    font-family: var(--font-body);
    font-size: 0.75rem;
    color: #888888;
  }
  .ef-footer__credit {
    font-family: var(--font-body);
    font-size: 0.75rem;
    color: #555555;
    text-decoration: none;
    transition: color 200ms ease;
  }
  .ef-footer__credit:hover {
    color: #888888;
  }
  /* --- Mobile (<=768px): 1 columna y credito centrado --- */
  @media (max-width: 768px) {
    .ef-footer__inner {
      grid-template-columns: 1fr;
      gap: 40px;
      padding-block: 48px;
    }
    .ef-footer__bottom {
      flex-direction: column;
      text-align: center;
    }
  }
`}</style>
    </>
  );
}
