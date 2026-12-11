import { createClient } from 'next-sanity'
import { dibujoPorNombre } from './dibujos'

// Mismo proyecto Sanity que dojocanete.cl ("Endorfitness-System")
export const sanityPantalla = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'shyqi0mw',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
})

export type Serie = { reps?: string; carga?: string }
export type Ejercicio = {
  _key: string
  nombre: string
  series?: Serie[]
  reps?: string // formato antiguo, solo como respaldo
  carga?: string // formato antiguo, solo como respaldo
  nota?: string
  imagen?: string // URL de la ilustración en el CDN de Sanity
}
export type Rutina = { _id: string; titulo: string; fechaInicio?: string; ejercicios?: Ejercicio[] }

const QUERY = `*[_type == "rutina" && activa == true] | order(orden asc, fechaInicio desc)[0...12]{
  _id, titulo, fechaInicio,
  ejercicios[]{ _key, nombre, series[]{ reps, carga }, reps, carga, nota, "imagen": imagen.asset->url }
}`

export async function getRutinasActivas(): Promise<Rutina[]> {
  try {
    const rutinas = await sanityPantalla.fetch<Rutina[]>(QUERY)
    // Sin ilustración propia en Sanity → dibujo por defecto según el nombre del ejercicio
    return rutinas.map((r) => ({
      ...r,
      ejercicios: r.ejercicios?.map((ej) => ({
        ...ej,
        series: ej.series?.length ? ej.series : seriesDesdeTexto(ej.reps, ej.carga),
        imagen: ej.imagen ?? dibujoPorNombre(ej.nombre),
      })),
    }))
  } catch (e) {
    console.error('[pantalla] Error leyendo Sanity', e)
    return []
  }
}

/**
 * Respaldo para ejercicios en formato antiguo: "12 - 12 - 12" y "10 kg - 20 kg - 30 kg"
 * se convierten en series. Si hay un solo peso para varias series, se repite.
 */
function seriesDesdeTexto(reps?: string, carga?: string): Serie[] {
  const partir = (t?: string) => (t ? t.split(/\s+[-–]\s+/).map((x) => x.trim()).filter(Boolean) : [])
  const r = partir(reps)
  const c = partir(carga)
  const n = Math.max(r.length, c.length)
  return Array.from({ length: n }, (_, i) => ({ reps: r[i], carga: c.length === 1 ? c[0] : c[i] }))
}
