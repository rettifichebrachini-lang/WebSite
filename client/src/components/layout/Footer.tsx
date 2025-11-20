export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">Rettifiche Brachini</h4>
            <p className="text-sm leading-relaxed max-w-xs">
              Esperienza e precisione al servizio del tuo motore. 
              Tecnologia avanzata per rettifiche e lavorazioni meccaniche di alta qualità.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">Link Rapidi</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Servizi</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contatti</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">Certificazioni</h4>
            <p className="text-sm">
              Azienda certificata ISO 9001 per la gestione della qualità nelle lavorazioni meccaniche.
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Rettifiche Brachini. Tutti i diritti riservati.</p>
          <p className="mt-2 md:mt-0">P.IVA: 12345678901</p>
        </div>
      </div>
    </footer>
  );
}
