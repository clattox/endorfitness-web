import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Endorfitness Cañete',
  description: 'Política de privacidad y protección de datos personales de Endorfitness Cañete, en cumplimiento de la Ley 21.719 (Chile).',
};

export default function PoliticaPrivacidadPage() {
  return (
    <main
      style={{
        maxWidth: '780px',
        margin: '0 auto',
        padding: '80px 24px 120px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#111111',
      }}
    >
      {/* Navegación de retorno */}
      <Link
        href="/"
        style={{
          display: 'inline-block',
          fontSize: '13px',
          fontWeight: 600,
          color: '#D85A30',
          textDecoration: 'none',
          marginBottom: '40px',
        }}
      >
        ← Volver al inicio
      </Link>

      <h1
        style={{
          fontSize: 'clamp(28px, 5vw, 40px)',
          fontWeight: 900,
          lineHeight: 1.1,
          marginBottom: '10px',
        }}
      >
        POLÍTICA DE <span style={{ color: '#D85A30' }}>PRIVACIDAD</span>
      </h1>
      <p
        style={{
          fontSize: '13px',
          color: '#888888',
          marginBottom: '40px',
        }}
      >
        Última actualización: julio 2026
      </p>

      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        En <strong>Endorfitness Cañete</strong> nos comprometemos a proteger tu privacidad
        y tus datos personales. Esta política explica qué información recopilamos, cómo la
        usamos y cuáles son tus derechos conforme a la{' '}
        <strong>Ley 21.719 sobre Protección de Datos Personales</strong> de la República de
        Chile, vigente desde el 1 de diciembre de 2026.
      </p>

      {/* 1. Responsable del tratamiento */}
      <SectionTitle>1. Responsable del tratamiento</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        El responsable del tratamiento de tus datos personales es:
      </p>
      <ul style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px', paddingLeft: '20px' }}>
        <li><strong>Endorfitness Cañete</strong> — Estudio de entrenamiento funcional y artes marciales.</li>
        <li>Contacto: <a href="https://wa.me/56966862346" style={{ color: '#D85A30' }}>WhatsApp +56 9 6686 2346</a></li>
        <li>Correo electrónico de contacto para temas de privacidad: disponible a través del WhatsApp oficial.</li>
      </ul>

      {/* 2. Datos que recopilamos */}
      <SectionTitle>2. Datos que recopilamos</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '16px' }}>
        Actualmente, el sitio web <strong>endorfitness.cl</strong> no recopila datos personales
        de forma activa. Sin embargo, es importante que sepas lo siguiente:
      </p>
      <ul style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px', paddingLeft: '20px' }}>
        <li>
          <strong>Sistema de registro de asistencia (desactivado):</strong> El sitio incluye un
          sistema de registro de asistencia que, de activarse en el futuro, recopilaría
          <strong> nombre y correo electrónico</strong> de los alumnos que confirmen su ingreso
          a clases. Estos datos se almacenarían en <strong>Supabase</strong> (proveedor de base
          de datos en la nube con sede en EE.UU.). Actualmente este sistema está desactivado
          (<code>ATTENDANCE_SYSTEM_ENABLED = false</code>) y no se está recolectando ningún dato
          a través de él.
        </li>
        <li>
          <strong>Comunicaciones vía WhatsApp:</strong> Si nos contactas a través del botón de
          WhatsApp en el sitio, la conversación se realiza directamente en la plataforma de
          WhatsApp (Meta). Endorfitness no almacena ni procesa los datos de esas conversaciones
          fuera de la aplicación de WhatsApp.
        </li>
        <li>
          <strong>No utilizamos formularios de contacto</strong> que almacenen datos en servidores
          propios.
        </li>
      </ul>

      {/* 3. Finalidad del tratamiento */}
      <SectionTitle>3. Finalidad del tratamiento</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '16px' }}>
        En caso de que el sistema de registro de asistencia se active, los datos recopilados
        (nombre y correo electrónico) se utilizarán exclusivamente para:
      </p>
      <ul style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px', paddingLeft: '20px' }}>
        <li>Gestionar el ingreso y control de asistencia a las clases.</li>
        <li>Mantener un registro interno de participación.</li>
        <li>Comunicarnos contigo respecto a tu horario o estado de tu membresía.</li>
      </ul>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        No utilizamos tus datos para fines de marketing automatizado, perfiles comerciales ni
        cesión a terceros no relacionados con la operación del estudio.
      </p>

      {/* 4. Cookies y tecnologías similares */}
      <SectionTitle>4. Cookies y tecnologías similares</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '16px' }}>
        Este sitio utiliza las siguientes tecnologías que pueden considerarse cookies o
        mecanismos equivalentes:
      </p>
      <ul style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px', paddingLeft: '20px' }}>
        <li>
          <strong>Google Fonts:</strong> El sitio carga fuentes tipográficas desde los servidores
          de Google. Esto puede implicar la transmisión de tu dirección IP a Google LLC
          (EE.UU.). Puedes revisar la política de privacidad de Google en{' '}
          <a href="https://policies.google.com/privacy" target="_blank" style={{ color: '#D85A30' }}>
            policies.google.com/privacy
          </a>.
        </li>
        <li>
          <strong>Vercel (hosting):</strong> El sitio está alojado en Vercel Inc. (EE.UU.).
          Vercel puede recopilar datos de acceso anónimos con fines de rendimiento y seguridad.
          Revisa su política en{' '}
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" style={{ color: '#D85A30' }}>
            vercel.com/legal/privacy-policy
          </a>.
        </li>
        <li>
          <strong>Cloudflare:</strong> Utilizamos Cloudflare como proxy DNS y red de distribución
          de contenido (CDN). Cloudflare puede procesar tu dirección IP con fines de seguridad
          y optimización. Más información en{' '}
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" style={{ color: '#D85A30' }}>
            cloudflare.com/privacypolicy
          </a>.
        </li>
        <li>
          <strong>Almacenamiento local (localStorage):</strong> El sitio utiliza el almacenamiento
          local de tu navegador para recordar tu preferencia de cookies (aceptar, rechazar o
          configurar). Esta información no se envía a nuestros servidores.
        </li>
      </ul>

      {/* 5. Base legal */}
      <SectionTitle>5. Base legal para el tratamiento</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        El tratamiento de datos personales se basa en tu <strong>consentimiento</strong>, el cual
        puedes otorgar, denegar o revocar en cualquier momento a través del banner de cookies
        del sitio o contactándonos directamente.
      </p>

      {/* 6. Derechos del titular */}
      <SectionTitle>6. Tus derechos (ARCO)</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '16px' }}>
        De acuerdo con la Ley 21.719, tienes los siguientes derechos sobre tus datos personales:
      </p>
      <ul style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px', paddingLeft: '20px' }}>
        <li><strong>Acceso:</strong> Solicitar información sobre qué datos tuyos estamos tratando.</li>
        <li><strong>Rectificación:</strong> Solicitar la corrección de datos inexactos o incompletos.</li>
        <li><strong>Cancelación (eliminación):</strong> Solicitar la eliminación de tus datos cuando ya no sean necesarios.</li>
        <li><strong>Oposición:</strong> Oponerte al tratamiento de tus datos para fines específicos.</li>
        <li><strong>Portabilidad:</strong> Solicitar la entrega de tus datos en un formato estructurado.</li>
      </ul>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        Para ejercer cualquiera de estos derechos, contáctanos a través de{' '}
        <a href="https://wa.me/56966862346" style={{ color: '#D85A30' }}>WhatsApp +56 9 6686 2346</a>.
        Responderemos a tu solicitud dentro de los plazos establecidos por la ley.
      </p>

      {/* 7. Transferencia internacional */}
      <SectionTitle>7. Transferencia internacional de datos</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        Los servicios de terceros que utilizamos (Supabase, Vercel, Google Fonts, Cloudflare)
        pueden implicar la transferencia de datos a Estados Unidos u otros países. Al utilizar
        este sitio, consientes estas transferencias en la medida necesaria para el
        funcionamiento del servicio.
      </p>

      {/* 8. Seguridad */}
      <SectionTitle>8. Medidas de seguridad</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        Implementamos medidas técnicas y organizativas adecuadas para proteger tus datos
        personales contra acceso no autorizado, pérdida o destrucción, incluyendo el uso de
        conexiones HTTPS (SSL/TLS), autenticación mediante Supabase y buenas prácticas de
        desarrollo.
      </p>

      {/* 9. Cambios */}
      <SectionTitle>9. Cambios a esta política</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        Podemos actualizar esta política de privacidad periódicamente. Te recomendamos revisar
        esta página cada cierto tiempo. Los cambios significativos serán comunicados a través
        del sitio web.
      </p>

      {/* 10. Contacto */}
      <SectionTitle>10. Contacto</SectionTitle>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#333333', marginBottom: '30px' }}>
        Si tienes preguntas sobre esta política de privacidad o sobre el tratamiento de tus
        datos personales, puedes contactarnos en cualquier momento a través de{' '}
        <a href="https://wa.me/56966862346" style={{ color: '#D85A30' }}>WhatsApp +56 9 6686 2346</a>.
      </p>

      <hr style={{ border: 'none', borderTop: '1px solid #EEEEEE', margin: '40px 0' }} />

      <Link
        href="/"
        style={{
          display: 'inline-block',
          fontSize: '13px',
          fontWeight: 600,
          color: '#D85A30',
          textDecoration: 'none',
        }}
      >
        ← Volver a Endorfitness
      </Link>
    </main>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: '18px',
        fontWeight: 700,
        color: '#111111',
        marginTop: '40px',
        marginBottom: '12px',
      }}
    >
      {children}
    </h2>
  );
}
