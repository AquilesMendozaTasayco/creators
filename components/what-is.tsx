export default function WhatIs() {
  return (
    <section id="que-es" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">¿Qué es Connect Creators?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Una plataforma revolucionaria que facilita la conexión, contratación y gestión de creadores de contenido con
            marcas y agencias. Todo lo que necesitas para colaboraciones exitosas en un solo lugar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Para Creadores",
              description:
                "Descubre oportunidades, muestra tu portafolio y gestiona todas tus colaboraciones en un dashboard intuitivo.",
              icon: "📱",
            },
            {
              title: "Para Empresas",
              description:
                "Encuentra creadores perfectos, envía propuestas y administra campañas de marketing con métricas en tiempo real.",
              icon: "🏢",
            },
            {
              title: "Conectadas",
              description:
                "Un espacio seguro donde creadores y marcas colaboran, crecen y logran resultados extraordinarios juntos.",
              icon: "🔗",
            },
          ].map((item, index) => (
            <div key={index} className="bg-[#F5F5F5] p-8 rounded-xl hover:shadow-lg transition">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-[#0A0A0A] mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
