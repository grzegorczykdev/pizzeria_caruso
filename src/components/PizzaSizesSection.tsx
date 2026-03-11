import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { User, Users, UsersRound, Ruler } from "lucide-react";
import pizzaMetroImg from "@/assets/IMG_20190906_132739.jpg";

const sizes = [
  { name: "Normal", desc: "Para 1 comensal", icon: User },
  { name: "Familiar 4", desc: "Aprox. para 2 personas", icon: Users },
  { name: "Familiar 8", desc: "Aprox. para 4 personas", icon: UsersRound },
  { name: "De Metro", desc: "Aprox. para 8 personas", icon: Ruler },
];

const PizzaSizesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="font-heading italic text-primary text-lg mb-1">Pizzas</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              DE <span className="text-primary">METRO</span>
            </h2>
            <p className="font-body text-foreground/70 text-lg leading-relaxed mb-8">
              Nuestras Pizzas se realizan mediante elaboración artesanal en nuestro horno, con ingredientes de primera calidad.
            </p>
            <p className="font-body text-foreground font-semibold text-lg mb-6 uppercase tracking-wide">
              Hacemos cada una de nuestras pizzas en formato:
            </p>

            <div className="space-y-3">
              {sizes.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-4 bg-secondary/60 p-4 rounded-xl group hover:bg-secondary transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 group-hover:bg-primary/15 flex items-center justify-center flex-shrink-0 transition-colors">
                    <s.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-foreground">{s.name}</h4>
                    <p className="font-body text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src={pizzaMetroImg}
                alt="Pizza al metro artesanal de Caruso"
                className="w-full h-[350px] md:h-[480px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-primary text-white rounded-2xl p-4 md:p-5 shadow-lg">
              <p className="font-heading text-3xl md:text-4xl font-bold">1m</p>
              <p className="font-body text-xs md:text-sm text-white/80">de pizza</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PizzaSizesSection;
