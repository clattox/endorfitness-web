import { DOJO } from './dojo-tokens';

type ScheduleItem = { day: string; time: string };

// Horarios reales extraídos del póster de Endorfitness.
// Se muestran en fuente monoespaciada para que lea como un
// "tablero" — refuerza que es información operativa, no decorativa.
export function ScheduleBoard({ items }: { items: ScheduleItem[] }) {
  return (
    <div
      style={{
        border: `1px solid rgba(244,240,230,0.15)`,
        borderRadius: '4px',
        overflow: 'hidden',
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 20px',
            borderBottom:
              i === items.length - 1 ? 'none' : '1px solid rgba(244,240,230,0.08)',
            backgroundColor: i % 2 === 0 ? 'rgba(244,240,230,0.03)' : 'transparent',
          }}
        >
          <span
            style={{
              textTransform: 'uppercase',
              fontSize: '13px',
              letterSpacing: '2px',
              color: DOJO.grey,
            }}
          >
            {item.day}
          </span>
          <span
            style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '20px',
              fontWeight: 700,
              color: DOJO.paper,
            }}
          >
            {item.time}
          </span>
        </div>
      ))}
    </div>
  );
}
