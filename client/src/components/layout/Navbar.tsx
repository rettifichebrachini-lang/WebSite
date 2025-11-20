import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@assets/generated_images/minimalist_logo_for_rettifiche_brachini.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <img src={logo} alt="Rettifiche Brachini Logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <button 
              onClick={() => scrollToSection("hero")}
              className="text-foreground/80 hover:text-primary font-medium transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="text-foreground/80 hover:text-primary font-medium transition-colors"
            >
              Servizi
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-foreground/80 hover:text-primary font-medium transition-colors"
            >
              Contatti
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="https://wa.me/391234567890" target="_blank" rel="noreferrer">
              <Button variant="outline" size="sm" className="gap-2 border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </a>
            <Button onClick={() => scrollToSection("contact")} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Richiedi Preventivo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button 
              onClick={() => scrollToSection("hero")}
              className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md"
            >
              Servizi
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md"
            >
              Contatti
            </button>
            <div className="pt-4 space-y-2">
              <a href="https://wa.me/391234567890" target="_blank" rel="noreferrer" className="block w-full">
                <Button variant="outline" className="w-full gap-2 border-green-600 text-green-600">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
              </a>
              <Button onClick={() => scrollToSection("contact")} className="w-full bg-primary">
                Richiedi Preventivo
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
