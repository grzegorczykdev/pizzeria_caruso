import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Armchair, UtensilsCrossed, Landmark } from "lucide-react";
import img01 from "@/assets/01carusso-400x400.png";
import img02 from "@/assets/02carusso-400x400.png";
import img03 from "@/assets/IMG-20240824-WA0005.jpg";

const features = [
  { label: "Salón Interior", icon: Armchair },
  { label: "Salón Comedor", icon: UtensilsCrossed },
  { label: "Salón Principal", icon: Landmark },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">
            Nuestra Historia
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Tradición e Pasión <span className="text-primary">Italiana</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="font-body text-foreground/70 text-lg leading-relaxed mb-6">
              En pleno Puerto de Santa María, Cádiz, encontrarás la Pizzería Caruso. Nuestra cocina casera te ofrece los mejores platos de la gastronomía italiana, para que disfrutes de todo su sabor. En nuestra carta no faltan las pizzas artesanas, las pastas frescas o rellenas, los platos más clásicos o la posibilidad de montar tu pizza al gusto.
            </p>
            <p className="font-body text-foreground/70 text-lg leading-relaxed mb-10 italic">
              Disfruta del verdadero sabor de Italia en Caruso. Un pequeño rincón del sur que te deleitará.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {features.map(({ label, icon: Icon }) => (
                <div key={label} className="text-center group">
                  <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-primary/8 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <p className="font-body text-sm font-medium text-foreground/60">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={img01}
                  alt="Salón interior de Pizzería Caruso"
                  className="w-full h-48 md:h-56 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={img02}
                  alt="Comedor de Pizzería Caruso"
                  className="w-full h-48 md:h-56 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="pt-8">
              <div className="overflow-hidden rounded-2xl h-full">
                <img
                  src={img03}
                  alt="Salón principal de Pizzería Caruso"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
