/**
 * Dibujos por defecto de cada ejercicio (public/pantalla/ejercicios).
 * Si un ejercicio no trae ilustración propia en Sanity, se busca aquí por su nombre,
 * así la Cata no tiene que subir imágenes: basta con escribir el nombre como siempre.
 * Las reglas van en orden: gana la primera cuyas palabras estén TODAS en el nombre.
 */
const REGLAS: [string[], string][] = [
  [['rdl'], '01-rdl-mancuernas'],
  [['peso muerto'], '01-rdl-mancuernas'],
  [['banco romano'], '02-banco-romano'],
  [['hiperextension'], '02-banco-romano'],
  [['cruce'], '03-cruce-poleas'],
  [['abductor'], '04-maquina-abductora'],
  [['flexion'], '05-flexiones-rodillas'],
  [['abdominal', 'banda'], '06-abdominal-banda'],
  [['curl'], '07-curl-biceps-sentada'],
  [['oblicuo'], '08-oblicuo-costado'],
  [['triceps'], '09-extension-triceps-polea'],
  [['rueda'], '10-abdominal-rueda'],
  [['sissy'], '12-sissy-squat'],
  [['bulgara'], '17-bulgara-smith'],
  [['sentadilla'], '11-sentadilla-barra'],
  [['menton'], '13-remo-menton-polea'],
  // "remo" antes que "lateral": "Remo unilateral" contiene "lateral"
  [['remo'], '19-remo-unilateral'],
  [['leg extension'], '14-leg-extension'],
  [['cuadriceps'], '14-leg-extension'],
  [['vuelo'], '15-elevaciones-laterales'],
  [['lateral'], '15-elevaciones-laterales'],
  [['estocada'], '16-estocada-isometrica-mancuerna'],
  [['dominada'], '18-dominada-asistida'],
  [['press', 'banca'], '20-press-banca'],
  [['zancada'], '21-zancadas'],
]

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')

export function dibujoPorNombre(nombre: string): string | undefined {
  const n = normalizar(nombre)
  const regla = REGLAS.find(([palabras]) => palabras.every((p) => n.includes(p)))
  return regla ? `/pantalla/ejercicios/${regla[1]}.png` : undefined
}
