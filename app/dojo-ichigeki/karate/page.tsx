import type { Metadata } from 'next';
import { DOJO } from '../_components/dojo-tokens';
import { DisciplineSeal } from '../_components/DisciplineSeal';
import { ScheduleBoard } from '../_components/ScheduleBoard';
import AchievementsSection from '../_components/AchievementsSection';
import type { Achievement } from '../_components/AchievementsSection';
import { getTorneosPorDisciplina, getPublicacionesPorDisciplina } from '../../../sanity/lib/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Karate Kyokushin | Dojo Ichigeki Cañete',
  description: 'Clases de Karate Kyokushin en el Dojo Ichigeki Cañete, martes y jueves 19:30 hrs.',
};

export default async function KaratePage() {
  const [publicaciones, torneos] = await Promise.all([
    getPublicacionesPorDisciplina('karate'),
    getTorneosPorDisciplina('karate'),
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
          src="/Images/dojo/logo-kyokushin-karate.png"
          alt="Kyokushin International Karate Organization"
          size={140}
          rotate={-4}
        />
        <div>
          <span style={{ fontSize: '12px', letterSpacing: '3px', color: DOJO.red, textTransform: 'uppercase' }}>
            Kyokushin International Karate Organization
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
            KARATE <span style={{ color: DOJO.red }}>KYOKUSHIN</span>
          </h1>
        </div>
      </div>

      <p style={{ fontSize: '16px', lineHeight: 1.7, color: DOJO.grey, marginBottom: '50px' }}>
        El Karate Kyokushin es un estilo de contacto pleno, enfocado en la fuerza física y
        mental a través de la disciplina y la constancia. En el Dojo Ichigeki Cañete se
        enseña bajo el alero de Kyokushin International Karate Organization, respetando
        el linaje y los valores tradicionales del estilo.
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
          { day: 'Martes', time: '19:00' },
          { day: 'Jueves', time: '19:30' },
        ]}
      />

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
