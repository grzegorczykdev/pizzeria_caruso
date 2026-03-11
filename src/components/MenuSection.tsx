import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { UtensilsCrossed, Beef, Pizza, ChefHat, IceCream } from "lucide-react";

type SimpleItem = { name: string; price: string; note?: string };
type PizzaItem = {
  name: string;
  ingredients: string;
  normal: string;
  fam4: string;
  fam8: string;
  metro: string;
};

const antipasto: SimpleItem[] = [
  { name: "Ración de patatas fritas", price: "5,00€" },
  { name: "Ración de patatas fritas con queso", price: "8,00€" },
  { name: "Ración de patatas con queso y carne", price: "8,00€" },
  { name: "Ración de patatas con queso y jamón", price: "8,00€" },
  { name: "Ración de patatas con queso y pollo", price: "8,00€" },
  { name: "Ración de provolone – 200 gr", price: "8,00€" },
  { name: "Queso frito con arándanos", price: "8,00€" },
  { name: "Lagrimitas de pollo al curry", price: "8,00€" },
  { name: "Pan de ajo", price: "7,00€" },
  { name: "Ensalada Mixta", price: "7,00€" },
  { name: "Ensalada Mozzarella, Atún ó Tropical", price: "8,00€" },
  { name: "Ensalada Génova", price: "9,00€", note: "piña, salmón, palmito, salsa rosa" },
  { name: "Ensalada de pasta", price: "9,00€" },
];

const pasta: SimpleItem[] = [
  { name: "Fagoti pera", price: "10,00€" },
  { name: "Raviolis", price: "10,00€" },
  { name: "Tagliatelle huevo", price: "9,00€" },
  { name: "Fettuccini", price: "9,00€" },
  { name: "Spaghetti", price: "9,00€" },
  { name: "Fusilla", price: "9,00€" },
  { name: "Maccharoni", price: "9,00€" },
  { name: "Tortellini", price: "9,00€" },
  { name: "Gnocchi", price: "10,00€" },
  { name: "Tagliatelle espinaca", price: "10,00€" },
  { name: "Fagotti", price: "10,00€" },
  { name: "Torteloni", price: "9,00€" },
  { name: "Ravioli espinaca", price: "10,00€" },
  { name: "Canelloni Rossini (de carne)", price: "10,00€", note: "Napolitana/Bechamel" },
  { name: "Canelloni Principe Alberto (de atún)", price: "10,00€", note: "Napolitana/Bechamel" },
  { name: "Lasagna de carne", price: "10,00€", note: "Bolognese/Bechamel" },
  { name: "Parmiggiana", price: "10,00€", note: "Bolognese/Bechamel" },
];

const pastaSauces = "Pesto, Boloñesa, Napolitana, Roquefort, Carbonara, Ajos y gambas, Gorgonzola, 4 Quesos";

const carne: SimpleItem[] = [
  { name: "Al Pomodoro", price: "10,00€", note: "con tomate Pomodoro" },
  { name: "Al Marsala", price: "11,00€", note: "con vino dulce, tomate, Mozzarella y patatas" },
  { name: "En Carroza", price: "11,00€", note: "con tomate, Coñac y Mozzarella" },
  { name: "Escalopines de pollo", price: "11,00€", note: "en salsa de champiñones" },
];

const calzone: SimpleItem[] = [
  { name: "Jamón cocido", price: "7,50€" },
  { name: "Atún con tomate", price: "7,50€" },
  { name: "Roquefort", price: "7,50€" },
  { name: "Anchoas", price: "7,50€" },
  { name: "Pollo", price: "7,50€" },
  { name: "Atún con tomate y pimiento", price: "8,00€" },
  { name: "Jamón cocido y Roquefort", price: "8,00€" },
  { name: "Roquefort y salmón", price: "8,50€" },
];

const pizzas: PizzaItem[] = [
  { name: "DEL CHEF", ingredients: "Salmón, anchoas, roquefort, rodajas tomate", normal: "11,50€", fam4: "17,00€", fam8: "19,00€", metro: "28,00€" },
  { name: "SANTINO", ingredients: "Roquefort, anchoas, carne picada, pimientos verdes", normal: "11,00€", fam4: "17,00€", fam8: "20,50€", metro: "28,50€" },
  { name: "CARBONARA", ingredients: "Bacon, huevo, nata, cebolla", normal: "9,00€", fam4: "16,00€", fam8: "19,00€", metro: "28,00€" },
  { name: "CAPRICHOSA", ingredients: "Champiñones, jamón, alcachofas", normal: "9,00€", fam4: "16,00€", fam8: "19,00€", metro: "28,00€" },
  { name: "ROMINA", ingredients: "Anchoas, ajo", normal: "9,00€", fam4: "14,00€", fam8: "17,00€", metro: "26,50€" },
  { name: "PASCUALINO", ingredients: "Gambas, ajo", normal: "9,00€", fam4: "15,50€", fam8: "18,00€", metro: "26,50€" },
  { name: "DI FRUTTI", ingredients: "Piña, jamón cocido, maíz", normal: "9,00€", fam4: "15,00€", fam8: "19,00€", metro: "28,00€" },
  { name: "BELTRAMI", ingredients: "Champiñones, ajo, jamón cocido, anchoas, alcaparras", normal: "11,00€", fam4: "16,50€", fam8: "21,00€", metro: "29,00€" },
  { name: "NAPOLITANA", ingredients: "Anchoas", normal: "7,75€", fam4: "13,50€", fam8: "17,00€", metro: "24,00€" },
  { name: "DITREVI", ingredients: "Carne picada, cebolla, bacon, pimientos verdes", normal: "11,00€", fam4: "16,00€", fam8: "19,00€", metro: "27,00€" },
  { name: "DI MARE", ingredients: "Gambas, mejillones, atún, anchoas", normal: "12,00€", fam4: "17,00€", fam8: "21,00€", metro: "30,50€" },
  { name: "DIABOLO", ingredients: "Ajo, bacon, alcaparras, pimientos verdes, piquillo", normal: "11,00€", fam4: "17,00€", fam8: "20,50€", metro: "28,50€" },
  { name: "BARBACOA", ingredients: "Bacon, carne, cebolla, salsa barbacoa", normal: "11,75€", fam4: "17,50€", fam8: "21,50€", metro: "29,50€" },
  { name: "4 QUESOS", ingredients: "Mozzarella, Roquefort, Emmental, Parmesano", normal: "8,50€", fam4: "14,50€", fam8: "16,50€", metro: "24,50€" },
  { name: "CARUSO", ingredients: "Cebolla, pimiento, alcachofas, champiñones", normal: "9,00€", fam4: "15,50€", fam8: "17,50€", metro: "25,50€" },
  { name: "ROMANA", ingredients: "Champiñones, anchoas", normal: "9,00€", fam4: "15,50€", fam8: "17,50€", metro: "25,50€" },
  { name: "GENOVA", ingredients: "Jamón cocido, huevo", normal: "9,00€", fam4: "15,50€", fam8: "17,50€", metro: "25,50€" },
  { name: "SICILIANA", ingredients: "Jamón cocido, cebolla, pimiento", normal: "10,75€", fam4: "15,50€", fam8: "19,00€", metro: "28,00€" },
  { name: "4 STAGIONI", ingredients: "Jamón, chorizo, champiñones", normal: "9,75€", fam4: "15,50€", fam8: "19,00€", metro: "28,00€" },
  { name: "BIGOTES", ingredients: "Jamón cocido, chorizo, champiñones, pimiento y cebolla", normal: "11,00€", fam4: "17,00€", fam8: "21,00€", metro: "29,00€" },
  { name: "DANDY", ingredients: "Jamón cocido, chorizo, alcachofas, anchoas, huevo", normal: "11,00€", fam4: "17,00€", fam8: "21,00€", metro: "29,00€" },
  { name: "PUTTANESCA", ingredients: "Carne picada, ajo, pimiento piquillo, alcaparras y cebolla", normal: "11,50€", fam4: "17,00€", fam8: "22,00€", metro: "30,00€" },
];

const postres: SimpleItem[] = [
  { name: "Ben & Jerry's Cookie Dough", price: "7,50€", note: "465ml" },
  { name: "Ben & Jerry's Chocolate Fudge Brownie", price: "7,50€", note: "465ml" },
  { name: "Ben & Jerry's Chunkey Monkey", price: "7,50€", note: "465ml" },
  { name: "Ben & Jerry's Strawberry Cheesecake", price: "7,50€", note: "465ml" },
];

const categories = [
  { id: "antipasto", label: "Antipasto", icon: UtensilsCrossed },
  { id: "pasta", label: "Pasta", icon: ChefHat },
  { id: "carne", label: "Carne", icon: Beef },
  { id: "calzone", label: "Calzone", icon: Pizza },
  { id: "pizzas", label: "Pizzas", icon: Pizza },
  { id: "postres", label: "Postres", icon: IceCream },
];

const SimpleList = ({ items }: { items: SimpleItem[] }) => (
  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1">
    {items.map((item) => (
      <div key={item.name} className="flex justify-between items-baseline py-3 border-b border-border/60 group">
        <div className="pr-4">
          <span className="font-body font-medium text-foreground group-hover:text-primary transition-colors">
            {item.name}
          </span>
          {item.note && (
            <span className="block font-body text-sm text-muted-foreground">{item.note}</span>
          )}
        </div>
        <span className="font-body font-semibold text-primary whitespace-nowrap">{item.price}</span>
      </div>
    ))}
  </div>
);

const PizzaGrid = ({ items }: { items: PizzaItem[] }) => (
  <div>
    <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto] gap-x-4 mb-4 px-4 py-2 bg-primary/5 rounded-xl">
      <span className="font-body text-sm font-semibold text-foreground/60 uppercase tracking-wider">Pizza</span>
      <span className="font-body text-sm font-semibold text-foreground/60 uppercase tracking-wider text-center w-16">Normal</span>
      <span className="font-body text-sm font-semibold text-foreground/60 uppercase tracking-wider text-center w-16">Fam. 4</span>
      <span className="font-body text-sm font-semibold text-foreground/60 uppercase tracking-wider text-center w-16">Fam. 8</span>
      <span className="font-body text-sm font-semibold text-foreground/60 uppercase tracking-wider text-center w-16">Metro</span>
    </div>

    <div className="space-y-0">
      {items.map((p) => (
        <div key={p.name}>
          {/* Desktop row */}
          <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto_auto] gap-x-4 items-center px-4 py-3 border-b border-border/60 group hover:bg-secondary/50 transition-colors rounded-lg">
            <div>
              <span className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors">{p.name}</span>
              <span className="block font-body text-sm text-muted-foreground">{p.ingredients}</span>
            </div>
            <span className="font-body text-sm font-semibold text-primary text-center w-16">{p.normal}</span>
            <span className="font-body text-sm font-semibold text-primary text-center w-16">{p.fam4}</span>
            <span className="font-body text-sm font-semibold text-primary text-center w-16">{p.fam8}</span>
            <span className="font-body text-sm font-semibold text-primary text-center w-16">{p.metro}</span>
          </div>

          {/* Mobile card */}
          <div className="md:hidden border-b border-border/60 py-4">
            <div className="flex justify-between items-start mb-2">
              <span className="font-heading text-base font-bold text-foreground">{p.name}</span>
            </div>
            <p className="font-body text-sm text-muted-foreground mb-3">{p.ingredients}</p>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center bg-secondary/70 rounded-lg py-1.5 px-1">
                <span className="block font-body text-[10px] text-muted-foreground uppercase">Normal</span>
                <span className="font-body text-xs font-semibold text-primary">{p.normal}</span>
              </div>
              <div className="text-center bg-secondary/70 rounded-lg py-1.5 px-1">
                <span className="block font-body text-[10px] text-muted-foreground uppercase">Fam. 4</span>
                <span className="font-body text-xs font-semibold text-primary">{p.fam4}</span>
              </div>
              <div className="text-center bg-secondary/70 rounded-lg py-1.5 px-1">
                <span className="block font-body text-[10px] text-muted-foreground uppercase">Fam. 8</span>
                <span className="font-body text-xs font-semibold text-primary">{p.fam8}</span>
              </div>
              <div className="text-center bg-secondary/70 rounded-lg py-1.5 px-1">
                <span className="block font-body text-[10px] text-muted-foreground uppercase">Metro</span>
                <span className="font-body text-xs font-semibold text-primary">{p.metro}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("pizzas");

  return (
    <section id="menu" className="pt-0 pb-20 md:pb-28 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-body text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">
            Nuestra Carta
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Menú <span className="text-primary">Completo</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
        >
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-full font-body text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-secondary hover:bg-secondary/80 text-foreground/70 hover:text-foreground"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </motion.div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          {activeTab === "antipasto" && (
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                Anti<span className="text-primary">pasto</span>
              </h3>
              <SimpleList items={antipasto} />
            </div>
          )}

          {activeTab === "pasta" && (
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                Salsas y <span className="text-primary">Pasta</span>
              </h3>
              <SimpleList items={pasta} />
              <div className="mt-8 p-5 bg-secondary/70 rounded-xl">
                <p className="font-body text-sm font-semibold text-foreground/70 uppercase tracking-wider mb-2">Salsas disponibles</p>
                <p className="font-body text-foreground/80">{pastaSauces}</p>
              </div>
            </div>
          )}

          {activeTab === "carne" && (
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                <span className="text-primary">Carne</span>
              </h3>
              <SimpleList items={carne} />
            </div>
          )}

          {activeTab === "calzone" && (
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                Pizzas <span className="text-primary">Calzone</span>
              </h3>
              <SimpleList items={calzone} />
              <p className="mt-6 font-body text-sm text-muted-foreground italic">
                Todas con base de pizza, mozzarella y tomate
              </p>
            </div>
          )}

          {activeTab === "pizzas" && (
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                Especialidad <span className="text-primary">Pizzas</span>
              </h3>
              <p className="font-body text-muted-foreground mb-6">
                Todas nuestras pizzas llevan base de mozzarella y tomate. Elige tu tamaño favorito.
              </p>
              <PizzaGrid items={pizzas} />
            </div>
          )}

          {activeTab === "postres" && (
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                <span className="text-primary">Postres</span>
              </h3>
              <SimpleList items={postres} />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
