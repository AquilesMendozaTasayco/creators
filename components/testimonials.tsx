import { Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "María González",
      role: "Content Creator",
      avatar: "👩‍💼",
      content:
        "Connect Creators cambió mi forma de trabajar. Ahora recibo propuestas de marcas reales y todo es transparente.",
      rating: 5,
    },
    {
      name: "Carlos López",
      role: "Marketing Manager",
      avatar: "👨‍💼",
      content:
        "Finalmente una plataforma que simplifica la gestión de influencers. Resultados medibles y creadores comprometidos.",
      rating: 5,
    },
    {
      name: "Ana Martínez",
      role: "Influencer",
      avatar: "👩‍🎨",
      content: "La mejor inversión para mi carrera. He triplicado mis oportunidades de colaboración en tres meses.",
      rating: 5,
    },
    {
      name: "Diego Rodríguez",
      role: "CEO Agency",
      avatar: "👨‍💼",
      content: "Sistema intuitivo, soporte excelente y creadores de alta calidad. Recomendado 100%.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">
            Lo que dicen nuestros usuarios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Miles de creadores y marcas confían en Connect Creators
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#9b1d1e] text-[#9b1d1e]" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>

              <div className="flex items-center gap-4">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-[#0A0A0A]">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
