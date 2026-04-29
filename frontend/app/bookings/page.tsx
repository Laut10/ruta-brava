'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

interface Booking {
  id: number
  seats: number
  status: string
  createdAt: string
  tourDate: {
    date: string
    tour?: { title: string }
  }
}

export default function BookingsPage() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { router.push('/login'); return }
    axios.get('http://localhost:3001/bookings', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setBookings(res.data))
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false))
  }, [router])

  async function handleCancel(id: number) {
    const token = localStorage.getItem('token')
    await axios.patch(`http://localhost:3001/bookings/${id}/cancel`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b))
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Mis reservas</h1>
          <button
            onClick={() => router.push('/tours')}
            className="text-blue-600 hover:underline"
          >
            ← Ver tours
          </button>
        </div>
        {bookings.length === 0 ? (
          <p className="text-gray-500">No tenés reservas todavía.</p>
        ) : (
          <div className="space-y-4">
            {bookings.map(booking => (
              <div key={booking.id} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-gray-800 text-lg">
                      {new Date(booking.tourDate.date).toLocaleDateString('es-AR', {
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                      })}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">{booking.seats} lugar(es)</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                      booking.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  {booking.status !== 'CANCELLED' && (
                    <button
                      onClick={() => handleCancel(booking.id)}
                      className="text-red-500 hover:underline text-sm"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}