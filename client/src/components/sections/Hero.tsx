import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/precision_grinding_machine_with_sparks_in_a_workshop.png";

export function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Precision Workshop" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-2xl text-white space-y-8 animate-in slide-in-from-left duration-700 fade-in">
          <div className="inline-block px-3 py-1 border border-[#D32F2F]/50 rounded text-[#D32F2F] text-sm font-medium tracking-wider uppercase bg-[#D32F2F]/10 backdrop-blur-sm">
            Dal 1985
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight">
            PRECISIONE <br />
            <span className="text-[#D32F2F]">MECCANICA</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-lg">
            Specialisti nella rettifica motori e lavorazioni meccaniche di precisione. 
            Restituiamo vita e performance al tuo motore con tecnologie all'avanguardia.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              onClick={scrollToContact}
              size="lg" 
              className="!bg-[#D32F2F] hover:!bg-[#B71C1C] !text-white border-none text-lg px-8 h-14 rounded-none uppercase tracking-wide font-bold"
              style={{ backgroundColor: '#D32F2F', color: 'white' }}
            >
              Richiedi Preventivo
            </Button>
            <Button 
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              size="lg" 
              variant="outline" 
              className="text-white border-white hover:bg-white hover:text-black h-14 px-8 rounded-none uppercase tracking-wide font-bold"
            >
              I Nostri Servizi
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-50/0 to-transparent z-10" />
    </section>
  );
}
