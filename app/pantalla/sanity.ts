import { createClient } from 'next-sanity'
import { dibujoPorNombre } from './dibujos'

// Mismo proyecto Sanity que dojocanete.cl ("Endorfitness-System")
export const sanityPantalla = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'shyqi0mw',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
})

export type Ejercicio = {
  _key: string
  nombre: string
  reps?: string
  carga?: string
  nota?: string
  imagen?: string // URL de la ilustración en el CDN de Sanity
}
export type Rutina = { _id: string; titulo: string; fechaInicio?: string; ejercicios?: Ejercicio[] }

const QUERY = `*[_type == "rutina" && activa == true] | order(orden asc, fechaInicio desc)[0...12]{
  _id, titulo, fechaInicio,
  ejercicios[]{ _key, nombre, reps, carga, nota, "imagen": imagen.asset->url }
}`

export async function getRutinasActivas(): Promise<Rutina[]> {
  try {
    const rutinas = await sanityPantalla.fetch<Rutina[]>(QUERY)
    // Sin ilustración propia en Sanity → dibujo por defecto según el nombre del ejercicio
    return rutinas.map((r) => ({
      ...r,
      ejercicios: r.ejercicios?.map((ej) => ({ ...ej, imagen: ej.imagen ?? dibujoPorNombre(ej.nombre) })),
    }))
  } catch (e) {
    console.error('[pantalla] Error leyendo Sanity', e)
    return []
  }
}
