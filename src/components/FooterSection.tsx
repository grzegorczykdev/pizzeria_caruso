import { MapPin, Phone, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo_caruso_web-1-300x110.png";

const legalLinks = [
  { label: "Aviso Legal", to: "/aviso-legal" },
  { label: "Datos Seguros", to: "/datos-seguros" },
  { label: "Política de Privacidad", to: "/politica-de-privacidad" },
  { label: "Política de Cookies", to: "/politica-de-cookies" },
];

const FooterSection = () => {
  return (
    <footer id="contact" className="bg-[#1c1210] text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <img src={logo} alt="Caruso" className="h-12 mb-4 brightness-0 invert" />
            <p className="font-body text-white/50 leading-relaxed">
              El auténtico sabor de Italia en El Puerto de Santa María, Cádiz.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-5">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href="tel:+34956852020" className="font-body text-white/50 hover:text-primary transition-colors">
                  956 85 20 20
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href="tel:+34956850125" className="font-body text-white/50 hover:text-primary transition-colors">
                  956 85 01 25
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <p className="font-body text-white/50">
                  El Puerto de Santa María, Cádiz
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-5">Horario</h4>
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <div className="font-body text-white/50 space-y-1">
                <p className="font-semibold text-white/70">Lunes a Domingo</p>
                <p>13:00 – 17:00</p>
                <p>20:00 – 01:00</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-5">Disposiciones Legales</h4>
            <nav className="space-y-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => window.scrollTo(0, 0)}
                  className="block font-body text-sm text-white/50 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="font-body text-sm text-white/30">
            &copy; {new Date().getFullYear()} Trattoria Pizzería Caruso &middot; El Puerto de Santa María
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
