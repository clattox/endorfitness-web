import Image from 'next/image';
import { DOJO } from '../layout';

// El "sello" es el elemento signature que se repite en las 3 páginas:
// un anillo doble tipo timbre alrededor del logo real de cada disciplina,
// con una leve rotación e ink-bleed (sombra difusa) — refuerza la idea
// de "certificación" / linaje del dojo sin inventar un logo nuevo.
export function DisciplineSeal({
  src,
  alt,
  size = 180,
  rotate = -3,
}: {
  src: string;
  alt: string;
  size?: number;
  rotate?: number;
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -10,
          borderRadius: '50%',
          border: `1px solid ${DOJO.red}`,
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          boxShadow: `0 0 0 2px ${DOJO.paper}, 0 12px 30px rgba(0,0,0,0.55)`,
          overflow: 'hidden',
          backgroundColor: DOJO.paper,
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
    </div>
  );
}
