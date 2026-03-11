import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const DatosSeguros = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar solid />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
            Datos <span className="text-primary">Seguros</span>
          </h1>

          <div className="space-y-8 font-body text-foreground/70 text-base leading-relaxed">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                Información en cumplimiento de la normativa de protección de datos personales
              </h2>
              <p className="mb-4">
                En Europa y en España existen normas de protección de datos pensadas para proteger su información personal de obligado cumplimiento para nuestra entidad.
              </p>
              <p className="mb-4">
                Por ello, es muy importante para nosotros que entienda perfectamente qué vamos a hacer con los datos personales que le pedimos.
              </p>
              <p className="mb-4">
                Así, seremos transparentes y le daremos el control de sus datos, con un lenguaje sencillo y opciones claras que le permitirán decidir qué haremos con su información personal.
              </p>
              <p>
                Por favor, si una vez leída la presente información le queda alguna duda, no dude en preguntarnos. Muchas gracias por su colaboración.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Quiénes somos?</h2>
              <div className="bg-secondary rounded-xl p-6 space-y-2">
                <p><span className="font-semibold text-foreground">Denominación:</span> Trattoría Pizzería Caruso</p>
                <p><span className="font-semibold text-foreground">Responsable del tratamiento de datos:</span> Trattoría Pizzería Caruso</p>
                <p><span className="font-semibold text-foreground">Actividad principal:</span> Hostelería</p>
                <p><span className="font-semibold text-foreground">Dirección:</span> Avda. Micaela Aramburu de Mora 32, El Puerto de Santa María, Cádiz</p>
                <p><span className="font-semibold text-foreground">Teléfono:</span>{" "}
                  <a href="tel:+34956852020" className="text-primary hover:underline">956 85 20 20</a> /{" "}
                  <a href="tel:+34956850125" className="text-primary hover:underline">956 85 01 25</a>
                </p>
                <p><span className="font-semibold text-foreground">E-mail:</span>{" "}
                  <a href="mailto:info@pizzascaruso.com" className="text-primary hover:underline">info@pizzascaruso.com</a>
                </p>
                <p><span className="font-semibold text-foreground">Página web:</span>{" "}
                  <a href="https://www.pizzascaruso.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">www.pizzascaruso.com</a>
                </p>
              </div>
              <p className="mt-4">Estamos a su disposición, no dude en contactar con nosotros.</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Para qué vamos a usar sus datos?</h2>
              <p>
                Con carácter general, sus datos personales serán usados para poder relacionarnos con usted y poder prestarle nuestros servicios. Asimismo, también pueden ser usados para otras actividades, como enviarle publicidad o promocionar nuestras actividades.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Por qué necesitamos usar sus datos?</h2>
              <p>
                Sus datos personales son necesarios para poder relacionarnos con usted y poder prestarle nuestros servicios. En este sentido, pondremos a su disposición una serie de casillas que le permitirán decidir de manera clara y sencilla sobre el uso de su información personal.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Quién va a conocer la información que le pedimos?</h2>
              <p className="mb-4">
                Con carácter general, sólo el personal de nuestra entidad que esté debidamente autorizado podrá tener conocimiento de la información que le pedimos.
              </p>
              <p className="mb-4">
                De igual modo, podrán tener conocimiento de su información personal aquellas entidades que necesiten tener acceso a la misma para que podamos prestarle nuestros servicios. Así por ejemplo, nuestro banco conocerá sus datos si el pago de nuestros servicios se realiza mediante tarjeta o transferencia bancaria.
              </p>
              <p className="mb-4">
                Asimismo, tendrán conocimiento de su información aquellas entidades públicas o privadas a las cuales estemos obligados a facilitar sus datos personales con motivo del cumplimiento de alguna ley. Poniéndole un ejemplo, la Ley Tributaria obliga a facilitar a la Agencia Tributaria determinada información sobre operaciones económicas que superen una determinada cantidad.
              </p>
              <p>
                En el caso de que, al margen de los supuestos comentados, necesitemos dar a conocer su información personal a otras entidades, le solicitaremos previamente su permiso a través de opciones claras que le permitirán decidir a este respecto.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Cómo vamos a proteger sus datos?</h2>
              <p>
                Protegeremos sus datos con medidas de seguridad eficaces en función de los riesgos que conlleve el uso de su información. Para ello, nuestra entidad ha aprobado una Política de Protección de Datos y se realizan controles y auditorías anuales para verificar que sus datos personales están seguros en todo momento.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Enviaremos sus datos a otros países?</h2>
              <p className="mb-4">
                En el mundo hay países que son seguros para sus datos y otros que no lo son tanto. Así por ejemplo, la Unión Europea es un entorno seguro para sus datos. Nuestra política es no enviar su información personal a ningún país que no sea seguro desde el punto de vista de la protección de sus datos.
              </p>
              <p>
                En el caso de que, con motivo de prestarle el servicio, sea imprescindible enviar sus datos a un país que no sea tan seguro como España, siempre le solicitaremos previamente su permiso y aplicaremos medidas de seguridad eficaces que reduzcan los riesgos del envío de su información personal a otro país.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Durante cuánto tiempo vamos a conservar sus datos?</h2>
              <p>
                Conservaremos sus datos durante nuestra relación y mientras nos obliguen las leyes. Una vez finalizados los plazos legales aplicables, procederemos a eliminarlos de forma segura y respetuosa con el medio ambiente.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Cuáles son sus derechos de protección de datos?</h2>
              <p className="mb-4">
                En cualquier momento puede dirigirse a nosotros para saber qué información tenemos sobre usted, rectificarla si fuese incorrecta y eliminarla una vez finalizada nuestra relación, en el caso de que ello sea legalmente posible.
              </p>
              <p className="mb-4">
                También tiene derecho a solicitar el traspaso de su información a otra entidad. Este derecho se llama "portabilidad" y puede ser útil en determinadas situaciones.
              </p>
              <p>
                Para solicitar alguno de estos derechos, deberá realizar una solicitud escrita a nuestra dirección, junto con una fotocopia de su DNI, para poder identificarle. Para saber más sobre sus derechos de protección de datos, puede consultar la página web de la Agencia Española de Protección de Datos (www.agpd.es).
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Puede retirar su consentimiento si cambia de opinión en un momento posterior?</h2>
              <p>
                Usted puede retirar su consentimiento si cambia de opinión sobre el uso de sus datos en cualquier momento. Así por ejemplo, si usted en su día estuvo interesado/a en recibir publicidad de nuestros productos o servicios, pero ya no desea recibir más publicidad, puede hacérnoslo constar a través del formulario de oposición al tratamiento disponible en las oficinas de nuestra entidad.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">En caso de que entienda que sus derechos han sido desatendidos, ¿dónde puede formular una reclamación?</h2>
              <p className="mb-4">
                En caso de que entienda que sus derechos han sido desatendidos por nuestra entidad, puede formular una reclamación en la Agencia Española de Protección de Datos, a través de alguno de los medios siguientes:
              </p>
              <div className="bg-secondary rounded-xl p-6 space-y-2">
                <p><span className="font-semibold text-foreground">Sede electrónica:</span> www.agpd.es</p>
                <p><span className="font-semibold text-foreground">Dirección postal:</span> Agencia Española de Protección de Datos, C/ Jorge Juan 6, 28001 Madrid</p>
                <p><span className="font-semibold text-foreground">Vía telefónica:</span> 901 100 099 / 91 266 35 17</p>
              </div>
              <p className="mt-4">
                Formular una reclamación en la Agencia Española de Protección de Datos no conlleva ningún coste y no es necesaria la asistencia de abogado ni procurador.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Elaboraremos perfiles sobre usted?</h2>
              <p className="mb-4">
                Nuestra política es no elaborar perfiles sobre los usuarios de nuestros servicios.
              </p>
              <p>
                No obstante, pueden existir situaciones en las que, con fines de prestación del servicio, comerciales o de otro tipo, necesitemos elaborar perfiles de información sobre usted. Un ejemplo pudiera ser la utilización de su historial de compras o servicios para poder ofrecerle productos o servicios adaptados a sus gustos o necesidades. En tal caso, aplicaremos medidas de seguridad eficaces que protejan su información en todo momento de personas no autorizadas que pretendan utilizarla en su propio beneficio.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Usaremos sus datos para otros fines?</h2>
              <p>
                Nuestra política es no usar sus datos para otras finalidades distintas a las que le hemos explicado. Si, no obstante, necesitásemos usar sus datos para actividades distintas, siempre le solicitaremos previamente su permiso a través de opciones claras que le permitirán decidir al respecto.
              </p>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default DatosSeguros;
