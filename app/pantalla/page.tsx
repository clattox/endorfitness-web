import type { Metadata } from 'next'
import QRCode from 'qrcode'
import Pantalla from './Pantalla'
import { getAvisosActivos, getRutinasActivas } from './sanity'

// Pantalla del gym: la abre la Raspberry en modo kiosco.
// Contenido: Sanity (rutinas y avisos del modo publicidad). Control: teclado numérico y celular (Supabase de caja.claunet).

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Rutinas · Endorfitness',
  robots: { index: false, follow: false },
}

export default async function PantallaPage() {
  const [rutinas, avisos] = await Promise.all([getRutinasActivas(), getAvisosActivos()])

  // Fecha de inicio más reciente entre las rutinas activas, para el encabezado
  const inicio = rutinas.map((r) => r.fechaInicio).filter(Boolean).sort().reverse()[0] ?? null

  // QR del encabezado: lleva a la página del gym
  const qrWeb = await QRCode.toString('https://endorfitness.cl', { type: 'svg', margin: 0, errorCorrectionLevel: 'M' }).catch(
    () => undefined,
  )

  return <Pantalla rutinas={rutinas} avisos={avisos} inicio={inicio} qrWeb={qrWeb} />
}
