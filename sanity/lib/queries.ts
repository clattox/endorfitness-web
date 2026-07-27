import { client } from './client'
import { urlFor } from './image'
import type { SanityImageSource } from '@sanity/image-url'

export interface Torneo {
  _id: string
  titulo: string
  fecha: string
  hora?: string
  lugar?: string
  descripcion?: string
  imagen?: SanityImageSource
  disciplina: string[]
}

export interface TorneoConImagen extends Omit<Torneo, 'imagen'> {
  imagenUrl?: string
  imagenUrlCompleta?: string
  fechaIso: string
}

function formatFecha(fecha: string): string {
  const date = new Date(fecha + 'T12:00:00')
  return date.toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export interface Publicacion {
  _id: string
  titulo: string
  embedHtml: string
  disciplina: string[]
  fecha?: string
  resumen?: string
  imagenUrl?: string
}

export async function getPublicacionesPorDisciplina(disciplina: string): Promise<Publicacion[]> {
  return client.fetch(
    `*[_type == "publicacion" && $disciplina in disciplina] | order(fecha desc)`,
    { disciplina }
  )
}

export async function getTorneosPorDisciplina(disciplina: string): Promise<TorneoConImagen[]> {
  const torneos: Torneo[] = await client.fetch(
    `*[_type == "torneo" && $disciplina in disciplina && fecha >= now()] | order(fecha asc)`,
    { disciplina }
  )

  return torneos.map((t) => ({
    ...t,
    fecha: formatFecha(t.fecha),
    fechaIso: t.fecha,
    imagenUrl: t.imagen ? urlFor(t.imagen).width(600).height(400).url() : undefined,
    imagenUrlCompleta: t.imagen ? urlFor(t.imagen).width(1600).fit('max').url() : undefined,
  }))
}
