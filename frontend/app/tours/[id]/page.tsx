'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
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

export default function TourDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [tour, setTour] = useState<Tour | null>(null)
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { router.push('/login'); return }
    axios.get(`http://localhost:3001/tours/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setTour(res.data))
      .catch(() => router.push('/tours'))
      .finally(() => setLoading(false))
  }, [params.id, router])

  async function handleBooking(tourDateId: number) {
    const token = localStorage.getItem('token')
    const userId = JSON.parse(atob(token!.split('.')[1])).sub
    setBooking(true)
    setError('')
    try {
      await axios.post('http://localhost:3001/bookings', {
        userId,
        tourDateId,
        seats: 1,
      }, { headers: { Authorization: `Bearer ${token}` } })
      setSuccess('¡Reserva creada exitosamente!')
    } catch {
      setError('Error al crear la reserva')
    } finally {
      setBooking(false)
    }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>
  if (!tour) return null

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => router.push('/tours')}
          className="text-blue-600 hover:underline mb-6 block"
        >
          ← Volver a tours
        </button>
        <div className="bg-white rounded-xl shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{tour.title}</h1>
          <p className="text-gray-600 mb-4">{tour.description}</p>
          <p className="text-blue-600 font-bold text-2xl mb-8">${tour.price}</p>

          <h2 className="text-xl font-semibold text-gray-800 mb-4">Fechas disponibles</h2>
          {tour.tourDates.length === 0 ? (
            <p className="text-gray-500">No hay fechas disponibles.</p>
          ) : (
            <div className="space-y-4">
              {tour.tourDates.map(date => (
                <div key={date.id} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-800">
                      {new Date(date.date).toLocaleDateString('es-AR', {
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                      })}
                    </p>
                    <p className="text-sm text-gray-500">{date.seats} lugares disponibles</p>
                  </div>
                  <button
                    onClick={() => handleBooking(date.id)}
                    disabled={booking}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {booking ? 'Reservando...' : 'Reservar'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {success && <p className="text-green-600 font-medium mt-6">{success}</p>}
          {error && <p className="text-red-500 mt-6">{error}</p>}
        </div>
      </div>
    </div>
  )
}