import { createClient } from 'next-sanity'
import QRCode from 'qrcode'
import { dibujoDesdeBiblioteca, dibujoPorNombre, type EntradaBiblioteca } from './dibujos'

// Mismo proyecto Sanity que dojocanete.cl ("Endorfitness-System")
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'shyqi0mw'
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'

export const sanityPantalla = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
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

const QUERY = `{
  "rutinas": *[_type == "rutina" && activa == true] | order(orden asc, fechaInicio desc)[0...12]{
    _id, titulo, fechaInicio,
    ejercicios[]{ _key, nombre, series[]{ reps, carga }, reps, carga, nota, "imagen": imagen.asset->url }
  },
  "biblioteca": *[_type == "ejercicio" && defined(dibujo.asset)]{ nombre, alias, "dibujo": dibujo.asset->url }
}`

export async function getRutinasActivas(): Promise<Rutina[]> {
  try {
    const { rutinas, biblioteca } = await sanityPantalla.fetch<{
      rutinas: Rutina[]
      biblioteca: EntradaBiblioteca[]
    }>(QUERY)
    // Dibujo: el propio del ejercicio → biblioteca de ejercicios → dibujos por defecto del código
    return rutinas.map((r) => ({
      ...r,
      ejercicios: r.ejercicios?.map((ej) => ({
        ...ej,
        series: ej.series?.length ? ej.series : seriesDesdeTexto(ej.reps, ej.carga),
        imagen: ej.imagen ?? dibujoDesdeBiblioteca(ej.nombre, biblioteca ?? []) ?? dibujoPorNombre(ej.nombre),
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

// ---------------------------------------------------------------------------
// Avisos (modo publicidad)

export type Marca = 'endorfitness' | 'dojo' | 'claunet'
export type Aviso = {
  _id: string
  marca: Marca
  formato: 'plantilla' | 'imagen'
  titulo: string
  etiqueta?: string
  texto?: string
  puntos?: string[]
  foto?: string // URL ya recortada según el punto de enfoque
  imagen?: string
  imagenVertical?: string // versión para la tele en vertical (opcional)
  ajuste?: 'llenar' | 'completa' // solo formato imagen; por defecto llenar
  enlace?: string
  textoEnlace?: string
  ocultarTextoQr?: boolean // true = sin texto junto al QR
  ocultarEnlaceQr?: boolean // true = sin número/dirección junto al QR
  enlaceVisible?: string // el enlace en texto legible (ej. +56 9 6686 2346)
  qr?: string // SVG del código QR
  segundos: number
}

const QUERY_AVISOS = `*[_type == "aviso" && activo != false] | order(orden asc, _createdAt asc)[0...20]{
  _id, marca, formato, titulo, etiqueta, texto, puntos, enlace, textoEnlace, ocultarTextoQr, ocultarEnlaceQr, segundos,
  ajuste, "foto": foto, "imagen": imagen.asset->url, "imagenVertical": imagenVertical.asset->url
}`

type FotoSanity = { asset?: { _ref?: string }; hotspot?: { x: number; y: number } }

/** URL de la foto con recorte centrado en el punto de enfoque que eligió la Cata */
function urlFoto(f?: FotoSanity) {
  const ref = f?.asset?._ref // image-<id>-<ancho>x<alto>-<ext>
  const m = ref && /^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/.exec(ref)
  if (!m) return undefined
  const base = `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${m[1]}-${m[2]}.${m[3]}`
  const foco = f?.hotspot ? `&fp-x=${f.hotspot.x.toFixed(3)}&fp-y=${f.hotspot.y.toFixed(3)}&crop=focalpoint` : ''
  return `${base}?w=1100&h=1240&fit=crop${foco}&auto=format`
}

/** https://wa.me/56966862346 -> "+56 9 6686 2346"; otros -> dominio y ruta sin https:// */
export function enlaceLegible(url: string) {
  const wa = /wa\.me\/(\d+)/.exec(url)
  if (wa) {
    const n = wa[1]
    return n.length === 11 && n.startsWith('569') ? `+56 9 ${n.slice(3, 7)} ${n.slice(7)}` : `+${n}`
  }
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export async function getAvisosActivos(): Promise<Aviso[]> {
  try {
    const crudos = await sanityPantalla.fetch<(Omit<Aviso, 'foto'> & { foto?: FotoSanity })[]>(QUERY_AVISOS)
    return await Promise.all(
      crudos.map(async (a) => ({
        ...a,
        foto: urlFoto(a.foto),
        segundos: Math.min(120, Math.max(5, a.segundos || 15)),
        enlaceVisible: a.enlace ? enlaceLegible(a.enlace) : undefined,
        qr: a.enlace
          ? await QRCode.toString(a.enlace, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })
          : undefined,
      })),
    )
  } catch (e) {
    console.error('[pantalla] Error leyendo avisos', e)
    return []
  }
}
