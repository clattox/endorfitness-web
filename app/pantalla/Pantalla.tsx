'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { CalendarDays, Clock, Timer } from './iconos'
import { Barlow_Condensed } from 'next/font/google'
import type { Aviso, Rutina } from './sanity'
import Publicidad from './Publicidad'
import {
  SEGUNDOS_DEFECTO,
  avisoActual,
  desdeFila,
  formatoTiempo,
  irA,
  pausarReanudar,
  posicion,
  type EstadoPantalla,
  type FilaEstado,
} from './estado'
import styles from './pantalla.module.css'

// Fuente incluida en el sitio: se ve igual en la Raspberry que en el Mac
const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'block',
})

/** Cuántas rutinas se muestran abajo como "siguientes" */
/** Duración de la animación de cambio (debe calzar con el CSS) */
const MS_TRANSICION = 900

// Proyecto Supabase de caja.claunet (solo clave pública). Si faltan, la pantalla
// funciona igual con el teclado, solo sin control desde el celular.
const SUPA_URL = process.env.NEXT_PUBLIC_PANTALLA_SUPABASE_URL
const SUPA_KEY = process.env.NEXT_PUBLIC_PANTALLA_SUPABASE_ANON_KEY

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC']

// "2026-10-01" -> "1 OCT 2026" (sin pasar por Date, evita desfase de zona horaria)
function formatoInicio(iso: string | null) {
  if (!iso) return null
  const [a, m, d] = iso.split('-').map(Number)
  return `${d} ${MESES[m - 1]} ${a}`
}

/**
 * Arriba: la rutina que toca ahora, con cuenta regresiva.
 * Abajo: las 3 siguientes. Al terminar el tiempo, la de arriba se va,
 * la siguiente sube y entra una nueva por la derecha. Al final vuelve a la primera.
 *
 * Teclado numérico:
 *   1-9   → ir a esa rutina (el tiempo parte de cero)
 *   + −   → rutina siguiente / anterior
 *   Enter → pausar / reanudar el tiempo (si el temporizador está encendido)
 *   /     → cambiar entre rutinas y publicidad (solo esta tele)
 */
export default function Pantalla({
  rutinas,
  avisos,
  inicio,
  qrWeb,
}: {
  rutinas: Rutina[]
  avisos: Aviso[]
  inicio: string | null
  qrWeb?: string // SVG del QR a endorfitness.cl
}) {
  const router = useRouter()
  const total = rutinas.length
  const [estado, setEstado] = useState<EstadoPantalla>({
    modo: 'rutinas',
    modoDesde: 0,
    actual: 0,
    rotacion: true,
    temporizador: true,
    segundos: SEGUNDOS_DEFECTO,
    inicioAt: 0,
    restante: null,
  })
  // null hasta que carga en el navegador (evita diferencias con el render del servidor)
  const [ahora, setAhora] = useState<number | null>(null)

  // Reloj cada segundo, datos nuevos de Sanity cada 60 s, recarga completa cada 6 h
  useEffect(() => {
    // Primer valor apenas monta (en un callback, no directo en el efecto)
    const inicio = setTimeout(() => {
      const t0 = Date.now()
      setAhora(t0)
      setEstado((e) => (e.inicioAt === 0 ? { ...e, inicioAt: t0, modoDesde: t0 } : e))
    }, 0)
    const reloj = setInterval(() => setAhora(Date.now()), 1000)
    const datos = setInterval(() => router.refresh(), 60_000)
    const recarga = setTimeout(() => window.location.reload(), 6 * 60 * 60 * 1000)
    return () => {
      clearTimeout(inicio)
      clearInterval(reloj)
      clearInterval(datos)
      clearTimeout(recarga)
    }
  }, [router])

  // Teclado numérico (funciona con Bloq Num encendido o apagado). Solo cambia esta tele.
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const t = Date.now()
      if (ev.code === 'NumpadDivide' || ev.key === '/') {
        setEstado((e) => ({ ...e, modo: e.modo === 'publicidad' ? 'rutinas' : 'publicidad', modoDesde: t }))
        ev.preventDefault()
        return
      }
      if (total === 0) return
      const numpad = /^Numpad(\d)$/.exec(ev.code)
      const digito = numpad ? numpad[1] : /^\d$/.test(ev.key) ? ev.key : null

      if (digito !== null) {
        const n = Math.max(0, Number(digito) - 1) // tecla 1 = primera rutina; 0 también
        if (n < total) setEstado((e) => irA(e, total, n, t))
      } else if (ev.code === 'NumpadAdd' || ev.key === '+' || ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        setEstado((e) => irA(e, total, posicion(e, total, t).indice + 1, t))
      } else if (ev.code === 'NumpadSubtract' || ev.key === '-' || ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        setEstado((e) => irA(e, total, posicion(e, total, t).indice - 1, t))
      } else if (ev.key === 'Enter' || ev.code === 'NumpadEnter') {
        setEstado((e) => (e.temporizador ? pausarReanudar(e, total, t) : e))
      } else {
        return
      }
      ev.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [total])

  // Control desde el celular: escucha la tabla endor_pantalla_estado en tiempo real
  useEffect(() => {
    if (!SUPA_URL || !SUPA_KEY) return
    const supa = createClient(SUPA_URL, SUPA_KEY, { auth: { persistSession: false } })
    // '*' y no una lista: así funciona antes y después de agregar las columnas del modo publicidad
    const columnas = '*'

    const leerEstado = async () => {
      const { data } = await supa.from('endor_pantalla_estado').select(columnas).eq('id', 1).single()
      if (data) setEstado(desdeFila(data as FilaEstado))
    }

    const canal = supa
      .channel('endor-pantalla')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'endor_pantalla_estado' }, (payload) =>
        setEstado(desdeFila(payload.new as FilaEstado)),
      )
      // Al conectar (y al reconectar tras un corte de internet) se lee el estado actual
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') leerEstado()
      })

    return () => {
      supa.removeChannel(canal)
    }
  }, [])

  const { indice, restante } = posicion(estado, total, ahora)

  // Rutina que va saliendo hacia arriba durante el cambio
  const [saliente, setSaliente] = useState<number | null>(null)
  const anterior = useRef(indice)
  useEffect(() => {
    if (anterior.current === indice) return
    setSaliente(anterior.current)
    anterior.current = indice
    const t = setTimeout(() => setSaliente(null), MS_TRANSICION)
    return () => clearTimeout(t)
  }, [indice])

  const fecha = formatoInicio(inicio)
  const hora =
    ahora === null
      ? ''
      : new Date(ahora).toLocaleTimeString('es-CL', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'America/Santiago',
        })
  const siguiente = total > 1 ? rutinas[(indice + 1) % total] : null
  const progreso = estado.rotacion
    ? 1 - restante / estado.segundos
    : 1 - (estado.restante ?? estado.segundos) / estado.segundos

  const enPublicidad = estado.modo === 'publicidad' && avisos.length > 0
  const pub = avisoActual(
    avisos.map((a) => a.segundos),
    estado.modoDesde,
    ahora,
  )

  return (
    <main className={`${styles.pantalla} ${barlow.className}`}>
      {enPublicidad && <Publicidad avisos={avisos} indice={pub.indice} progreso={pub.progreso} hora={hora} />}
      <header className={styles.header}>
        <div className={styles.marcaBloque}>
          <div className={styles.marca}>
            ENDOR<span>FITNESS</span>
          </div>
          <span className={styles.barras}>{'//'}</span>
          <span className={styles.subtitulo}>Rutinas de entrenamiento</span>
        </div>

        <div className={styles.headerDerecha}>
          {qrWeb && (
            <>
              <div className={styles.qrWeb}>
                <div className={styles.qrWebCodigo} dangerouslySetInnerHTML={{ __html: qrWeb }} />
                <div>
                  <div className={styles.datoEtiqueta}>Visítanos</div>
                  <div className={styles.datoValor}>endorfitness.cl</div>
                </div>
              </div>
              <span className={styles.separador} />
            </>
          )}
          {fecha && (
            <div className={styles.dato}>
              <CalendarDays className={styles.icono} strokeWidth={2.2} />
              <div>
                <div className={styles.datoEtiqueta}>Inicio rutina</div>
                <div className={styles.datoValor}>{fecha}</div>
              </div>
            </div>
          )}
          <span className={styles.separador} />
          <div className={styles.dato}>
            <Clock className={styles.icono} strokeWidth={2.2} />
            <span className={styles.reloj}>{hora}</span>
          </div>
        </div>
      </header>

      {total === 0 ? (
        <p className={styles.vacio}>No hay rutinas activas en este momento.</p>
      ) : (
        <>
          {/* Una rutina por pantalla; al cambiar, la actual sale por arriba y la nueva sube */}
          <div className={styles.zonaAhora}>
            {saliente !== null && rutinas[saliente] && (
              <RutinaAhora key={`s${saliente}`} rutina={rutinas[saliente]} clase={styles.sale} />
            )}
            <RutinaAhora
              key={`a${indice}`}
              rutina={rutinas[indice]}
              clase={saliente !== null ? styles.entra : ''}
              tiempo={
                siguiente ? (
                  <>
                    <span className={styles.sigue}>
                      Sigue: <b>{siguiente.titulo}</b>
                    </span>
                    {/* Con el temporizador apagado no se muestra el tiempo */}
                    {estado.temporizador && (
                      <div className={styles.cuenta}>
                        <Timer className={styles.iconoCuenta} strokeWidth={2.4} />
                        <span className={styles.cuentaEtiqueta}>{estado.rotacion ? 'Siguiente en' : 'En pausa'}</span>
                        <span className={styles.cuentaValor}>{formatoTiempo(restante)}</span>
                      </div>
                    )}
                  </>
                ) : null
              }
              progreso={total > 1 && estado.temporizador ? progreso : null}
            />
          </div>
        </>
      )}
    </main>
  )
}

function Dibujo({ src, hay }: { src?: string; hay: boolean }) {
  if (!hay) return null
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={styles.ilustracion}
      // Las de Sanity se piden achicadas; las por defecto ya vienen livianas
      src={src.startsWith('https://cdn.sanity.io') ? `${src}?w=360&auto=format` : src}
      alt=""
    />
  ) : (
    <span className={styles.ilustracion} />
  )
}

function RutinaAhora({
  rutina,
  clase,
  tiempo,
  progreso,
}: {
  rutina: Rutina
  clase: string
  tiempo?: ReactNode
  progreso?: number | null
}) {
  const ejercicios = rutina.ejercicios ?? []
  // 2 columnas (1-4 a la izquierda, 5-8 a la derecha). Con pocas filas la letra crece;
  // con más de 8 ejercicios se achica para que todo quepa.
  const filas = Math.max(3, Math.ceil(ejercicios.length / 2))
  const escala = Math.min(1.6, 5 / filas)

  return (
    <article className={`${styles.ahora} ${clase}`} style={{ '--escala': escala } as CSSProperties}>
      <div className={styles.barraAhora}>
        <h2 className={styles.pestana}>
          <span>{rutina.titulo}</span>
        </h2>
        {tiempo}
        {progreso != null && (
          <span className={styles.progreso} style={{ transform: `scaleX(${Math.min(1, Math.max(0, progreso))})` }} />
        )}
      </div>
      <ol className={styles.gridAhora} style={{ gridTemplateRows: `repeat(${filas}, 1fr)` }}>
        {ejercicios.map((ej, i) => (
          <li key={ej._key} className={styles.celda}>
            <div className={ej.imagen ? styles.marcoDibujo : styles.marcoSolo}>
              <span className={styles.numero}>{i + 1}</span>
              <Dibujo src={ej.imagen} hay={!!ej.imagen} />
            </div>
            <div className={styles.cuerpo}>
              <div className={styles.nombre}>{ej.nombre}</div>
              {!!ej.series?.length && (
                // Cada serie es una columna: repeticiones arriba, peso justo debajo
                <div className={styles.series}>
                  {ej.series.map((se, k) => (
                    <div key={k} className={styles.serie}>
                      <span className={styles.reps}>{se.reps || '—'}</span>
                      {ej.series!.some((x) => x.carga) && (
                        <span className={styles.carga}>{se.carga || '\u00a0'}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {ej.nota && <div className={styles.nota}>{ej.nota}</div>}
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}
