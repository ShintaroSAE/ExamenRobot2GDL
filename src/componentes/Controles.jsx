import React, { useState } from 'react'

export default function PanelControles({ onMover, onInicio, xPredeterminado = 0.14, yPredeterminado = 0.14 }) {
  const [xDeseado, setXDeseado] = useState(xPredeterminado)
  const [yDeseado, setYDeseado] = useState(yPredeterminado)

  function enviar(e) {
    e.preventDefault()
    onMover(Number(xDeseado), Number(yDeseado))
  }

  return (
    <form onSubmit={enviar} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">X deseado (m)</label>
        <input
          type="number"
          step="0.01"
          value={xDeseado}
          onChange={(e) => setXDeseado(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-gray-900 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Y deseado (m)</label>
        <input
          type="number"
          step="0.01"
          value={yDeseado}
          onChange={(e) => setYDeseado(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-gray-900 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg focus:ring-2 focus:ring-green-300"
        >
          Ir a (x, y)
        </button>

        <button
          type="button"
          onClick={() => onInicio()}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg focus:ring-2 focus:ring-blue-300"
        >
          Posición inicial
        </button>
      </div>
    </form>
  )
}
