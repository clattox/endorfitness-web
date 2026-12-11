import type { Metadata } from 'next'
import Control from './Control'
import { getAvisosActivos, getRutinasActivas } from '../sanity'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Control pantalla · Endorfitness',
  robots: { index: false, follow: false },
}

export default async function ControlPage() {
  const [rutinas, avisos] = await Promise.all([getRutinasActivas(), getAvisosActivos()])
  return <Control titulos={rutinas.map((r) => r.titulo)} totalAvisos={avisos.length} />
}
