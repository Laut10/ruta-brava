'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

interface TourDate {
  id: number
  date: string
  seats: number
}

interface Tour {
  id: number
  title: string
  description: string
  price: number
  tourDates: TourDate[]
}

export default function ToursPage() {
  const router = useRouter()
  const [tours, setTours] = useState<Tour[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }
    axios.get('http://localhost:3001/tours', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setTours(res.data))
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false))
  }, [router])

  if (loading) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Tours disponibles</h1>
          <button
            onClick={() => { localStorage.removeItem('token'); router.push('/login') }}
            className="text-sm text-red-500 hover:underline"
          >
            Cerrar sesión
          </button>
        </div>
        {tours.length === 0 ? (
          <p className="text-gray-500">No hay tours disponibles.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tours.map(tour => (
              <div key={tour.id} className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{tour.title}</h2>
                <p className="text-gray-600 mb-4">{tour.description}</p>
                <p className="text-blue-600 font-bold text-lg mb-4">${tour.price}</p>
                <p className="text-sm text-gray-500 mb-4">
                  {tour.tourDates.length} fecha(s) disponible(s)
                </p>
                <button
                  onClick={() => router.push(`/tours/${tour.id}`)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Ver tour
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}