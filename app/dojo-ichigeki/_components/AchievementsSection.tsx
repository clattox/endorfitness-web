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
  titulo?: string;
  resumen?: string;
  imagenUrl?: string;
  fecha?: string;
  disciplina?: string[];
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

// ── Lightbox para imagen de torneo ───────────────────────────────────────────

function ImageLightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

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

// ── Lightbox para embed de publicación (Facebook/Instagram) ──────────────────

function EmbedLightbox({ embedHtml, onClose }: { embedHtml: string; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const embedContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);

    // Reprocesar los widgets de Facebook/Instagram después de montar el HTML
    const timer = setTimeout(() => {
      if (typeof (window as any).FB !== 'undefined' && (window as any).FB?.XFBML) {
        try { (window as any).FB.XFBML.parse(embedContainerRef.current); } catch {}
      }
      if (typeof (window as any).instgrm !== 'undefined' && (window as any).instgrm?.Embeds) {
        try { (window as any).instgrm.Embeds.process(); } catch {}
      }
    }, 500);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      clearTimeout(timer);
    };
  }, [onClose]);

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
      <div
        ref={embedContainerRef}
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          padding: '20px',
          maxWidth: '500px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          margin: '0 16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }}
        dangerouslySetInnerHTML={{ __html: embedHtml }}
      />
    </div>
  );
}

// ── Tarjeta unificada (torneo / publicación) ─────────────────────────────────

function UnifiedCard({
  children,
  onClick,
  cursor,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  cursor?: string;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        overflow: 'hidden',
        borderRadius: '6px',
        cursor: cursor || 'default',
        border: '1px solid rgba(244,240,230,0.14)',
      }}
    >
      {children}
    </div>
  );
}

// ── TorneoCard (sin cambios visuales) ────────────────────────────────────────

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
    <UnifiedCard
      onClick={() => torneo.imagenUrlCompleta && onImageClick(torneo.imagenUrlCompleta)}
      cursor={torneo.imagenUrl ? 'zoom-in' : 'default'}
    >
      {/* ── Bloque de fecha (izquierda) ── */}
      <DateBlock dia={dia} diaNum={diaNum} mes={mes} hora={torneo.hora} />

      {/* ── Contenido con imagen de fondo ── */}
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
        <DisciplinePills disciplina={torneo.disciplina} />
      </div>
    </UnifiedCard>
  );
}

// ── PublicacionCard (mismo layout visual que TorneoCard) ─────────────────────

function PublicacionCard({
  post,
  onEmbedClick,
}: {
  post: Achievement;
  onEmbedClick: () => void;
}) {
  // Bloque izquierdo: fecha si existe, o ícono de publicación
  const leftBlock = post.fecha ? (
    <DateBlock
      dia={diaCompleto(post.fecha)}
      diaNum={numDia(post.fecha)}
      mes={mesAbr(post.fecha)}
    />
  ) : (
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
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke={DOJO.red}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z" />
        <path d="M8 10h8" />
        <path d="M8 14h5" />
        <path d="M8 18h8" />
      </svg>
      <span
        style={{
          fontSize: '9px',
          fontWeight: 700,
          letterSpacing: '1.5px',
          color: DOJO.grey,
          textTransform: 'uppercase',
          marginTop: '6px',
        }}
      >
        Post
      </span>
    </div>
  );

  // Imagen de fondo
  const bgImage = post.imagenUrl
    ? `linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0.6) 100%), url(${post.imagenUrl})`
    : undefined;

  // Fondo de respaldo si no hay imagenUrl
  const fallbackBg = !post.imagenUrl
    ? {
        background: `radial-gradient(circle at 20% 30%, ${DOJO.redDark}40 0%, ${DOJO.black} 100%)`,
        position: 'relative' as const,
        overflow: 'hidden' as const,
      }
    : {};

  return (
    <UnifiedCard onClick={onEmbedClick} cursor="pointer">
      {leftBlock}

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
          ...fallbackBg,
        }}
      >
        {/* Ícono decorativo semi-transparente en fondo de respaldo */}
        {!post.imagenUrl && (
          <div
            style={{
              position: 'absolute',
              right: '-10px',
              bottom: '-10px',
              opacity: 0.08,
              pointerEvents: 'none',
            }}
          >
            <svg width="100" height="100" viewBox="0 0 24 24" fill={DOJO.red} stroke="none">
              <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z" />
              <path d="M8 10h8" />
              <path d="M8 14h5" />
              <path d="M8 18h8" />
            </svg>
          </div>
        )}

        <div style={{ minWidth: 0, position: 'relative', zIndex: 1 }}>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              letterSpacing: '0.5px',
              margin: '0 0 4px',
              color: DOJO.paper,
            }}
          >
            {post.titulo || 'Publicación'}
          </h3>
          {post.resumen && (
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
              {post.resumen}
            </p>
          )}
        </div>

        {post.disciplina && post.disciplina.length > 0 && (
          <DisciplinePills disciplina={post.disciplina} />
        )}
      </div>
    </UnifiedCard>
  );
}

// ── Sub-componentes compartidos ──────────────────────────────────────────────

function DateBlock({
  dia,
  diaNum,
  mes,
  hora,
}: {
  dia: string;
  diaNum: string;
  mes: string;
  hora?: string;
}) {
  return (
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
      {hora && (
        <span
          style={{
            fontSize: '11px',
            color: DOJO.grey,
            letterSpacing: '0.5px',
            marginTop: '6px',
          }}
        >
          {hora}
        </span>
      )}
    </div>
  );
}

function DisciplinePills({ disciplina }: { disciplina: string[] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '6px',
        flexShrink: 0,
      }}
    >
      {disciplina.map((d) => (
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
  );
}

// ── AchievementsSection ──────────────────────────────────────────────────────

export default function AchievementsSection({ posts, torneos = [] }: Props) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [embedContent, setEmbedContent] = useState<string | null>(null);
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

      {/* Lightbox para imagen de torneo */}
      {lightboxSrc && (
        <ImageLightbox
          src={lightboxSrc}
          alt="Imagen del torneo"
          onClose={() => setLightboxSrc(null)}
        />
      )}

      {/* Lightbox para embed de publicación */}
      {embedContent && (
        <EmbedLightbox
          embedHtml={embedContent}
          onClose={() => setEmbedContent(null)}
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

            {/* Posts de redes sociales (tarjetas unificadas) */}
            {posts.map((post) => (
              <PublicacionCard
                key={post.id}
                post={post}
                onEmbedClick={() => setEmbedContent(post.embedHtml)}
              />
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
