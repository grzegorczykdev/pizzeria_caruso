import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo_caruso_web-1-300x110.png";

const Navbar = ({ solid = false }: { solid?: boolean }) => {
  const [scrolled, setScrolled] = useState(solid);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(solid || window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const prefix = solid ? "/" : "";

  const links = [
    { label: "Inicio", href: `${prefix}#hero` },
    { label: "Nosotros", href: `${prefix}#about` },
    { label: "Ofertas", href: `${prefix}#offers` },
    { label: "Menú", href: `${prefix}#menu` },
    { label: "Contacto", href: `${prefix}#delivery` },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Caruso Trattoria Pizzería"
            className={`transition-all duration-300 ${scrolled ? "h-10" : "h-12 brightness-0 invert"}`}
          />
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative font-body text-sm font-medium uppercase tracking-wider transition-colors after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full ${
                scrolled
                  ? "text-foreground/70 hover:text-primary"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center">
          <a
            href={`${prefix}#delivery`}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 px-5 py-2.5 rounded-full font-body text-sm font-semibold text-white transition-all hover:shadow-lg"
          >
            <Phone size={14} />
            Pedir ahora
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden p-2 transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-[100] bg-white min-h-screen w-full"
            style={{ backgroundColor: "#ffffff" }}
          >
            <div
              className="flex items-center justify-between px-6 pb-5 border-b border-gray-200"
              style={{ paddingTop: "calc(1.25rem + env(safe-area-inset-top, 0px))" }}
            >
              <Link to="/" onClick={() => setMenuOpen(false)}>
                <img src={logo} alt="Caruso" className="h-10" />
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 -m-2 text-gray-800 hover:text-primary transition-colors"
                aria-label="Cerrar menú"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center gap-8 py-16 px-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="font-body text-xl font-semibold uppercase tracking-wider text-gray-800 hover:text-primary transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="tel:+34956852020"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 px-8 py-3.5 rounded-full font-body font-semibold text-white mt-4"
              >
                <Phone size={16} />
                Llamar ahora
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
