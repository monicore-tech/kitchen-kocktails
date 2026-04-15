import Link from 'next/link'
import { MapPin, ArrowRight, Phone } from 'lucide-react'

const locations = [
  { city: 'Dallas', label: 'Flagship', address: '1933 Elm St', phone: '(469) 472-5445' },
  { city: 'Atlanta', label: 'Open', address: '4400 Ashford Dunwoody Rd NE', phone: '(470) 684-2197' },
  { city: 'Chicago', label: 'Open', address: '339 N Dearborn St', phone: '(312) 847-5543' },
  { city: 'Charlotte', label: 'Open', address: '210 E Trade St', phone: '(980) 372-7333' },
  { city: 'Miami', label: 'Open', address: '2838 NW 2nd Ave', phone: '(305) 555-0192' },
  { city: 'Philadelphia', label: 'Open', address: '225 S Broad St', phone: '(215) 867-5112' },
  { city: 'Washington D.C.', label: 'Open', address: '655 K St NW', phone: '(202) 555-0147' },
  { city: 'Boston', label: 'Coming Soon', address: '100 Arlington St', phone: 'Coming Soon' },
]

export default function LocationsSection() {
  return (
    <section className="py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="section-label mb-3">
              <MapPin size={14} />
              Find Us
            </div>
            <h2 className="section-title text-white">
              8 Locations.<br />
              <span className="text-gold">One Standard.</span>
            </h2>
          </div>
          <Link href="/locations" className="btn-outline self-start md:self-auto">
            All Locations
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {locations.map((loc, i) => (
            <div key={i} className="glass-card p-6 hover:border-gold/30 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <MapPin size={16} className="text-gold" />
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  loc.label === 'Flagship' ? 'bg-gold text-dark' :
                  loc.label === 'Coming Soon' ? 'bg-white/10 text-white/50' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  {loc.label}
                </span>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-gold transition-colors">
                {loc.city}
              </h3>
              <p className="text-white/40 text-xs mb-3">{loc.address}</p>
              {loc.label !== 'Coming Soon' && (
                <div className="flex items-center gap-2 text-white/50 text-xs">
                  <Phone size={11} />
                  {loc.phone}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
