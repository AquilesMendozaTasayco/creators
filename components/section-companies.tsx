import { Briefcase, BarChart3 } from "lucide-react"

export default function SectionCompanies() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">
              Para Empresas y Agencias
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Encuentra creadores perfectos para tu marca, lanza campañas de influencer marketing y mide el impacto de
              cada colaboración en tiempo real.
            </p>

            <ul className="space-y-4">
              {[
                "Busca y contrata creadores según nicho y audiencia",
                "Crea briefs y campañas con entregables claros",
                "Comunica con equipos de creadores en tiempo real",
                "Analiza resultados con dashboards de desempeño detallados",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <BarChart3 className="w-6 h-6 text-[#9b1d1e] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>

            <button className="mt-8 bg-[#9b1d1e] text-white px-8 py-4 rounded-full font-bold hover:bg-[#6f1415] transition">
              Soy Empresa
            </button>
          </div>

          {/* Right - Icon/Illustration */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-80 h-80 bg-gradient-to-br from-[#9b1d1e] to-[#c42829] rounded-2xl shadow-xl flex items-center justify-center">
              <Briefcase className="w-40 h-40 text-white opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
