import type { Metadata } from 'next';
import { DOJO } from '../_components/dojo-tokens';
import { DisciplineSeal } from '../_components/DisciplineSeal';
import { ScheduleBoard } from '../_components/ScheduleBoard';
import AchievementsSection from '../_components/AchievementsSection';
import type { Achievement } from '../_components/AchievementsSection';
import { getTorneosPorDisciplina, getPublicacionesPorDisciplina } from '../../../sanity/lib/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Kickboxing Ichigeki | Dojo Ichigeki Cañete',
  description: 'Clases de Kickboxing Ichigeki en el Dojo Ichigeki Cañete, lunes, miércoles y viernes.',
};

export default async function KickboxingPage() {
  const [publicaciones, torneos] = await Promise.all([
    getPublicacionesPorDisciplina('kickboxing'),
    getTorneosPorDisciplina('kickboxing'),
  ]);

  const achievements: Achievement[] = publicaciones.map((p) => ({
    id: p._id,
    embedHtml: p.embedHtml,
    titulo: p.titulo,
    resumen: p.resumen,
    imagenUrl: p.imagenUrl,
    fecha: p.fecha,
    disciplina: p.disciplina,
  }));

  return (
    <section style={{ maxWidth: '820px', margin: '0 auto', padding: '70px 24px 100px' }}>
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
        <DisciplineSeal
          src="/Images/dojo/logo-ichigeki-academy.png"
          alt="Ichigeki International Academy"
          size={140}
          rotate={4}
        />
        <div>
          <span style={{ fontSize: '12px', letterSpacing: '3px', color: DOJO.red, textTransform: 'uppercase' }}>
            Ichigeki International Academy
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(38px, 7vw, 64px)',
              letterSpacing: '1px',
              lineHeight: 1,
              marginTop: '10px',
            }}
          >
            KICKBOXING <span style={{ color: DOJO.red }}>ICHIGEKI</span>
          </h1>
        </div>
      </div>

      <p style={{ fontSize: '16px', lineHeight: 1.7, color: DOJO.grey, marginBottom: '50px' }}>
        Kickboxing Ichigeki combina golpes de puño y pierna con un trabajo físico intenso,
        bajo la metodología de Ichigeki International Academy — "ichigeki", un solo
        golpe decisivo.
      </p>

      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          letterSpacing: '1px',
          marginBottom: '18px',
        }}
      >
        HORARIO
      </h2>
      <ScheduleBoard
        items={[
          { day: 'Lunes', time: '20:30' },
          { day: 'Miércoles', time: '20:30' },
          { day: 'Viernes', time: '19:15' },
        ]}
      />

      <p style={{ fontSize: '13px', color: DOJO.grey, marginTop: '16px', lineHeight: 1.6 }}>
        Nota: el horario de "Kickboxing recreativo" (lunes y miércoles 17:30) es una
        clase distinta del estudio general, no forma parte de esta disciplina. Avísame si
        quieres que también la enlacemos desde aquí.
      </p>

      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          letterSpacing: '1px',
          margin: '40px 0 18px',
        }}
      >
        INSTRUCTORES
      </h2>
      <p style={{ fontSize: '15px', lineHeight: 1.7, color: DOJO.paper, marginBottom: 0 }}>
        Senpai Ramón Sanhueza y Senpai Elizabeth Torres.
      </p>

      <AchievementsSection posts={achievements} torneos={torneos} />
    </section>
  );
}
