import { motion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import pizzaBg from "@/assets/IMG_20190906_132744.jpg";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={pizzaBg}
          alt="Pizza al metro artesanal de Caruso"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a04]/70 via-[#2a1008]/55 to-[#1a0a04]/80" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-body text-white/70 text-sm md:text-base uppercase tracking-[0.3em] mb-4"
        >
          Trattoria &middot; Pizzería
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-wide text-white mb-6 drop-shadow-lg"
        >
          CARUSO
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-24 h-[3px] bg-primary mx-auto mb-6"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg md:text-xl text-white/80 max-w-lg mx-auto mb-12 leading-relaxed"
        >
          Los mejores platos italianos y fantásticas ofertas en pizzas a domicilio en El Puerto de Santa María
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href="tel:+34956852020"
              className="flex items-center gap-3 bg-primary hover:bg-primary/90 px-8 py-4 rounded-full font-body text-lg font-bold text-white transition-all hover:shadow-xl hover:scale-[1.02]"
            >
              <Phone size={20} />
              956 85 20 20
            </a>
            <a
              href="tel:+34956850125"
              className="flex items-center gap-3 bg-primary hover:bg-primary/90 px-8 py-4 rounded-full font-body text-lg font-bold text-white transition-all hover:shadow-xl hover:scale-[1.02]"
            >
              <Phone size={20} />
              956 85 01 25
            </a>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#offers"
              className="border-2 border-white/40 hover:border-white/70 px-8 py-3.5 rounded-full font-body font-semibold text-white uppercase tracking-wider transition-all hover:bg-white/10"
            >
              Ver Ofertas
            </a>
            <a
              href="#menu"
              className="border-2 border-white/40 hover:border-white/70 px-8 py-3.5 rounded-full font-body font-semibold text-white uppercase tracking-wider transition-all hover:bg-white/10"
            >
              Ver Menú
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={32} className="text-white/50" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
