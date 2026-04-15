import Image from 'next/image'
import { Camera } from 'lucide-react'

const images = [
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', alt: 'Restaurant interior', className: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', alt: 'Lamb chops', className: '' },
  { src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80', alt: 'Cocktails', className: '' },
  { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80', alt: 'Waffles', className: '' },
  { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', alt: 'Food platter', className: '' },
  { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', alt: 'Entree', className: '' },
]

export default function GallerySection() {
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label justify-center mb-3">
            <Camera size={14} />
            Gallery
          </div>
          <h2 className="section-title text-white">
            Feast Your <span className="text-gold">Eyes First</span>
          </h2>
        </div>

        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[500px]">
          {images.map((img, i) => (
            <div key={i} className={`relative overflow-hidden rounded-2xl group ${img.className}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <p className="text-center text-white/30 text-sm mt-6">
          Follow us on Instagram{' '}
          <a href="https://instagram.com/kitchenkocktailsusa" target="_blank" rel="noopener noreferrer"
            className="text-gold hover:underline">
            @kitchenkocktailsusa
          </a>
        </p>
      </div>
    </section>
  )
}
