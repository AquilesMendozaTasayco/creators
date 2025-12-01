import { Check } from "lucide-react"

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Para empezar",
      features: [
        "Perfil básico",
        "Hasta 5 propuestas al mes",
        "Chat básico",
        "Portafolio con 10 trabajos",
        "Soporte por email",
      ],
      cta: "Empezar Gratis",
      highlight: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "/mes",
      description: "Para creadores activos",
      features: [
        "Perfil profesional destacado",
        "Propuestas ilimitadas",
        "Chat prioritario",
        "Portafolio con 50 trabajos",
        "Analytics avanzado",
        "Soporte prioritario",
      ],
      cta: "Comienza Ahora",
      highlight: true,
    },
    {
      name: "Premium",
      price: "$99",
      period: "/mes",
      description: "Para agencias y equipos",
      features: [
        "Todo en Pro",
        "Múltiples perfiles",
        "Acceso a API",
        "Integraciones avanzadas",
        "Gestor de cuenta dedicado",
        "Reportes personalizados",
      ],
      cta: "Contactar Ventas",
      highlight: false,
    },
  ]

  return (
    <section id="precios" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">
            Planes Transparentes y Justos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Elige el plan perfecto para tus necesidades</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl overflow-hidden transition transform hover:scale-105 ${
                plan.highlight
                  ? "bg-[#9b1d1e] text-white shadow-2xl scale-105 md:scale-110"
                  : "bg-[#F5F5F5] text-[#0A0A0A] shadow-lg"
              }`}
            >
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={plan.highlight ? "text-white/80" : "text-gray-600"}>{plan.description}</p>

                <div className="my-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className={plan.highlight ? "text-white/80" : "text-gray-600"}>{plan.period}</span>
                  )}
                </div>

                <button
                  className={`w-full py-3 rounded-lg font-bold mb-8 transition ${
                    plan.highlight
                      ? "bg-white text-[#9b1d1e] hover:bg-gray-100"
                      : "bg-[#9b1d1e] text-white hover:bg-[#6f1415]"
                  }`}
                >
                  {plan.cta}
                </button>

                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
