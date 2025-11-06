import React from 'react'

export default function VentanaAlerta({ abierta, mensaje, onCerrar }) {
  if (!abierta) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
        <h3 className="font-semibold text-lg text-red-700">Advertencia</h3>
        <p className="mt-3 text-sm text-gray-700">{mensaje}</p>
        <div className="mt-4 text-right">
          <button
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
            onClick={onCerrar}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}
