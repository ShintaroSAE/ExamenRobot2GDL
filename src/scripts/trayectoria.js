// Calcula los coeficientes del polinomio de quinto orden
export function coeficientesQuintico(t0, tf, q0, qf, v0 = 0, vf = 0, a0 = 0, af = 0) {
  const T = tf - t0

  const a0c = q0
  const a1 = v0
  const a2 = a0 / 2
  const a3 = (20 * (qf - q0) - (8 * vf + 12 * v0) * T - (3 * a0 - af) * T ** 2) / (2 * T ** 3)
  const a4 = (30 * (q0 - qf) + (14 * vf + 16 * v0) * T + (3 * a0 - 2 * af) * T ** 2) / (2 * T ** 4)
  const a5 = (12 * (qf - q0) - (6 * vf + 6 * v0) * T - (a0 - af) * T ** 2) / (2 * T ** 5)

  return [a0c, a1, a2, a3, a4, a5]
}

// Evalúa el polinomio en un instante de tiempo relativo
export function evaluarQuintico(coefs, t, t0) {
  const Trel = t - t0
  return (
    coefs[0] +
    coefs[1] * Trel +
    coefs[2] * Trel ** 2 +
    coefs[3] * Trel ** 3 +
    coefs[4] * Trel ** 4 +
    coefs[5] * Trel ** 5
  )
}

// Genera una trayectoria suave de 0 a 20 s con 201 puntos
export function generarTrayectoria(q0, qf, t0 = 0, tf = 20, n = 201) {
  const coefs = coeficientesQuintico(t0, tf, q0, qf)
  const muestras = []

  for (let i = 0; i < n; i++) {
    const t = t0 + ((tf - t0) * i) / (n - 1)
    const q = evaluarQuintico(coefs, t, t0)
    muestras.push({ t, y: q })
  }

  return { coefs, muestras }
}
