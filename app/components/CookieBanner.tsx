'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
//  COOKIE BANNER — Cumplimiento Ley 21.719 (Chile, vigente 1 dic 2026)
// ─────────────────────────────────────────────────────────────────────────────
//
//  Almacena la preferencia del usuario en localStorage bajo la clave
//  "endorfitness-cookie-consent" con el valor:
//    - "accepted"  → aceptó todas las cookies
//    - "rejected"  → rechazó todas las cookies no necesarias
//    - "configured" → aceptó solo las categorías seleccionadas
//
//  Categorías:
//    - Necesarias (siempre activas): funcionamiento básico del sitio
//    - Análisis: Google Fonts (carga externa), Vercel Analytics
// ─────────────────────────────────────────────────────────────────────────────

type ConsentChoice = 'accepted' | 'rejected' | 'configured' | null;

interface CookiePreferences {
  necessary: true;   // siempre activas
  analytics: boolean;
}

const STORAGE_KEY = 'endorfitness-cookie-consent';
const PREFERENCES_KEY = 'endorfitness-cookie-preferences';

function getStoredConsent(): ConsentChoice {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(STORAGE_KEY) as ConsentChoice;
}

// ── La decisión de cookies como store externo (para useSyncExternalStore) ────
// Evento interno con el que avisamos que la decisión cambió.
const CONSENT_EVENT = 'endorfitness-cookie-consent-change';

function subscribeToConsent(onChange: () => void): () => void {
  // 'storage' cubre los cambios hechos desde otra pestaña; CONSENT_EVENT los locales.
  window.addEventListener('storage', onChange);
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CONSENT_EVENT, onChange);
  };
}

function getConsentSnapshot(): ConsentChoice {
  return getStoredConsent();
}

// En el server no hay localStorage: se asume "sin decisión" (el banner sale en el
// HTML) y React re-lee el snapshot real al terminar la hidratación.
function getServerConsentSnapshot(): ConsentChoice {
  return null;
}

function getStoredPreferences(): CookiePreferences {
  if (typeof window === 'undefined') return { necessary: true, analytics: false };
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { necessary: true, analytics: false };
}

export default function CookieBanner() {
  // La decisión vive en localStorage (store externo): useSyncExternalStore la lee
  // sin efectos de inicialización ni estados espejo, y re-renderiza cuando cambia.
  const consent = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );
  const [showConfig, setShowConfig] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>({ necessary: true, analytics: false });
  const bannerRef = useRef<HTMLDivElement>(null);

  // 🍪 Publica la altura real del banner en <body> mientras está visible.
  // La consume el botón de WhatsApp desde globals.css (.pill-whatsapp) para
  // correrse hacia arriba y no quedar tapado por el banner (zIndex 9999).
  // Va antes del return condicional de abajo porque los hooks no se condicionan.
  useEffect(() => {
    const el = bannerRef.current;
    const body = document.body;
    // Sin banner montado (ya decidió, o se desmonta en la hidratación si había
    // decisión guardada) no publicamos nada.
    if (!el || getStoredConsent() !== null) return;

    const sync = () => {
      const height = Math.ceil(el.getBoundingClientRect().height);
      body.dataset.cookieBanner = 'visible';
      body.style.setProperty('--cookie-banner-height', `${height}px`);
      window.dispatchEvent(
        new CustomEvent('cookie-banner:change', { detail: { visible: true, height } })
      );
    };

    sync(); // vista principal, al montar
    const resizeObserver = new ResizeObserver(sync); // cambio de vista, wrap o resize
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      body.removeAttribute('data-cookie-banner');
      body.style.removeProperty('--cookie-banner-height');
      window.dispatchEvent(
        new CustomEvent('cookie-banner:change', { detail: { visible: false, height: 0 } })
      );
    };
  }, [consent, showConfig]);

  // No mostrar nada si ya decidió
  if (consent !== null) return null;

  // Guarda la decisión en localStorage y avisa al store (dispara el re-render)
  const saveConsent = (choice: ConsentChoice, preferences: CookiePreferences) => {
    localStorage.setItem(STORAGE_KEY, choice as string);
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  const handleAccept = () => saveConsent('accepted', { necessary: true, analytics: true });

  const handleReject = () => saveConsent('rejected', { necessary: true, analytics: false });

  // Abre la vista de configuración con las preferencias guardadas (si las hay)
  const handleOpenConfig = () => {
    setPrefs(getStoredPreferences());
    setShowConfig(true);
  };

  const handleSaveConfig = () => {
    saveConsent('configured', prefs);
    setShowConfig(false);
  };

  // Vista de configuración
  if (showConfig) {
    return (
      <div
        ref={bannerRef}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid #EEEEEE',
          boxShadow: '0 -8px 30px rgba(0,0,0,0.12)',
          padding: '28px 24px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h3
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#111111',
              margin: '0 0 20px',
            }}
          >
            Configurar cookies
          </h3>

          {/* Necesarias — siempre activas */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 0',
              borderBottom: '1px solid #EEEEEE',
            }}
          >
            <div>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#111111' }}>
                Cookies necesarias
              </span>
              <p style={{ fontSize: '12px', color: '#888888', margin: '4px 0 0', lineHeight: 1.4 }}>
                Funcionamiento básico del sitio. Siempre activas.
              </p>
            </div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#888888',
                backgroundColor: '#F5F5F3',
                padding: '4px 10px',
                borderRadius: '4px',
              }}
            >
              Siempre activas
            </span>
          </div>

          {/* Análisis — toggle */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 0',
              borderBottom: '1px solid #EEEEEE',
            }}
          >
            <div>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#111111' }}>
                Cookies de análisis
              </span>
              <p style={{ fontSize: '12px', color: '#888888', margin: '4px 0 0', lineHeight: 1.4 }}>
                Google Fonts, Vercel Analytics. Mejoran tu experiencia.
              </p>
            </div>
            <button
              onClick={() => setPrefs((p) => ({ ...p, analytics: !p.analytics }))}
              style={{
                width: '44px',
                height: '24px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                backgroundColor: prefs.analytics ? '#D85A30' : '#DDDDDD',
                transition: 'background-color 0.2s ease',
                padding: 0,
              }}
              aria-label={prefs.analytics ? 'Desactivar cookies de análisis' : 'Activar cookies de análisis'}
            >
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  left: prefs.analytics ? '22px' : '2px',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  transition: 'left 0.2s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }}
              />
            </button>
          </div>

          {/* Botones */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginTop: '20px',
              justifyContent: 'flex-end',
            }}
          >
            <button
              onClick={() => setShowConfig(false)}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: '1px solid #DDDDDD',
                backgroundColor: '#FFFFFF',
                color: '#333333',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                minHeight: '44px',
              }}
            >
              Volver
            </button>
            <button
              onClick={handleSaveConfig}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#D85A30',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                minHeight: '44px',
              }}
            >
              Guardar preferencias
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Vista principal del banner
  return (
    <div
      ref={bannerRef}
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #EEEEEE',
        boxShadow: '0 -8px 30px rgba(0,0,0,0.12)',
        padding: '24px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <p
          style={{
            fontSize: '14px',
            lineHeight: 1.6,
            color: '#333333',
            margin: 0,
          }}
        >
          Este sitio utiliza cookies para mejorar tu experiencia. Puedes aceptar,
          rechazar o configurar tus preferencias.{' '}
          <a
            href="/politica-privacidad"
            style={{
              color: '#D85A30',
              textDecoration: 'underline',
              fontWeight: 500,
            }}
          >
            Más información
          </a>
        </p>

        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={handleAccept}
            style={{
              flex: '1 1 140px',
              padding: '12px 20px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#D85A30',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              minHeight: '44px',
              letterSpacing: '0.5px',
            }}
          >
            Aceptar
          </button>
          <button
            onClick={handleReject}
            style={{
              flex: '1 1 140px',
              padding: '12px 20px',
              borderRadius: '8px',
              border: '1px solid #DDDDDD',
              backgroundColor: '#FFFFFF',
              color: '#333333',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              minHeight: '44px',
              letterSpacing: '0.5px',
            }}
          >
            Rechazar
          </button>
          <button
            onClick={handleOpenConfig}
            style={{
              flex: '1 1 140px',
              padding: '12px 20px',
              borderRadius: '8px',
              border: '1px solid #DDDDDD',
              backgroundColor: '#FFFFFF',
              color: '#333333',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              minHeight: '44px',
            }}
          >
            Configurar
          </button>
        </div>
      </div>
    </div>
  );
}
