// Dimensiones del robot (en metros)
const longitud1 = 0.12
const longitud2 = 0.12
const pinza = 0.02

// Cinemática directa: calcula (x, y) a partir de los ángulos
export function cinematicaDirecta(angulo1, angulo2) {
  const x = longitud1 * Math.cos(angulo1) + longitud2 * Math.cos(angulo1 + angulo2)
  const y = longitud1 * Math.sin(angulo1) + longitud2 * Math.sin(angulo1 + angulo2)
  return { x, y }
}

// Cinemática inversa: calcula los ángulos que llevan a (x, y)
export function cinematicaInversa(x, y) {
  const r2 = x * x + y * y
  const c2 = (r2 - longitud1 ** 2 - longitud2 ** 2) / (2 * longitud1 * longitud2)

  if (c2 < -1 || c2 > 1) return [] // fuera del espacio de trabajo

  const s2 = Math.sqrt(1 - c2 ** 2)
  const angulo2a = Math.atan2(s2, c2)
  const angulo2b = Math.atan2(-s2, c2)

  const k1a = longitud1 + longitud2 * Math.cos(angulo2a)
  const k2a = longitud2 * Math.sin(angulo2a)
  const angulo1a = Math.atan2(y, x) - Math.atan2(k2a, k1a)

  const k1b = longitud1 + longitud2 * Math.cos(angulo2b)
  const k2b = longitud2 * Math.sin(angulo2b)
  const angulo1b = Math.atan2(y, x) - Math.atan2(k2b, k1b)

  return [
    { angulo1: angulo1a, angulo2: angulo2a },
    { angulo1: angulo1b, angulo2: angulo2b },
  ]
}

// Verifica si un punto (x, y) está dentro del espacio de trabajo
export function esAlcanzable(x, y) {
  const distancia = Math.hypot(x, y)
  return distancia <= longitud1 + longitud2 && distancia >= Math.abs(longitud1 - longitud2)
}

export { longitud1, longitud2, pinza }
