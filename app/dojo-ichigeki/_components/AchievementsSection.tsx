'use client';

import { useState, useRef, useEffect } from 'react';
import Script from 'next/script';
import { DOJO } from './dojo-tokens';
import type { TorneoConImagen } from '../../../sanity/lib/queries';

// ─────────────────────────────────────────────────────────────────────────────
//  ACHIEVEMENTS SECTION — Logros y campeonatos del Dojo Ichigeki
// ─────────────────────────────────────────────────────────────────────────────
//
//  Las publicaciones (Facebook/Instagram embeds) vienen desde Sanity como
//  documentos de tipo "publicacion". Cata las crea desde el Studio pegando
//  el código "Insertar publicación" de cada red social.
//
//  Los scripts de Facebook SDK e Instagram embed.js se cargan
//  automáticamente con next/script (lazyOnload) cuando hay al menos
//  un post en el array — no necesitas hacer nada extra.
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
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Prevenir scroll del body mientras el lightbox está abierto
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100dvw',
        height: '100dvh',
        backgroundColor: 'rgba(0,0,0,0.88)',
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
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </div>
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

  const bgImage = torneo.imagenUrl
    ? `linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0.6) 100%), url(${torneo.imagenUrl})`
    : undefined;

  return (
    <div
      onClick={() => torneo.imagenUrlCompleta && onImageClick(torneo.imagenUrlCompleta)}
      style={{
        display: 'flex',
        overflow: 'hidden',
        borderRadius: '6px',
        cursor: torneo.imagenUrl ? 'zoom-in' : 'default',
        border: '1px solid rgba(244,240,230,0.14)',
      }}
    >
      {/* ── Bloque de fecha (izquierda) — día completo + número + mes + hora ── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          flex: '0 0 100px',
          backgroundColor: DOJO.black,
          padding: '16px 14px',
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
            fontFamily: 'var(--font-display)',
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

      {/* ── Contenido con imagen de fondo — TODO EN UN SOLO DIV ── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '16px',
          backgroundImage: bgImage,
          backgroundColor: DOJO.black,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Texto (título + lugar/desc) */}
        <div style={{ minWidth: 0 }}>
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

        {/* Pills de disciplina */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '6px',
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
                  backgroundColor: DOJO.black,
                  border: '1px solid rgba(244,240,230,0.14)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                {/* Header de la tarjeta */}
                <div
                  style={{
                    padding: '14px 20px 0',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '13px',
                      letterSpacing: '3px',
                      color: DOJO.red,
                      textTransform: 'uppercase',
                    }}
                  >
                    PUBLICACIÓN DESTACADA
                  </span>
                </div>
                {/* Contenedor del embed con padding y scroll horizontal de seguridad */}
                <div
                  style={{
                    padding: '16px 20px 20px',
                    width: '100%',
                    overflowX: 'auto',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{ minWidth: '300px', maxWidth: '100%' }}
                    dangerouslySetInnerHTML={{ __html: post.embedHtml }}
                  />
                </div>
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
