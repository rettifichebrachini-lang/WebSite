import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Send, ChevronDown, ChevronUp } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const formSchema = z.object({
  name: z.string().min(2, "Nome troppo corto"),
  email: z.string().email("Email non valida"),
  phone: z.string().min(5, "Numero di telefono richiesto"),
  message: z.string().min(10, "Messaggio troppo corto"),
});

export function Contact() {
  const { toast } = useToast();
  const [isMapOpen, setIsMapOpen] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Messaggio Inviato",
      description: "Grazie per averci contattato. Ti risponderemo al più presto.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-neutral-100 relative overflow-hidden">
      {/* Background Texture - lighter now */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-neutral-900 font-bold text-4xl mb-4">CONTATTACI</h2>
              <div className="w-24 h-1 bg-[#D32F2F] mb-6" />
              <p className="text-neutral-600 text-lg">
                Hai bisogno di un preventivo o di informazioni tecniche? 
                Compila il modulo o vieni a trovarci in officina.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="border-l-4 border-l-[#D32F2F] overflow-hidden bg-white shadow-sm border-t-0 border-r-0 border-b-0">
                <Collapsible open={isMapOpen} onOpenChange={setIsMapOpen}>
                  <CardContent className="p-0">
                    <div className="p-6 flex items-start justify-between space-x-4">
                      <div className="flex items-start space-x-4">
                        <MapPin className="h-6 w-6 text-[#D32F2F] mt-1" />
                        <div>
                          <h3 className="font-bold text-lg text-neutral-900">Dove Siamo</h3>
                          <p className="text-neutral-600">Via dell'Artigianato, 45<br />Zona Industriale, 00100 Roma (RM)</p>
                        </div>
                      </div>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100">
                          {isMapOpen ? "Chiudi Mappa" : "Vedi Mappa"}
                          {isMapOpen ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
                        </Button>
                      </CollapsibleTrigger>
                    </div>
                    
                    {/* Google Maps Embed - Collapsible */}
                    <CollapsibleContent className="animate-slide-down">
                      <div className="w-full h-[300px] bg-neutral-100 relative border-t border-neutral-200">
                        <iframe 
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d190029.0177281512!2d12.395914939965266!3d41.909985979043585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6196f9928ebb%3A0xb90f770693656e38!2sRoma%20RM!5e0!3m2!1sit!2sit!4v1710930000000!5m2!1sit!2sit" 
                          width="100%" 
                          height="100%" 
                          style={{ border: 0 }} 
                          allowFullScreen 
                          loading="lazy" 
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Google Maps Location"
                        ></iframe>
                      </div>
                    </CollapsibleContent>
                  </CardContent>
                </Collapsible>
              </Card>

              <Card className="border-l-4 border-l-[#D32F2F] bg-white shadow-sm border-t-0 border-r-0 border-b-0">
                <CardContent className="p-6 flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-[#D32F2F] mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900">Telefono & WhatsApp</h3>
                    <p className="text-neutral-600">+39 06 12345678</p>
                    <p className="text-sm mt-1 text-green-600 font-medium">Disponibile su WhatsApp</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-[#D32F2F] bg-white shadow-sm border-t-0 border-r-0 border-b-0">
                <CardContent className="p-6 flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-[#D32F2F] mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900">Email</h3>
                    <p className="text-neutral-600">info@rettifichebrachini.it</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-[#D32F2F] bg-white shadow-sm border-t-0 border-r-0 border-b-0">
                <CardContent className="p-6 flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-[#D32F2F] mt-1" />
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900">Orari di Apertura</h3>
                    <p className="text-neutral-600">Lun - Ven: 08:30 - 13:00 / 14:30 - 18:00</p>
                    <p className="text-neutral-600">Sabato: Su appuntamento</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-xl p-8 border border-neutral-200">
            <h3 className="text-2xl font-bold text-neutral-900 mb-6">Inviaci un Messaggio</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-700">Nome e Cognome</FormLabel>
                      <FormControl>
                        <Input placeholder="Mario Rossi" {...field} className="bg-neutral-50 border-neutral-300 text-neutral-900 focus-visible:ring-[#D32F2F]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neutral-700">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="mario@email.com" {...field} className="bg-neutral-50 border-neutral-300 text-neutral-900 focus-visible:ring-[#D32F2F]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-neutral-700">Telefono</FormLabel>
                        <FormControl>
                          <Input placeholder="+39 333..." {...field} className="bg-neutral-50 border-neutral-300 text-neutral-900 focus-visible:ring-[#D32F2F]" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-700">Messaggio</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Descrivi la tua richiesta..." 
                          className="min-h-[120px] bg-neutral-50 border-neutral-300 text-neutral-900 focus-visible:ring-[#D32F2F]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 text-lg font-bold bg-[#D32F2F] hover:bg-[#B71C1C] text-white border-none">
                  <Send className="mr-2 h-4 w-4" /> Invia Richiesta
                </Button>
              </form>
            </Form>
          </div>

        </div>
      </div>
    </section>
  );
}
