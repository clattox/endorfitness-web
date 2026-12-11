/**
 * Estado de la pantalla, compartido por la tele (/pantalla) y el control (/pantalla/control).
 *
 * La rutina que toca se CALCULA a partir de cuándo empezó y cuánto dura cada una,
 * así la tele y el celular muestran lo mismo sin tener que escribir en la base
 * cada vez que pasa el tiempo, y si la tele se reinicia retoma donde iba.
 */

export const SEGUNDOS_DEFECTO = 300 // 5 minutos por rutina, hasta que la Cata elija otro

export type Modo = 'rutinas' | 'publicidad'

export type EstadoPantalla = {
  modo: Modo // 'publicidad' = la tele rota los avisos (lo activa la Cata desde el celular)
  modoDesde: number // ms (epoch) en que se activó el modo actual
  actual: number // índice de la rutina cuando empezó a correr el tiempo
  rotacion: boolean // true = el tiempo corre y las rutinas avanzan solas
  temporizador: boolean // false = apagado: la rutina queda fija y la tele no muestra el tiempo
  segundos: number // duración de cada rutina
  inicioAt: number // ms (epoch) en que empezó `actual`
  restante: number | null // en pausa: segundos que quedaban al pausar
}

export type FilaEstado = {
  modo?: string | null // columnas nuevas: si el SQL de publicidad aún no se corre, no vienen
  modo_desde?: string | null
  actual: number
  rotacion: boolean
  temporizador?: boolean | null // columna nueva: si el SQL aún no se corre, no viene
  segundos: number
  inicio_at: string
  restante: number | null
}

export function desdeFila(f: FilaEstado): EstadoPantalla {
  return {
    modo: f.modo === 'publicidad' ? 'publicidad' : 'rutinas',
    modoDesde: f.modo_desde ? new Date(f.modo_desde).getTime() : 0,
    actual: f.actual,
    // Con el temporizador apagado la rutina nunca avanza sola
    rotacion: f.rotacion && f.temporizador !== false,
    temporizador: f.temporizador !== false,
    segundos: Math.max(10, f.segundos),
    inicioAt: new Date(f.inicio_at).getTime(),
    restante: f.restante,
  }
}

/** Qué rutina toca ahora y cuántos segundos le quedan */
export function posicion(e: EstadoPantalla, total: number, ahora: number | null) {
  if (total <= 0) return { indice: 0, restante: e.segundos }
  if (!e.rotacion || ahora === null) {
    return { indice: modulo(e.actual, total), restante: e.restante ?? e.segundos }
  }
  const transcurrido = Math.max(0, (ahora - e.inicioAt) / 1000)
  return {
    indice: modulo(e.actual + Math.floor(transcurrido / e.segundos), total),
    restante: e.segundos - (transcurrido % e.segundos),
  }
}

/** Ir a una rutina (siguiente, anterior o una en particular): su tiempo parte de cero */
export function irA(e: EstadoPantalla, total: number, destino: number, ahora: number): EstadoPantalla {
  return {
    ...e,
    actual: modulo(destino, total),
    inicioAt: ahora,
    restante: e.rotacion ? null : e.segundos,
  }
}

/** Pausar (congela la cuenta) o reanudar (sigue desde donde quedó) */
export function pausarReanudar(e: EstadoPantalla, total: number, ahora: number): EstadoPantalla {
  if (e.rotacion) {
    const p = posicion(e, total, ahora)
    return { ...e, actual: p.indice, rotacion: false, restante: Math.ceil(p.restante) }
  }
  const quedaba = e.restante ?? e.segundos
  return { ...e, rotacion: true, inicioAt: ahora - (e.segundos - quedaba) * 1000, restante: null }
}

/** 272 -> "04:32" */
export function formatoTiempo(segundos: number) {
  const s = Math.max(0, Math.ceil(segundos))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

function modulo(n: number, m: number) {
  return ((n % m) + m) % m
}

/** Qué aviso toca: cada uno dura sus propios segundos y al terminar vuelve al primero */
export function avisoActual(duraciones: number[], desde: number, ahora: number | null) {
  const total = duraciones.reduce((a, b) => a + b, 0)
  if (duraciones.length === 0 || total <= 0) return { indice: 0, progreso: 0 }
  let t = ahora === null ? 0 : (((ahora - desde) / 1000) % total + total) % total
  for (let i = 0; i < duraciones.length; i++) {
    if (t < duraciones[i]) return { indice: i, progreso: t / duraciones[i] }
    t -= duraciones[i]
  }
  return { indice: 0, progreso: 0 }
}
