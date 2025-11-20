import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, Tag, Package, CheckCircle, AlertCircle } from "lucide-react";
import warehouseBg from "@assets/generated_images/organized_auto_parts_warehouse_shelves.png";

// Mock Data
const products = [
  {
    id: 1,
    name: "Kit Pistoni Forgiati Racing",
    category: "Motore",
    price: "€ 450,00",
    originalPrice: "€ 520,00",
    offer: true,
    availability: "Disponibile",
    image: "https://placehold.co/400x300/1a1a1a/ffffff?text=Pistoni+Forgiati"
  },
  {
    id: 2,
    name: "Valvole Titanio Scarico",
    category: "Testata",
    price: "€ 120,00",
    originalPrice: null,
    offer: false,
    availability: "Disponibile",
    image: "https://placehold.co/400x300/1a1a1a/ffffff?text=Valvole+Titanio"
  },
  {
    id: 3,
    name: "Albero a Camme Sportivo",
    category: "Motore",
    price: "€ 380,00",
    originalPrice: "€ 450,00",
    offer: true,
    availability: "Pochi pezzi",
    image: "https://placehold.co/400x300/1a1a1a/ffffff?text=Albero+Camme"
  },
  {
    id: 4,
    name: "Kit Guarnizioni Smeriglio",
    category: "Guarnizioni",
    price: "€ 85,00",
    originalPrice: null,
    offer: false,
    availability: "Disponibile",
    image: "https://placehold.co/400x300/1a1a1a/ffffff?text=Guarnizioni"
  },
  {
    id: 5,
    name: "Bronzine di Banco Trimateriale",
    category: "Motore",
    price: "€ 95,00",
    originalPrice: "€ 110,00",
    offer: true,
    availability: "Disponibile",
    image: "https://placehold.co/400x300/1a1a1a/ffffff?text=Bronzine"
  },
  {
    id: 6,
    name: "Turbina Maggiorata Stage 1",
    category: "Turbo",
    price: "€ 750,00",
    originalPrice: null,
    offer: false,
    availability: "Su ordinazione",
    image: "https://placehold.co/400x300/1a1a1a/ffffff?text=Turbina"
  }
];

export default function Offers() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-neutral-50 font-sans flex flex-col">
      <Navbar />
      
      {/* Header Section */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0 opacity-60">
          <img 
            src={warehouseBg} 
            alt="Warehouse" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-white">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            MAGAZZINO <span className="text-red-600">& OFFERTE</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-xl">
            Componenti rettificati, ricambi originali e occasioni imperdibili direttamente dal nostro magazzino.
          </p>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 md:px-6 py-12">
        
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-lg shadow-sm border border-neutral-200">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Cerca per nome o categoria..." 
              className="pl-10 bg-neutral-50 border-neutral-300 focus-visible:ring-red-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Package className="h-4 w-4" />
            <span>{filteredProducts.length} prodotti trovati</span>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden border-neutral-200 hover:shadow-xl transition-all duration-300 bg-white">
              <div className="relative h-48 bg-gray-100 overflow-hidden">
                {product.offer && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge className="bg-red-600 hover:bg-red-700 text-white gap-1">
                      <Tag className="h-3 w-3" /> OFFERTA
                    </Badge>
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-red-600 font-bold uppercase tracking-wider mb-1">{product.category}</p>
                    <CardTitle className="text-lg font-bold text-neutral-900 leading-tight">{product.name}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pb-2">
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-bold text-neutral-900">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  {product.availability === "Disponibile" && <CheckCircle className="h-4 w-4 text-green-600" />}
                  {product.availability === "Pochi pezzi" && <AlertCircle className="h-4 w-4 text-yellow-600" />}
                  {product.availability === "Su ordinazione" && <Clock className="h-4 w-4 text-blue-600" />}
                  <span className={
                    product.availability === "Disponibile" ? "text-green-700 font-medium" :
                    product.availability === "Pochi pezzi" ? "text-yellow-700 font-medium" :
                    "text-blue-700 font-medium"
                  }>{product.availability}</span>
                </div>
              </CardContent>

              <CardFooter className="pt-4 border-t border-neutral-100">
                <Button className="w-full bg-neutral-900 hover:bg-red-600 text-white transition-colors">
                  <ShoppingCart className="mr-2 h-4 w-4" /> Richiedi Info
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900">Nessun prodotto trovato</h3>
            <p className="text-gray-500">Prova a cercare con un termine diverso.</p>
          </div>
        )}

      </main>
      <Footer />
    </div>
  );
}

import { Clock } from "lucide-react";
