import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, CreditCard, Clock } from "lucide-react";
import portada01 from "@/assets/portada01.jpg";

const features = [
  { icon: Phone, label: "Llámanos al 956 85 20 20" },
  { icon: CreditCard, label: "Pago con tarjeta disponible" },
  { icon: Clock, label: "Ofertas de lunes a jueves" },
];

const DeliverySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="delivery" className="py-20 md:py-28 bg-secondary/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={portada01}
              alt="Nuestro maestro pizzero en acción"
              className="w-full h-[400px] md:h-[500px] object-cover object-[75%_30%] scale-[1.4] hover:scale-[1.45] transition-transform duration-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="font-body text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">
              A Domicilio
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Servicio a <span className="text-primary">Domicilio</span>
            </h2>
            <p className="font-body text-foreground/70 text-lg leading-relaxed mb-4">
              Pide tu Pizza favorita a domicilio y ahora…
            </p>
            <p className="font-heading text-xl md:text-2xl font-bold text-primary mb-10">
              ¡Paga con tarjeta de crédito cómodamente desde casa!
            </p>

            <div className="space-y-5 mb-10">
              {features.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <p className="font-body text-foreground/80 text-lg">{label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+34956852020"
                className="bg-primary hover:bg-primary/90 px-8 py-4 rounded-full font-body font-semibold text-white text-center uppercase tracking-wider transition-all hover:shadow-lg"
              >
                956 85 20 20
              </a>
              <a
                href="tel:+34956850125"
                className="border-2 border-primary/30 hover:border-primary/60 px-8 py-4 rounded-full font-body font-semibold text-primary text-center uppercase tracking-wider transition-all hover:bg-primary/5"
              >
                956 85 01 25
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
