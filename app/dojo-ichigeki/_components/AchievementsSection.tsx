'use client';

import { useState, useRef, useEffect } from 'react';
import Script from 'next/script';
import { DOJO } from './dojo-tokens';
import type { TorneoConImagen } from '../../../sanity/lib/queries';

// ─────────────────────────────────────────────────────────────────────────────
//  ACHIEVEMENTS SECTION — Logros y campeonatos del Dojo Ichigeki
// ─────────────────────────────────────────────────────────────────────────────
//
//  CÓMO AGREGAR UN POST NUEVO (cuando Cata tenga contenido real):
//
//  1. En la página que corresponda (karate/page.tsx o kickboxing/page.tsx),
//     agrega un objeto al array `posts`:
//
//     const posts: Achievement[] = [
//       {
//         id: 'post-1',
//         embedHtml: `<iframe src="https://www.facebook.com/plugins/post.php?href=...&show_text=true&width=500" width="500" height="600" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`,
//       },
//     ];
//
//  2. Para Instagram, el embed se ve así:
//     `<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/XXXXX/" ...></blockquote>`
//
//  3. Los scripts de Facebook SDK e Instagram embed.js se cargan
//     automáticamente con next/script (lazyOnload) cuando hay al menos
//     un post en el array — no necesitas hacer nada extra.
//
//  URLs oficiales de los scripts (ya incluidos abajo, solo como referencia):
//    - Facebook SDK:  https://connect.facebook.net/es_LA/sdk.js#xfbml=1&version=v22.0
//    - Instagram:     https://www.instagram.com/embed.js
// ─────────────────────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  embedHtml: string;
}

interface Props {
  posts: Achievement[];
  torneos?: TorneoConImagen[];
}

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        maxWidth: '100vw',
        maxHeight: '100vh',
        padding: 0,
        border: 'none',
        background: 'rgba(0,0,0,0.88)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'zoom-out',
        zIndex: 9999,
      }}
    >
      <button
        onClick={onClose}
        aria-label="Cerrar"
        style={{
          position: 'absolute',
          top: '16px',
          right: '20px',
          background: 'none',
          border: 'none',
          color: DOJO.red,
          fontSize: '32px',
          cursor: 'pointer',
          lineHeight: 1,
          zIndex: 1,
        }}
      >
        ✕
      </button>
      <img
        src={src}
        alt={alt}
        style={{
          maxWidth: '95vw',
          maxHeight: '95vh',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </dialog>
  );
}

export default function AchievementsSection({ posts, torneos = [] }: Props) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const hasPosts = posts.length > 0;
  const hasTorneos = torneos.length > 0;
  const hasAnyContent = hasPosts || hasTorneos;

  return (
    <section style={{ marginTop: '60px' }}>
      {/* Título */}
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          letterSpacing: '1px',
          marginBottom: '24px',
        }}
      >
        LOGROS Y <span style={{ color: DOJO.red }}>CAMPEONATOS</span>
      </h2>

      {lightboxSrc && (
        <Lightbox
          src={lightboxSrc}
          alt="Imagen del torneo"
          onClose={() => setLightboxSrc(null)}
        />
      )}

      {hasAnyContent ? (
        <>
          {/* Carga diferida de scripts de embeds solo cuando hay contenido real */}
          {hasPosts && (
            <>
              <Script
                src="https://connect.facebook.net/es_LA/sdk.js#xfbml=1&version=v22.0"
                strategy="lazyOnload"
              />
              <Script
                src="https://www.instagram.com/embed.js"
                strategy="lazyOnload"
              />
            </>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Torneos desde Sanity */}
            {torneos.map((torneo) => (
              <div
                key={torneo._id}
                style={{
                  backgroundColor: 'rgba(244,240,230,0.03)',
                  border: '1px solid rgba(244,240,230,0.14)',
                  borderRadius: '6px',
                  overflow: 'hidden',
                }}
              >
                {torneo.imagenUrl && (
                  <img
                    src={torneo.imagenUrl}
                    alt={torneo.titulo}
                    onClick={() => setLightboxSrc(torneo.imagenUrl!)}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '300px',
                      objectFit: 'cover',
                      display: 'block',
                      cursor: 'zoom-in',
                    }}
                  />
                )}
                <div style={{ padding: '20px' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '18px',
                      letterSpacing: '0.5px',
                      margin: '0 0 6px',
                      color: DOJO.paper,
                    }}
                  >
                    {torneo.titulo}
                  </h3>
                  <p
                    style={{
                      fontSize: '13px',
                      color: DOJO.red,
                      margin: '0 0 6px',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {torneo.fecha}
                  </p>
                  {(torneo.hora || torneo.lugar) && (
                    <p
                      style={{
                        fontSize: '13px',
                        color: DOJO.grey,
                        margin: '0 0 10px',
                        lineHeight: 1.5,
                      }}
                    >
                      {torneo.hora && <>{torneo.hora}</>}
                      {torneo.hora && torneo.lugar && <>{' · '}</>}
                      {torneo.lugar && <>{torneo.lugar}</>}
                    </p>
                  )}
                  {torneo.descripcion && (
                    <p
                      style={{
                        fontSize: '14px',
                        lineHeight: 1.6,
                        color: DOJO.grey,
                        margin: 0,
                      }}
                    >
                      {torneo.descripcion}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Posts de redes sociales (Facebook/Instagram embeds) */}
            {posts.map((post) => (
              <div
                key={post.id}
                style={{
                  backgroundColor: 'rgba(244,240,230,0.03)',
                  border: '1px solid rgba(244,240,230,0.14)',
                  borderRadius: '6px',
                  padding: '20px',
                  overflow: 'hidden',
                }}
              >
                <div
                  dangerouslySetInnerHTML={{ __html: post.embedHtml }}
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        /* --- Estado vacío elegante --- */
        <div
          style={{
            border: `1px dashed ${DOJO.grey}40`,
            borderRadius: '6px',
            padding: '50px 24px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '36px',
              marginBottom: '16px',
              opacity: 0.3,
            }}
          >
            🏆
          </div>
          <p
            style={{
              fontSize: '15px',
              color: DOJO.grey,
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Próximamente: fotos y videos de{' '}
            <span style={{ color: DOJO.red }}>nuestros campeonatos</span>.
          </p>
        </div>
      )}
    </section>
  );
}
