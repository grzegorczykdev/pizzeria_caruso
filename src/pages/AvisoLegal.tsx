import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const AvisoLegal = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar solid />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
            Aviso <span className="text-primary">Legal</span>
          </h1>

          <div className="space-y-8 font-body text-foreground/70 text-base leading-relaxed">
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico, a continuación se exponen los datos identificativos de la empresa. TRATTORÍA PIZZERÍA CARUSO es un negocio dedicado al sector hostelería, cuyo domicilio social se halla ubicado en Avda. Micaela Aramburu de Mora 32, El Puerto de Santa María, Cádiz. Con este aviso legal se regula el acceso y el uso, y la relación entre este sitio al cual se puede acceder en la dirección de Internet www.pizzascaruso.com (en adelante website), y los usuarios de www.pizzascaruso.com (en adelante usuarios).
            </p>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Datos Fiscales</h2>
              <div className="bg-secondary rounded-xl p-6 space-y-2">
                <p><span className="font-semibold text-foreground">Razón Social:</span> Trattoría Pizzería Caruso</p>
                <p><span className="font-semibold text-foreground">Responsable del tratamiento:</span> Trattoría Pizzería Caruso</p>
                <p><span className="font-semibold text-foreground">Tel:</span>{" "}
                  <a href="tel:+34956852020" className="text-primary hover:underline">956 85 20 20</a> /{" "}
                  <a href="tel:+34956850125" className="text-primary hover:underline">956 85 01 25</a>
                </p>
                <p><span className="font-semibold text-foreground">E-mail:</span>{" "}
                  <a href="mailto:info@pizzascaruso.com" className="text-primary hover:underline">info@pizzascaruso.com</a>
                </p>
              </div>
            </div>

            <p>
              El objetivo de este sitio Web es facilitar al público en general el conocimiento de las actividades que la empresa realiza y los servicios que presta.
            </p>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Propiedad intelectual de este sitio</h2>
              <p className="mb-4">
                Este Website se reserva el derecho de efectuar, en cualquier momento y sin necesidad de previo aviso, modificaciones y actualizaciones de la información contenida en su web o en la presentación de ésta.
              </p>
              <p>
                La utilización no autorizada de la información contenida en este website, así como la lesión de los derechos de Propiedad, dará lugar a las responsabilidades legalmente establecidas.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Contenido de la Web y enlaces</h2>
              <p className="mb-4">
                Tanto el acceso a este Website como el uso que puedan hacer de la información contenida en el mismo es de exclusiva responsabilidad de los usuarios. El Website no responderá de ninguna consecuencia, daño o perjuicio que pueda derivarse de dicho acceso o uso de la información.
              </p>
              <p className="mb-4">
                Este Website no se hace responsable de los posibles daños que puedan causarse al sistema informático del usuario, ni de los posibles errores de seguridad que se puedan producir o los daños en los ficheros almacenados en el mismo, como consecuencia de la presencia de virus en el ordenador del usuario utilizado para la conexión a los servicios y contenidos del Website, así como de un mal funcionamiento del navegador.
              </p>
              <p>
                El Usuario es, en definitiva, el único responsable del uso que realice de los servicios, contenidos en este website: enlaces (links) e hipertexto incluidos el presente sitio web.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Legislación y jurisdicción aplicables</h2>
              <p>
                Con carácter general, las relaciones con nuestros clientes, que se deriven de la prestación de los servicios contenidos en nuestra web, están sometidas a la legislación y la jurisdicción española. Los usuarios de esta web son conscientes de todo lo expuesto y lo aceptan voluntariamente.
              </p>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default AvisoLegal;
