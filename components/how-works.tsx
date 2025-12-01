import { ArrowRight } from "lucide-react"

export default function HowWorks() {
  const steps = [
    {
      number: "01",
      title: "Crea tu Cuenta",
      description: "Regístrate como creador o empresa en segundos.",
    },
    {
      number: "02",
      title: "Completa tu Perfil",
      description: "Agrega tu información, portafolio y tus intereses de colaboración.",
    },
    {
      number: "03",
      title: "Conecta o Postúlate",
      description: "Envía propuestas o postúlate a las campañas que te interesen.",
    },
    {
      number: "04",
      title: "Gestiona y Crece",
      description: "Administra entregas, pagos y métricas en un solo dashboard.",
    },
  ]

  return (
    <section id="como-funciona" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">Cómo Funciona</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Cuatro pasos simples para empezar tu viaje</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-[#9b1d1e] text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute -right-4 top-8">
                  <ArrowRight className="w-6 h-6 text-[#9b1d1e]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
