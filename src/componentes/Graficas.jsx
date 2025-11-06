import React, { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function Graficas({ datos1, datos2 }) {
  const datos1Grados = useMemo(
    () => datos1.map(d => ({ t: d.t, y: (d.y * 180) / Math.PI })),
    [datos1]
  )
  const datos2Grados = useMemo(
    () => datos2.map(d => ({ t: d.t, y: (d.y * 180) / Math.PI })),
    [datos2]
  )

  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold">Trayectoria q1d(t)</h4>
        <LineChart width={420} height={180} data={datos1Grados}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="t" label={{ value: 'Tiempo (s)', position: 'insideBottomRight', offset: -5 }} />
          <YAxis label={{ value: '°', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Line type="monotone" dataKey="y" dot={false} strokeWidth={1.5} />
        </LineChart>
      </div>

      <div>
        <h4 className="font-semibold">Trayectoria q2d(t)</h4>
        <LineChart width={420} height={180} data={datos2Grados}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="t" label={{ value: 'Tiempo (s)', position: 'insideBottomRight', offset: -5 }} />
          <YAxis label={{ value: '°', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Line type="monotone" dataKey="y" dot={false} strokeWidth={1.5} />
        </LineChart>
      </div>
    </div>
  )
}
