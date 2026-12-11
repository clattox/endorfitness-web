'use client'

import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { desdeFila, formatoTiempo, posicion, type EstadoPantalla, type FilaEstado } from '../estado'
import styles from './control.module.css'

const SUPA_URL = process.env.NEXT_PUBLIC_PANTALLA_SUPABASE_URL
const SUPA_KEY = process.env.NEXT_PUBLIC_PANTALLA_SUPABASE_ANON_KEY
const CLAVE_PIN = 'endor-pantalla-pin'
const MINUTOS = [1, 2, 3, 5, 10, 15]
const LARGO_PIN = 6

const MENSAJES: Record<string, string> = {
  pin: 'PIN incorrecto.',
  bloqueado: 'Demasiados intentos. Espera 15 minutos o usa el teclado de la tele.',
  valor: 'Ese valor no es válido.',
  accion: 'Acción no reconocida: falta correr el SQL nuevo en Supabase.',
  sin_pin: 'El control no está configurado.',
}

function leerPin() {
  try {
    return localStorage.getItem(CLAVE_PIN) ?? ''
  } catch {
    return ''
  }
}
function guardarPin(pin: string | null) {
  try {
    if (pin) localStorage.setItem(CLAVE_PIN, pin)
    else localStorage.removeItem(CLAVE_PIN)
  } catch {
    /* sin almacenamiento: habrá que escribir el PIN cada vez */
  }
}

export default function Control({ titulos, totalAvisos }: { titulos: string[]; totalAvisos: number }) {
  const supa = useMemo(
    () => (SUPA_URL && SUPA_KEY ? createClient(SUPA_URL, SUPA_KEY, { auth: { persistSession: false } }) : null),
    [],
  )
  const total = titulos.length
  const [pin, setPin] = useState('')
  const [pinGuardado, setPinGuardado] = useState(false)
  const [estado, setEstado] = useState<EstadoPantalla | null>(null)
  const [ahora, setAhora] = useState<number | null>(null)
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [minutosOtro, setMinutosOtro] = useState('')

  useEffect(() => {
    // PIN guardado en este celular y primer valor del reloj (en un callback, no directo en el efecto)
    const inicio = setTimeout(() => {
      const p = leerPin()
      if (p) {
        setPin(p)
        setPinGuardado(true)
      }
      setAhora(Date.now())
    }, 0)
    const t = setInterval(() => setAhora(Date.now()), 1000)
    return () => {
      clearTimeout(inicio)
      clearInterval(t)
    }
  }, [])

  // Lo que muestra la tele ahora (se actualiza solo)
  useEffect(() => {
    if (!supa) return
    const columnas = '*' // incluye las columnas del modo publicidad si ya existen
    const leer = async () => {
      const { data } = await supa.from('endor_pantalla_estado').select(columnas).eq('id', 1).single()
      if (data) setEstado(desdeFila(data as FilaEstado))
    }
    const canal = supa
      .channel('endor-pantalla-control')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'endor_pantalla_estado' }, (p) =>
        setEstado(desdeFila(p.new as FilaEstado)),
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') leer()
      })
    return () => {
      supa.removeChannel(canal)
    }
  }, [supa])

  async function accion(nombre: string, valor?: number) {
    if (!supa || enviando) return
    setEnviando(true)
    setMensaje('')
    const { data, error } = await supa.rpc('endor_pantalla_accion', {
      p_pin: pin,
      p_accion: nombre,
      p_valor: valor ?? null,
      p_total: total,
    })
    setEnviando(false)

    if (error) {
      setMensaje('No se pudo conectar. Revisa el internet e intenta de nuevo.')
      return
    }
    // 'accion' en "verificar" = el PIN pasó pero el SQL nuevo aún no se corre: también sirve
    if (data === 'ok' || (nombre === 'verificar' && data === 'accion')) {
      guardarPin(pin)
      setPinGuardado(true)
      return
    }
    if (data === 'pin') {
      guardarPin(null)
      setPinGuardado(false)
    }
    setMensaje(MENSAJES[data as string] ?? 'Algo salió mal.')
  }

  if (!supa) {
    return (
      <main className={styles.control}>
        <p className={styles.aviso}>Falta configurar la conexión del control remoto.</p>
      </main>
    )
  }

  const pos = estado && total > 0 ? posicion(estado, total, ahora) : null
  const bloqueado = enviando || !pin || total === 0
  const temporizador = estado?.temporizador !== false

  // Sin PIN guardado: solo se pide el PIN
  if (!pinGuardado) {
    return (
      <main className={styles.control}>
        <h1 className={styles.titulo}>
          Pantalla <span>Endorfitness</span>
        </h1>
        <form
          className={styles.pinCaja}
          onSubmit={(e) => {
            e.preventDefault()
            if (pin.length === LARGO_PIN) accion('verificar')
          }}
        >
          <label htmlFor="pin">PIN</label>
          <input
            id="pin"
            className={styles.pin}
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={LARGO_PIN}
            autoComplete="off"
            autoFocus
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, LARGO_PIN))}
            placeholder="••••••"
          />
          <button type="submit" className={styles.entrar} disabled={enviando || pin.length !== LARGO_PIN}>
            {enviando ? 'Revisando…' : 'Entrar'}
          </button>
        </form>
        {mensaje && <p className={styles.aviso}>{mensaje}</p>}
      </main>
    )
  }

  return (
    <main className={styles.control}>
      <h1 className={styles.titulo}>
        Pantalla <span>Endorfitness</span>
      </h1>

      {/* Rutinas o publicidad */}
      <div className={styles.modos}>
        <button
          type="button"
          disabled={bloqueado}
          className={estado?.modo !== 'publicidad' ? styles.modoActivo : styles.modo}
          onClick={() => accion('modo', 0)}
        >
          Rutinas
        </button>
        <button
          type="button"
          disabled={bloqueado || totalAvisos === 0}
          className={estado?.modo === 'publicidad' ? styles.modoActivo : styles.modo}
          onClick={() => accion('modo', 1)}
        >
          Publicidad
        </button>
      </div>

      {estado?.modo === 'publicidad' && (
        <section className={styles.ahora}>
          <div className={styles.ahoraEtiqueta}>En pantalla</div>
          <div className={styles.ahoraTitulo}>Publicidad</div>
          <div className={styles.ahoraTiempo}>
            {totalAvisos} {totalAvisos === 1 ? 'aviso' : 'avisos'} rotando · se editan en el Studio
          </div>
        </section>
      )}

      {/* Qué se ve en la tele */}
      {pos && estado && estado.modo !== 'publicidad' && (
        <section className={styles.ahora}>
          <div className={styles.ahoraEtiqueta}>En pantalla</div>
          <div className={styles.ahoraTitulo}>{titulos[pos.indice]}</div>
          <div className={styles.ahoraTiempo}>
            {!temporizador
              ? 'Temporizador apagado'
              : `${estado.rotacion ? 'Siguiente en' : 'En pausa ·'} ${formatoTiempo(pos.restante)}`}
          </div>
        </section>
      )}

      <div className={styles.fila2}>
        <button type="button" disabled={bloqueado} className={styles.boton} onClick={() => accion('anterior')}>
          ◀ Anterior
        </button>
        <button type="button" disabled={bloqueado} className={styles.boton} onClick={() => accion('siguiente')}>
          Siguiente ▶
        </button>
      </div>

      {temporizador && (
        <button
          type="button"
          disabled={bloqueado}
          className={estado?.rotacion === false ? styles.botonActivo : styles.boton}
          onClick={() => accion(estado?.rotacion === false ? 'reanudar' : 'pausar')}
        >
          {estado?.rotacion === false ? '▶ Reanudar tiempo' : '❚❚ Pausar tiempo'}
        </button>
      )}

      {/* Temporizador: encender/apagar y tiempo por rutina (plegable) */}
      <details className={styles.acordeon}>
        <summary className={styles.acordeonTitulo}>
          <span>Temporizador</span>
          <span className={styles.acordeonResumen}>
            {temporizador ? `Encendido · ${formatoTiempo(estado?.segundos ?? 0)}` : 'Apagado'}
          </span>
        </summary>
        <div className={styles.acordeonCuerpo}>
          <button
            type="button"
            disabled={bloqueado}
            className={temporizador ? styles.boton : styles.botonActivo}
            onClick={() => accion('temporizador', temporizador ? 0 : 1)}
          >
            {temporizador ? 'Apagar temporizador' : 'Encender temporizador'}
          </button>
          <p className={styles.ayuda}>
            {temporizador
              ? 'Apagado: la rutina queda fija y la tele no muestra el tiempo.'
              : 'Al encenderlo, la rutina actual parte con su tiempo completo.'}
          </p>

          {temporizador && (
            <>
              <h2 className={styles.subtitulo}>Tiempo por rutina</h2>
              <div className={styles.chips}>
                {MINUTOS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    disabled={bloqueado}
                    className={estado?.segundos === m * 60 ? styles.chipActivo : styles.chip}
                    onClick={() => accion('tiempo', m * 60)}
                  >
                    {m} min
                  </button>
                ))}
              </div>
              <form
                className={styles.otro}
                onSubmit={(e) => {
                  e.preventDefault()
                  const m = Number(minutosOtro.replace(',', '.'))
                  if (m > 0) accion('tiempo', Math.round(m * 60))
                }}
              >
                <input
                  className={styles.otroInput}
                  inputMode="decimal"
                  placeholder="Otro (minutos)"
                  value={minutosOtro}
                  onChange={(e) => setMinutosOtro(e.target.value)}
                />
                <button type="submit" disabled={bloqueado || !minutosOtro} className={styles.chip}>
                  Usar
                </button>
              </form>
            </>
          )}
        </div>
      </details>

      {/* Saltar a una rutina (plegable) */}
      <details className={styles.acordeon}>
        <summary className={styles.acordeonTitulo}>
          <span>Ir a una rutina</span>
          <span className={styles.acordeonResumen}>{total}</span>
        </summary>
        <div className={`${styles.acordeonCuerpo} ${styles.lista}`}>
          {titulos.map((t, i) => (
            <button
              key={`${t}-${i}`}
              type="button"
              disabled={bloqueado}
              className={pos?.indice === i ? styles.botonActivo : styles.boton}
              onClick={() => accion('ir', i)}
            >
              {t}
            </button>
          ))}
        </div>
      </details>

      {mensaje && <p className={styles.aviso}>{mensaje}</p>}

      <button
        type="button"
        className={styles.olvidar}
        onClick={() => {
          guardarPin(null)
          setPin('')
          setPinGuardado(false)
        }}
      >
        Olvidar PIN en este celular
      </button>
    </main>
  )
}
