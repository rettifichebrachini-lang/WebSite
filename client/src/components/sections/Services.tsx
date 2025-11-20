import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import service1 from "@assets/generated_images/engine_cylinder_head_resurfacing_machine.png";
import service2 from "@assets/generated_images/crankshaft_grinding_precision_work.png";
import service3 from "@assets/generated_images/industrial_lathe_machine_turning_metal.png";
import { Hammer, Cog, Wrench } from "lucide-react";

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
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold text-4xl md:text-5xl mb-4">I NOSTRI SERVIZI</h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg">
            Offriamo una gamma completa di lavorazioni meccaniche per motori diesel, benzina e industriali.
            Qualità e precisione sono il nostro standard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-card">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <service.icon className="h-16 w-16 text-white" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-display text-primary group-hover:text-accent transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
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
