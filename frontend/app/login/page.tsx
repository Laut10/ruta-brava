'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('http://localhost:3001/auth/login', { email, password })
      localStorage.setItem('token', res.data.access_token)
      router.push('/tours')
    } catch {
      setError('Email o contraseña incorrectos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-950 flex">

      {/* LADO IZQUIERDO — imagen y branding */}
      <div className="hidden md:flex flex-col justify-between w-1/2 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1000')" }}
        />
        <div className="absolute inset-0 bg-stone-950/60" />
        <div className="relative p-10">
          <span className="text-2xl font-bold text-emerald-400">Ruta Brava</span>
        </div>
        <div className="relative p-10">
          <p className="text-white text-3xl font-bold leading-snug mb-4">
            El Mediterráneo<br />te espera 🌊
          </p>
          <p className="text-stone-300 text-sm">Costa Brava · Girona · Collioure · Andorra</p>
          <div className="flex gap-4 mt-6 text-3xl">
            <span title="Mar">🌊</span>
            <span title="Sol">☀️</span>
            <span title="Montaña">⛰️</span>
            <span title="Brújula">🧭</span>
            <span title="Barco">⛵</span>
          </div>
        </div>
      </div>

      {/* LADO DERECHO — formulario */}
      <div className="flex flex-col justify-center w-full md:w-1/2 px-8 md:px-16">
        <div className="max-w-md w-full mx-auto">

          {/* Mobile logo */}
          <p className="md:hidden text-2xl font-bold text-emerald-400 mb-8">Ruta Brava</p>

          <h1 className="text-3xl font-bold text-white mb-2">Bienvenido de vuelta</h1>
          <p className="text-stone-400 text-sm mb-8">Iniciá sesión para gestionar tus reservas</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1">
                📧 Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full bg-stone-800 border border-stone-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-stone-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1">
                🔒 Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-stone-800 border border-stone-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-stone-600"
                required
              />
            </div>

            {error && (
              <div className="bg-red-900/30 border border-red-700 text-red-400 text-sm px-4 py-3 rounded-xl">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50 text-base"
            >
              {loading ? '🌊 Cargando...' : 'Entrar →'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-stone-800 text-center">
            <p className="text-stone-500 text-sm">
              ¿No tenés cuenta?{' '}
              <Link href="/register" className="text-emerald-400 hover:underline font-medium">
                Registrate gratis
              </Link>
            </p>
          </div>

          <p className="text-center text-stone-700 text-xs mt-8">
            🌿 Turismo familiar por el Mediterráneo
          </p>
        </div>
      </div>

    </div>
  )
}