'use client';

import Script from 'next/script';
import { DOJO } from './dojo-tokens';

// ─────────────────────────────────────────────────────────────────────────────
//  ACHIEVEMENTS SECTION — Logros y campeonatos del Dojo Ichigeki
// ─────────────────────────────────────────────────────────────────────────────
//
//  CÓMO AGREGAR UN POST NUEVO (cuando Cata tenga contenido real):
//
//  1. En la página que corresponda (karate/page.tsx o kickboxing/page.tsx),
//     agrega un objeto al array `achievements`:
//
//     const achievements: Achievement[] = [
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
}

export default function AchievementsSection({ posts }: Props) {
  const hasPosts = posts.length > 0;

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

      {hasPosts ? (
        <>
          {/* Carga diferida de scripts de embeds solo cuando hay contenido real */}
          <Script
            src="https://connect.facebook.net/es_LA/sdk.js#xfbml=1&version=v22.0"
            strategy="lazyOnload"
          />
          <Script
            src="https://www.instagram.com/embed.js"
            strategy="lazyOnload"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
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
