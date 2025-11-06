import React, { useState, useEffect } from 'react'
import PlanoRobot from './componentes/CanvasRobot'
import PanelControles from './componentes/Controles'
import Graficas from './componentes/Graficas'
import VentanaAlerta from './componentes/VentanaAlerta'
import { cinematicaInversa, esAlcanzable, cinematicaDirecta } from './scripts/cinematica'
import { generarTrayectoria } from './scripts/trayectoria'

const TIEMPO_INICIAL = 0
const TIEMPO_FINAL = 20
const POSICION_INICIAL = { x: 0.14, y: 0.14 }

export default function App() {
  // Estados principales del robot
  const [angulos, setAngulos] = useState({ angulo1: 0, angulo2: 0 })
  const [trayectoria, setTrayectoria] = useState([])
  const [muestrasAngulo1, setMuestrasAngulo1] = useState([])
  const [muestrasAngulo2, setMuestrasAngulo2] = useState([])
  const [alerta, setAlerta] = useState({ abierta: false, mensaje: '' })

  //Al iniciar la app, posicionar el robot en el punto inicial
  useEffect(() => {
    if (esAlcanzable(POSICION_INICIAL.x, POSICION_INICIAL.y)) {
      const soluciones = cinematicaInversa(POSICION_INICIAL.x, POSICION_INICIAL.y)
      if (soluciones.length > 0) setAngulos(soluciones[0])
    }
  }, [])

  //Función para mover el robot a una posición (x, y)
  function moverA(xDeseado, yDeseado) {
    if (!esAlcanzable(xDeseado, yDeseado)) {
      setAlerta({
        abierta: true,
        mensaje: 'El punto está fuera del espacio de trabajo del robot.'
      })
      return
    }

    const soluciones = cinematicaInversa(xDeseado, yDeseado)
    if (soluciones.length === 0) {
      setAlerta({
        abierta: true,
        mensaje: 'No hay soluciones para la cinemática inversa.'
      })
      return
    }

    const solucion = soluciones[0]
    const { angulo1, angulo2 } = angulos
    const nuevo1 = solucion.angulo1
    const nuevo2 = solucion.angulo2

    // Generar trayectorias
    const datos1 = generarTrayectoria(angulo1, nuevo1, TIEMPO_INICIAL, TIEMPO_FINAL, 201)
    const datos2 = generarTrayectoria(angulo2, nuevo2, TIEMPO_INICIAL, TIEMPO_FINAL, 201)

    // Guardar muestras para las graficas
    setMuestrasAngulo1(datos1.muestras)
    setMuestrasAngulo2(datos2.muestras)

    // Calcular trayectoria del efector final
    const puntos = datos1.muestras.map((m, i) =>
      cinematicaDirecta(datos1.muestras[i].y, datos2.muestras[i].y)
    )

    // Actualizar estados
    setTrayectoria(puntos)
    setAngulos({ angulo1: nuevo1, angulo2: nuevo2 })
  }

  // Mover el robot a su posición inicial
  function volverInicio() {
    moverA(POSICION_INICIAL.x, POSICION_INICIAL.y)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-6">
        {/* Panel izquierdo: simulación */}
        <div className="col-span-2 bg-white p-4 rounded shadow">
          <h2 className="font-bold text-lg mb-3">Simulación Robot 2 GDL</h2>
          <div className="h-96">
            <PlanoRobot
              angulo1={angulos.angulo1}
              angulo2={angulos.angulo2}
              trayectoria={trayectoria}
            />
          </div>
        </div>

        {/* Panel derecho: controles y estado */}
        <div className="col-span-1 bg-white p-4 rounded shadow space-y-4">
          <PanelControles onMover={moverA} onInicio={volverInicio} />
          <div className="pt-3">
            <h4 className="font-semibold">Estado actual</h4>
            <p className="text-sm">
              Ángulo 1: {(angulos.angulo1 * (180 / Math.PI)).toFixed(2)}°
            </p>
            <p className="text-sm">
              Ángulo 2: {(angulos.angulo2 * (180 / Math.PI)).toFixed(2)}°
            </p>
          </div>
        </div>

        {/* Gráficas */}
        <div className="col-span-3 bg-white p-4 rounded shadow">
          <Graficas datos1={muestrasAngulo1} datos2={muestrasAngulo2} />
        </div>
      </div>

      {/* Ventana de alerta */}
      <VentanaAlerta
        abierta={alerta.abierta}
        mensaje={alerta.mensaje}
        onCerrar={() => setAlerta({ abierta: false, mensaje: '' })}
      />
    </div>
  )
}
