import { MapPin, Users, TrendingUp } from "lucide-react"

export default function Campaigns() {
  const campaigns = [
    {
      title: "Campaña de Verano - Fashion",
      company: "Fashion Brand XYZ",
      budget: "$5,000 - $15,000",
      requirements: "100K+ followers, contenido lifestyle",
      deadline: "Abr 30",
      status: "Activa",
    },
    {
      title: "Lanzamiento de Producto Tech",
      company: "Tech Company ABC",
      budget: "$8,000 - $20,000",
      requirements: "50K+ followers, audiencia tech",
      deadline: "May 15",
      status: "Activa",
    },
    {
      title: "Colaboración Seasonal - Viajes",
      company: "Travel Agency DEF",
      budget: "$3,000 - $10,000",
      requirements: "Creador de viajes, 30K+ followers",
      deadline: "Abr 20",
      status: "Activa",
    },
    {
      title: "Influencer Campaign - Belleza",
      company: "Beauty Brand GHI",
      budget: "$6,000 - $12,000",
      requirements: "Especialista en belleza, 75K+ followers",
      deadline: "May 5",
      status: "Activa",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mb-6 text-balance">Campañas Disponibles</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explora oportunidades de colaboración con marcas líderes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {campaigns.map((campaign, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-[#0A0A0A]">{campaign.title}</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {campaign.status}
                </span>
              </div>

              <p className="text-gray-600 font-medium mb-4">{campaign.company}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <TrendingUp className="w-4 h-4 text-[#9b1d1e]" />
                  <span className="font-bold text-[#9b1d1e]">{campaign.budget}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4 text-[#9b1d1e]" />
                  <span>{campaign.requirements}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-[#9b1d1e]" />
                  <span>Vencimiento: {campaign.deadline}</span>
                </div>
              </div>

              <button className="w-full bg-[#9b1d1e] text-white py-3 rounded-lg font-bold hover:bg-[#6f1415] transition">
                Postularme
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
