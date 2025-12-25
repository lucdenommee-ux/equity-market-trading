'use client'

import { AlertTriangle } from 'lucide-react'

export default function DemoWarning() {
  return (
    <div className="bg-red-600 text-white py-2 px-4 text-center font-bold flex items-center justify-center gap-2 sticky top-0 z-50">
      <AlertTriangle className="w-5 h-5" />
      <span>SIMULATION - AUCUNE VALEUR RÉELLE - DÉMO ÉDUCATIVE UNIQUEMENT</span>
      <AlertTriangle className="w-5 h-5" />
    </div>
  )
}
