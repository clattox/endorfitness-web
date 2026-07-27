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

// ── Helpers ──────────────────────────────────────────────────────────────────

const DIAS = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];
const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DEC'];

function diaCompleto(fechaIso: string): string {
  return DIAS[new Date(fechaIso + 'T12:00:00').getDay()];
}

function numDia(fechaIso: string): string {
  return new Date(fechaIso + 'T12:00:00').getDate().toString();
}

function mesAbr(fechaIso: string): string {
  return MESES[new Date(fechaIso + 'T12:00:00').getMonth()];
}

// ── Lightbox ─────────────────────────────────────────────────────────────────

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
        width: '100dvw',
        height: '100dvh',
        maxWidth: '100dvw',
        maxHeight: '100dvh',
        margin: 0,
        padding: 0,
        border: 'none',
        background: 'rgba(0,0,0,0.88)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'zoom-out',
        zIndex: 9999,
        boxSizing: 'border-box',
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
          maxWidth: 'min(95dvw, 95%)',
          maxHeight: 'min(95dvh, 95%)',
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          display: 'block',
          margin: '0 auto',
        }}
      />
    </dialog>
  );
}

// ── TorneoCard ───────────────────────────────────────────────────────────────

function TorneoCard({
  torneo,
  onImageClick,
}: {
  torneo: TorneoConImagen;
  onImageClick: (url: string) => void;
}) {
  const dia = diaCompleto(torneo.fechaIso);
  const diaNum = numDia(torneo.fechaIso);
  const mes = mesAbr(torneo.fechaIso);

  return (
    <div
      onClick={() => torneo.imagenUrl && onImageClick(torneo.imagenUrl)}
      style={{
        position: 'relative',
        borderRadius: '6px',
        overflow: 'hidden',
        cursor: torneo.imagenUrl ? 'zoom-in' : 'default',
        minHeight: '180px',
        display: 'flex',
        flexDirection: 'row',
        border: '1px solid rgba(244,240,230,0.14)',
        backgroundColor: DOJO.black,
      }}
    >
      {/* Imagen de fondo con overlay — todo en un solo div con CSS background */}
      {torneo.imagenUrl && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            height: '100%',
            backgroundImage: `url(${torneo.imagenUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Degradado de izquierda a derecha para legibilidad */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0.6) 100%)',
            }}
          />
        </div>
      )}

      {/* Capa de contenido (sobre la imagen y el overlay) */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'row',
          width: '100%',
          alignItems: 'stretch',
        }}
      >
        {/* ── Bloque de fecha (izquierda) — día completo + número + mes + hora ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '100px',
            padding: '16px 14px',
            backgroundColor: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(2px)',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              color: DOJO.red,
              textTransform: 'uppercase',
              marginBottom: '4px',
            }}
          >
            {dia}
          </span>
          <span
            style={{
              fontSize: '32px',
              fontWeight: 700,
              lineHeight: 1,
              color: DOJO.paper,
              margin: 0,
            }}
          >
            {diaNum}
          </span>
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '2px',
              color: DOJO.red,
              textTransform: 'uppercase',
              marginTop: '2px',
            }}
          >
            {mes}
          </span>
          {torneo.hora && (
            <span
              style={{
                fontSize: '11px',
                color: DOJO.grey,
                letterSpacing: '0.5px',
                marginTop: '6px',
              }}
            >
              {torneo.hora}
            </span>
          )}
        </div>

        {/* ── Contenido central (título + lugar/desc) ── */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '16px 20px',
            minWidth: 0,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              letterSpacing: '0.5px',
              margin: '0 0 4px',
              color: DOJO.paper,
            }}
          >
            {torneo.titulo}
          </h3>
          <p
            style={{
              fontSize: '13px',
              color: DOJO.grey,
              margin: 0,
              lineHeight: 1.5,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {torneo.lugar && <span>{torneo.lugar}</span>}
            {torneo.lugar && torneo.descripcion && <span> · </span>}
            {torneo.descripcion && <span>{torneo.descripcion}</span>}
          </p>
        </div>

        {/* ── Pills de disciplina (derecha) ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: '6px',
            padding: '16px 16px 16px 8px',
            flexShrink: 0,
          }}
        >
          {torneo.disciplina.map((d) => (
            <span
              key={d}
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: DOJO.paper,
                backgroundColor: `${DOJO.red}CC`,
                padding: '3px 10px',
                borderRadius: '12px',
                whiteSpace: 'nowrap',
              }}
            >
              {d === 'karate' ? 'Karate' : 'Kickboxing'}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── AchievementsSection ──────────────────────────────────────────────────────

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
              <TorneoCard
                key={torneo._id}
                torneo={torneo}
                onImageClick={(url) => setLightboxSrc(url)}
              />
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
