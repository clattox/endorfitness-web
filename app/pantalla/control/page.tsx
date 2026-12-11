import type { Metadata } from 'next'
import Control from './Control'
import { getRutinasActivas } from '../sanity'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Control pantalla · Endorfitness',
  robots: { index: false, follow: false },
}

export default async function ControlPage() {
  const rutinas = await getRutinasActivas()
  return <Control titulos={rutinas.map((r) => r.titulo)} />
}
