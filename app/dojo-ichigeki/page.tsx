import Link from 'next/link';
import { DOJO } from './_components/dojo-tokens';
import { DisciplineSeal } from './_components/DisciplineSeal';

const VALUES = ['Disciplina', 'Respeto', 'Esfuerzo', 'Unión'];

export default function DojoIchigekiPage() {
  return (
    <>
      {/* --- HERO --- */}
      <header
        style={{
          position: 'relative',
          padding: '90px 24px 70px',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Kanji verticales como textura tipográfica — no es un logo,
            es el carácter 拳 ("puño") tipeado en grande, como en el
            banner de referencia, pero ejecutado con CSS en vez de imagen. */}
        <span
          aria-hidden
          style={{
            position: 'absolute',
            left: '2%',
            top: '10%',
            writingMode: 'vertical-rl',
            fontSize: 'clamp(60px, 12vw, 160px)',
            fontFamily: 'var(--font-display)',
            color: 'rgba(196,18,46,0.12)',
            letterSpacing: '10px',
            userSelect: 'none',
          }}
        >
          拳
        </span>
        <div
          aria-hidden
          style={{
            position: 'absolute',
            right: '2%',
            top: '50%',
            transform: 'translateY(-50%)',
            width: 'clamp(50px, 10vw, 130px)',
            height: 'clamp(50px, 10vw, 130px)',
            opacity: 0.18,
            pointerEvents: 'none',
          }}
        >
          <img
            src="/Images/dojo/logo-ichigeki-fitness.png"
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>

        <span
          style={{
            fontSize: '13px',
            letterSpacing: '4px',
            color: DOJO.red,
            fontWeight: 700,
            textTransform: 'uppercase',
          }}
        >
          Artes marciales · Cañete
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(52px, 11vw, 120px)',
            lineHeight: 0.95,
            letterSpacing: '2px',
            margin: '18px 0 10px',
          }}
        >
          DOJO ICHIGEKI
          <br />
          <span style={{ color: DOJO.red }}>CAÑETE</span>
        </h1>

        <p
          style={{
            maxWidth: '480px',
            margin: '0 auto',
            fontSize: '16px',
            lineHeight: 1.6,
            color: DOJO.grey,
          }}
        >
          Entrenamos el cuerpo,{' '}
          <span style={{ color: DOJO.paper, fontWeight: 600 }}>fortalecemos</span> el
          carácter.
        </p>
      </header>

      {/* --- VALORES --- */}
      <section
        style={{
          backgroundColor: '#000',
          padding: '20px 24px',
          borderTop: '1px solid rgba(244,240,230,0.1)',
          borderBottom: '1px solid rgba(244,240,230,0.1)',
        }}
      >
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '12px 32px',
          }}
        >
          {VALUES.map((v) => (
            <span
              key={v}
              style={{
                fontSize: '13px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: DOJO.paper,
              }}
            >
              {v}
            </span>
          ))}
        </div>
      </section>

      {/* --- DISCIPLINAS --- */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '90px 24px' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 5vw, 44px)',
            letterSpacing: '1px',
            marginBottom: '50px',
            textAlign: 'center',
          }}
        >
          NUESTRAS DISCIPLINAS
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
          }}
        >
          {/* Karate */}
          <Link
            href="/dojo-ichigeki/karate"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '22px',
              padding: '46px 30px',
              border: '1px solid rgba(244,240,230,0.14)',
              borderRadius: '6px',
              textDecoration: 'none',
              color: DOJO.paper,
              backgroundColor: 'rgba(244,240,230,0.02)',
            }}
          >
            <DisciplineSeal
              src="/Images/dojo/logo-kyokushin-karate.png"
              alt="Kyokushin International Karate Organization"
              rotate={-4}
            />
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '30px',
                  letterSpacing: '1px',
                  marginBottom: '8px',
                }}
              >
                KARATE <span style={{ color: DOJO.red }}>KYOKUSHIN</span>
              </h3>
              <p style={{ fontSize: '14px', color: DOJO.grey, lineHeight: 1.6 }}>
                Martes 19:00 y jueves 19:30 hrs.
              </p>
            </div>
            <span
              style={{
                fontSize: '12px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: DOJO.red,
                borderBottom: `1px solid ${DOJO.red}`,
                paddingBottom: '2px',
              }}
            >
              Ver detalles
            </span>
          </Link>

          {/* Kickboxing */}
          <Link
            href="/dojo-ichigeki/kickboxing"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '22px',
              padding: '46px 30px',
              border: '1px solid rgba(244,240,230,0.14)',
              borderRadius: '6px',
              textDecoration: 'none',
              color: DOJO.paper,
              backgroundColor: 'rgba(244,240,230,0.02)',
            }}
          >
            <DisciplineSeal
              src="/Images/dojo/logo-ichigeki-academy.png"
              alt="Ichigeki International Academy"
              rotate={4}
            />
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '30px',
                  letterSpacing: '1px',
                  marginBottom: '8px',
                }}
              >
                KICKBOXING <span style={{ color: DOJO.red }}>ICHIGEKI</span>
              </h3>
              <p style={{ fontSize: '14px', color: DOJO.grey, lineHeight: 1.6 }}>
                Lunes, miércoles y viernes.
              </p>
            </div>
            <span
              style={{
                fontSize: '12px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: DOJO.red,
                borderBottom: `1px solid ${DOJO.red}`,
                paddingBottom: '2px',
              }}
            >
              Ver detalles
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
