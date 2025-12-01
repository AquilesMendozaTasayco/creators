"use client"

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#9b1d1e] rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F5F5F5] rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-[#0A0A0A] mb-6 leading-tight text-pretty">
              Conecta Creadores y Marcas de Forma Inteligente
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Gestiona propuestas, campañas y colaboraciones en un solo lugar. La plataforma todo en uno para creadores
              de contenido e influencers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#9b1d1e] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#6f1415] transition transform hover:scale-105">
                Soy Creador
              </button>
              <button className="border-2 border-[#9b1d1e] text-[#9b1d1e] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#F5F5F5] transition">
                Soy Empresa
              </button>
            </div>
          </div>

          {/* Right - Placeholder Image */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-full h-96 bg-gradient-to-br from-[#9b1d1e] to-[#6f1415] rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="50" fill="white" opacity="0.1" />
                  <circle cx="300" cy="150" r="80" fill="white" opacity="0.1" />
                  <circle cx="200" cy="300" r="60" fill="white" opacity="0.1" />
                  <path d="M 50 200 Q 150 150 300 200" stroke="white" strokeWidth="2" opacity="0.1" fill="none" />
                </svg>
              </div>
              <div className="text-center text-white relative z-10">
                <p className="text-xl font-bold">Plataforma SaaS</p>
                <p className="text-sm text-white/80">Gestión inteligente</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
