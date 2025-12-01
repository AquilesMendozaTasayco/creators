import { CheckCircle, MessageSquare, Briefcase, TrendingUp } from "lucide-react"

export default function Benefits() {
  const benefits = [
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Propuestas Organizadas",
      description: "Gestiona todas tus propuestas de colaboración en un único lugar, sin confusiones.",
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Chat Interno",
      description: "Comunícate directamente con marcas y creadores sin salir de la plataforma.",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Portafolio Profesional",
      description: "Crea un portafolio que destaque tu trabajo y atrae a las marcas correctas.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Métricas Claras",
      description: "Analiza el desempeño de tus campañas con dashboards detallados y en tiempo real.",
    },
  ]

  return (
    <section id="beneficios" className="py-20 md:py-32 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">Beneficios Principales</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Todo lo que necesitas para tener éxito</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="text-[#9b1d1e] mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-bold text-[#0A0A0A] mb-3">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
