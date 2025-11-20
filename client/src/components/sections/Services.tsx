import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import service1 from "@assets/generated_images/engine_cylinder_head_resurfacing_machine.png";
import service2 from "@assets/generated_images/crankshaft_grinding_precision_work.png";
import service3 from "@assets/generated_images/industrial_lathe_machine_turning_metal.png";
import service4 from "@assets/generated_images/car_repair_shop_with_modern_equipment.png";
import { Hammer, Cog, Wrench, Car } from "lucide-react";

const services = [
  {
    title: "Rettifica Testate",
    description: "Spianatura e rettifica sedi valvole per garantire la massima tenuta e compressione del motore.",
    image: service1,
    icon: Hammer
  },
  {
    title: "Rettifica Alberi Motore",
    description: "Lavorazioni di precisione su alberi motore per ripristinare le tolleranze originali e ridurre le vibrazioni.",
    image: service2,
    icon: Cog
  },
  {
    title: "Lavorazioni al Tornio",
    description: "Creazione e modifica di componenti meccanici su misura con torni paralleli e a controllo numerico.",
    image: service3,
    icon: Wrench
  },
  {
    title: "Autofficina Completa",
    description: "Servizio completo di manutenzione, tagliandi, diagnosi elettronica e riparazioni meccaniche per ogni tipo di vettura.",
    image: service4,
    icon: Car
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-neutral-900 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-white font-bold text-4xl md:text-5xl mb-4">I NOSTRI SERVIZI</h2>
          <div className="w-24 h-1 bg-[#D32F2F] mx-auto mb-6" />
          <p className="text-gray-400 text-lg">
            Offriamo una gamma completa di lavorazioni meccaniche per motori diesel, benzina e industriali.
            Qualità e precisione sono il nostro standard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-neutral-800 h-full flex flex-col">
              <div className="relative h-56 overflow-hidden shrink-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <service.icon className="h-12 w-12 text-white" />
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-display text-white group-hover:text-[#D32F2F] transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-sm leading-relaxed text-gray-400 group-hover:text-gray-300">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
