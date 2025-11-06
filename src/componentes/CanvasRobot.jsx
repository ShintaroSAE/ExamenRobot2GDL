import React, { useMemo } from "react"
import { cinematicaDirecta, longitud1, longitud2, pinza } from "../scripts/cinematica"

export default function PlanoRobot({ angulo1, angulo2, trayectoria = [] }) {
  const escala = 900
  const origen = { x: 250, y: 250 }

  const base = origen
  const articulacion1 = {
    x: base.x + longitud1 * Math.cos(angulo1) * escala,
    y: base.y - longitud1 * Math.sin(angulo1) * escala,
  }
  const efector = {
    x: articulacion1.x + longitud2 * Math.cos(angulo1 + angulo2) * escala,
    y: articulacion1.y - longitud2 * Math.sin(angulo1 + angulo2) * escala,
  }

  const trayectoriaSVG = useMemo(() => {
    if (!trayectoria.length) return ""
    return trayectoria
      .map((p, i) => `${i === 0 ? "M" : "L"} ${origen.x + p.x * escala} ${origen.y - p.y * escala}`)
      .join(" ")
  }, [trayectoria])

  const espacio = 0.02 * escala
  const lineas = []
  for (let i = -10; i <= 10; i++) lineas.push(origen.x + i * espacio)

  return (
    <svg viewBox="0 0 500 500" className="w-full h-full bg-white rounded shadow">
      {/* Cuadrícula */}
      <g stroke="#e5e7eb" strokeWidth="1">
        {lineas.map((x, i) => (
          <line key={`v${i}`} x1={x} y1={0} x2={x} y2={500} />
        ))}
        {lineas.map((y, i) => (
          <line key={`h${i}`} x1={0} y1={y} x2={500} y2={y} />
        ))}
      </g>

      {/* Ejes */}
      <g stroke="#9ca3af" strokeWidth="2">
        <line x1={0} y1={origen.y} x2={500} y2={origen.y} />
        <line x1={origen.x} y1={0} x2={origen.x} y2={500} />
      </g>

      <text x={480} y={origen.y - 5} fontSize="12" fill="#374151" textAnchor="end">X (m)</text>
      <text x={origen.x + 5} y={20} fontSize="12" fill="#374151" textAnchor="start">Y (m)</text>

      {/* Trayectoria */}
      {trayectoria.length > 0 && (
        <path d={trayectoriaSVG} fill="none" stroke="#ef4444" strokeDasharray="4 4" strokeWidth={2} />
      )}

      {/* Robot */}
      <line x1={base.x} y1={base.y} x2={articulacion1.x} y2={articulacion1.y} stroke="#111827" strokeWidth={6} />
      <circle cx={base.x} cy={base.y} r={6} fill="#111827" />

      <line x1={articulacion1.x} y1={articulacion1.y} x2={efector.x} y2={efector.y} stroke="#374151" strokeWidth={6} />
      <circle cx={articulacion1.x} cy={articulacion1.y} r={5} fill="#374151" />

      {/* Pinza */}
      <line
        x1={efector.x}
        y1={efector.y}
        x2={efector.x + pinza * escala * Math.cos(angulo1 + angulo2)}
        y2={efector.y - pinza * escala * Math.sin(angulo1 + angulo2)}
        stroke="#065f46"
        strokeWidth={4}
      />
      <circle cx={efector.x} cy={efector.y} r={4} fill="#065f46" />
    </svg>
  )
}
