import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, MapPin, Phone } from 'lucide-react'

const locations = [
  { city: 'Atlanta', address: '4400 Ashford Dunwoody Rd NE Suite 3030, Atlanta, GA 30346', phone: '(470) 684-2197', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 10AM-11PM, Sun 10AM-11PM', status: 'open', badge: '' },
  { city: 'Boston', address: '100 Arlington St, Boston, MA 02116', phone: 'Coming Soon', hours: 'Opening Summer 2026', status: 'coming_soon', badge: 'Coming Summer 2026' },
  { city: 'Charlotte', address: '210 E Trade St, Charlotte, NC 28202', phone: '(980) 372-7333', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 11AM-12AM, Sun 11AM-10PM', status: 'open', badge: '' },
  { city: 'Chicago', address: '339 N Dearborn St, Chicago, IL 60654', phone: '(312) 847-5543', hours: 'Mon-Thu 4PM-10PM, Fri 11AM-12AM, Sat 11AM-12AM, Sun 11AM-11PM', status: 'open', badge: '' },
  { city: 'Dallas', address: '1933 Elm St, Dallas, TX 75201', phone: '(469) 472-5445', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 10AM-11PM, Sun 10AM-11PM', status: 'open', badge: 'Flagship' },
  { city: 'Miami', address: '2838 NW 2nd Ave, Miami, FL 33127', phone: '(305) 555-0192', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-12AM, Sat 11AM-12AM, Sun 11AM-11PM', status: 'open', badge: '' },
  { city: 'Philadelphia', address: '225 S Broad St, Philadelphia, PA 19102', phone: '(215) 867-5112', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 11AM-12AM, Sun 11AM-10PM', status: 'open', badge: '' },
  { city: 'Washington D.C.', address: '655 K St NW, Washington, DC 20001', phone: '(202) 555-0147', hours: 'Mon-Thu 11AM-10PM, Fri 11AM-11PM, Sat 11AM-12AM, Sun 11AM-11PM', status: 'open', badge: '' },
]

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-dark pt-20">
      <div className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80"
          alt="Locations"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <div className="section-label justify-center mb-3">
            <MapPin size={14} />
            Find Us
          </div>
          <h1 className="section-title text-white">
            Our <span className="text-gold">Locations</span>
          </h1>
          <p className="mt-3 text-white/60">8 cities. One unforgettable experience.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => (
            <div
              key={location.city}
              className={`glass-card p-8 transition-all duration-300 hover:border-gold/30 ${location.status === 'coming_soon' ? 'opacity-70' : ''}`}
            >
              <div className="mb-6 flex items-start justify-between">
                <h2 className="font-serif text-2xl font-bold text-white">{location.city}</h2>
                <div className="flex flex-col items-end gap-1">
                  {location.badge && (
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        location.badge === 'Flagship'
                          ? 'bg-gold text-dark'
                          : 'border border-blue-500/30 bg-blue-500/20 text-blue-300'
                      }`}
                    >
                      {location.badge}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      location.status === 'open'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {location.status === 'open' ? 'Open' : 'Coming Soon'}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                  <p className="text-sm text-white/60">{location.address}</p>
                </div>

                {location.status === 'open' && (
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="shrink-0 text-gold" />
                    <a href={`tel:${location.phone.replace(/\D/g, '')}`} className="text-sm text-white/60 transition-colors hover:text-gold">
                      {location.phone}
                    </a>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Clock size={15} className="mt-0.5 shrink-0 text-gold" />
                  <p className="text-sm text-white/60">{location.hours}</p>
                </div>
              </div>

              {location.status === 'open' && (
                <div className="mt-6 border-t border-white/10 pt-6">
                  <Link
                    href={`/reservations?location=${encodeURIComponent(location.city)}`}
                    className="btn-outline w-full justify-center text-sm py-2.5"
                  >
                    <Calendar size={14} />
                    Reserve at {location.city}
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
