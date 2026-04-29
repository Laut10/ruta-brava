import Link from 'next/link'
import { Playfair_Display } from 'next/font/google'

const playfair = Playfair_Display({ subsets: ['latin'] })

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-950 text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className={`text-2xl font-bold text-emerald-400 ${playfair.className}`}>
            🌊 Ruta Brava
          </span>
          <div className="flex gap-6 items-center">
            <a href="#nosotros" className="text-stone-300 hover:text-emerald-400 transition text-sm">Nosotros</a>
            <a href="#tours" className="text-stone-300 hover:text-emerald-400 transition text-sm">Tours</a>
            <Link href="/login" className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm transition">
              Reservar
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO - Costa Brava real */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1600')" }}
        />
        <div className="absolute inset-0 bg-stone-950/55" />
        <div className="relative text-center px-6 max-w-4xl mx-auto">
          <p className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Catalunya · Costa Brava · França · Andorra
          </p>
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight ${playfair.className}`}>
            Descubrí el Mediterráneo<br />
            <span className="text-emerald-400">con nosotros</span>
          </h1>
          <p className="text-stone-300 text-xl mb-10 max-w-2xl mx-auto">
            Experiencias únicas por la Costa Brava, Girona, Andorra y el sur de Francia. Guías locales, grupos pequeños y amor por la aventura.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/tours" className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition">
              Ver tours
            </Link>
            <a href="#nosotros" className="border border-stone-400 text-stone-300 hover:border-emerald-400 hover:text-emerald-400 px-8 py-4 rounded-xl text-lg transition">
              Quiénes somos
            </a>
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-24 px-6 bg-stone-900">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">Nuestra historia</p>
            <h2 className={`text-4xl font-bold mb-6 ${playfair.className}`}>
              Una empresa familiar con alma viajera
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-6">
              Ruta Brava nació de la pasión de nuestra familia por mostrar los rincones más auténticos del Mediterráneo. Llevamos más de una década guiando viajeros por la Costa Brava, las calles de Girona y los paisajes del sur de Francia.
            </p>
            <p className="text-stone-400 text-lg leading-relaxed">
              Cada tour es diseñado con cariño, pensando en experiencias que van más allá del turismo convencional. Grupos pequeños, guías locales y un trato cercano que nos diferencia.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: '+10', label: 'Años de experiencia' },
              { num: '+500', label: 'Viajeros felices' },
              { num: '4', label: 'Destinos únicos' },
              { num: '100%', label: 'Familiar' },
            ].map(stat => (
              <div key={stat.label} className="bg-stone-800 rounded-2xl p-6 text-center">
                <p className={`text-4xl font-bold text-emerald-400 mb-2 ${playfair.className}`}>{stat.num}</p>
                <p className="text-stone-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOURS */}
      <section id="tours" className="py-24 px-6 bg-stone-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">Experiencias</p>
            <h2 className={`text-4xl font-bold ${playfair.className}`}>Nuestros tours destacados</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Costa Brava & Tibidabo',
                subtitle: 'Blanes · Tossa de Mar · Tibidabo',
                desc: 'Calas cristalinas en Blanes, el castillo medieval de Tossa de Mar y las vistas de Barcelona desde el Tibidabo.',
                price: 150,
                img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600',
              },
              {
                title: 'Girona & Costa Vermella',
                subtitle: 'Girona · Collioure · Port-Vendres',
                desc: 'La ciudad medieval de Girona, el colorido puerto de Collioure y los acantilados de Port-Vendres en la frontera francesa.',
                price: 180,
                img: 'https://images.unsplash.com/photo-1597976606284-7be9b7d0e4ed?w=600',
              },
              {
                title: 'Andorra & Pirineos',
                subtitle: 'Andorra la Vella · Pas de la Casa',
                desc: 'El pequeño gran país de los Pirineos: naturaleza salvaje, compras libres de impuestos y gastronomía de altura.',
                price: 200,
                img: 'https://images.unsplash.com/photo-1608231932887-f74360a4c93a?w=600',
              },
            ].map((tour) => (
              <div key={tour.title} className="bg-stone-900 rounded-2xl overflow-hidden group hover:scale-105 transition-transform duration-300 shadow-xl">
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={tour.img}
                    alt={tour.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
                  <p className="absolute bottom-3 left-4 text-xs text-emerald-400 font-semibold tracking-wide uppercase">{tour.subtitle}</p>
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-2 ${playfair.className}`}>{tour.title}</h3>
                  <p className="text-stone-400 text-sm mb-4 leading-relaxed">{tour.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-400 font-bold text-lg">desde €{tour.price}</span>
                    <Link href="/login" className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm transition">
                      Reservar
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 border-t border-stone-800 py-10 px-6 text-center">
        <p className={`text-2xl font-bold text-emerald-400 mb-2 ${playfair.className}`}>🌊 Ruta Brava</p>
        <p className="text-stone-500 text-sm">© 2026 Ruta Brava · Turismo familiar por el Mediterráneo</p>
        <p className="text-stone-600 text-xs mt-2">Catalunya · Costa Brava · França · Andorra</p>
      </footer>

    </main>
  )
}