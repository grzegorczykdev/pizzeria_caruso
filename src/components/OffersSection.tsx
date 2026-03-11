import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Tag } from "lucide-react";

const offers = [
  {
    title: '2 Pizzas "Familiar 4"',
    description: "con 3 ingredientes",
    price: "17",
    badge: "Lunes a Jueves",
    phone: "+34956852020",
  },
  {
    title: 'Pizza "de un Metro"',
    description: "con 3 ingredientes",
    price: "21",
    badge: "Lunes a Jueves",
    phone: "+34956850125",
  },
];

const OffersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="offers" className="py-20 md:py-28 bg-secondary" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">
            Ofertas Especiales
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Ofertas <span className="text-primary">Irresistibles</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative bg-white rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 shadow-card hover:shadow-soft group"
            >
              <div className="flex items-center gap-2 mb-6">
                <Tag size={14} className="text-primary" />
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-primary">
                  {offer.badge}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                {offer.title}
              </h3>
              <p className="font-body text-muted-foreground mb-8">{offer.description}</p>

              <div className="flex items-end justify-between">
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-5xl font-bold text-primary">{offer.price}</span>
                  <span className="font-heading text-2xl font-bold text-primary/70">&euro;</span>
                </div>
                <a
                  href={`tel:${offer.phone}`}
                  className="flex items-center gap-2 bg-primary hover:bg-primary/90 px-5 py-3 rounded-full font-body text-sm font-semibold text-white transition-all hover:shadow-lg"
                >
                  <Phone size={14} />
                  Pedir
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OffersSection;
