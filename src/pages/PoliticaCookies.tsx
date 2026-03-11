import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const cookieTypes = [
  {
    title: "Cookies técnicas",
    text: "Son las cookies más básicas. Permiten al usuario la navegación a través de una página web, plataforma o aplicación y la utilización de las diferentes opciones o servicios que en ella existan como, por ejemplo, controlar el tráfico y la comunicación de datos, identificar la sesión, acceder a partes de acceso restringido, recordar los elementos que integran un pedido, realizar el proceso de compra de un pedido, realizar la solicitud de inscripción o participación en un evento, utilizar elementos de seguridad durante la navegación, almacenar contenidos para la difusión de videos o sonido o compartir contenidos a través de redes sociales.",
  },
  {
    title: "Cookies de personalización",
    text: "Son aquéllas que permiten al usuario acceder al servicio con algunas características de carácter general predefinidas en función de una serie de criterios en el terminal del usuario como por ejemplo serían el idioma, el tipo de navegador a través del cual accede al servicio, la configuración regional desde donde accede al servicio, etc.",
  },
  {
    title: "Cookies de análisis",
    text: "Son aquéllas que permiten al responsable de las mismas, el seguimiento y análisis del comportamiento de los usuarios de los sitios web a los que están vinculadas. La información recogida mediante este tipo de cookies se utiliza en la medición de la actividad de los sitios web, aplicación o plataforma y para la elaboración de perfiles de navegación de los usuarios de dichos sitios, aplicaciones y plataformas, con el fin de introducir mejoras en función del análisis de los datos de uso que hacen los usuarios del servicio.",
  },
  {
    title: "Cookies publicitarias",
    text: "Son aquéllas que permiten la gestión, de la forma más eficaz posible, de los espacios publicitarios que, en su caso, el responsable haya incluido en una página web, aplicación o plataforma desde la que presta el servicio solicitado en base a criterios como el contenido editado o la frecuencia en la que se muestran los anuncios.",
  },
  {
    title: "Cookies de publicidad comportamental",
    text: "Son aquéllas que permiten la gestión, de la forma más eficaz posible, de los espacios publicitarios que, en su caso, el responsable haya incluido en una página web, aplicación o plataforma desde la que presta el servicio solicitado. Estas cookies almacenan información del comportamiento de los usuarios obtenida a través de la observación continuada de sus hábitos de navegación, lo que permite desarrollar un perfil específico para mostrar publicidad en función del mismo.",
  },
];

const browserLinks = [
  { name: "Internet Explorer", url: "http://windows.microsoft.com/es-xl/internet-explorer/delete-manage-cookies#ie=ie-10" },
  { name: "Firefox", url: "http://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-que-los-sitios-we" },
  { name: "Chrome", url: "https://support.google.com/chrome/answer/95647?hl=es" },
  { name: "Safari", url: "https://www.apple.com/legal/privacy/es/cookies" },
];

const PoliticaCookies = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar solid />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
            Política de <span className="text-primary">Cookies</span>
          </h1>

          <div className="space-y-8 font-body text-foreground/70 text-base leading-relaxed">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Qué son las cookies y para qué las usamos?</h2>
              <p className="mb-4">
                Una cookie o galleta informática es un pequeño archivo de información que se guarda en su navegador cada vez que visita nuestra página web.
              </p>
              <p className="mb-4">
                La utilidad de las cookies es guardar el historial de su actividad en nuestra página web, de manera que, cuando la visite nuevamente, ésta pueda identificarle y configurar el contenido de la misma en base a sus hábitos de navegación, identidad y preferencias.
              </p>
              <p>
                Una cookie es inofensiva, no contiene código malicioso o malintencionado (ej. virus, troyanos, gusanos, etc.) que pueda dañar su terminal (ordenador, smartphone, tableta, etc.), pero sí tiene cierto impacto sobre su derecho a la protección de sus datos, pues recoge determinada información concerniente a su persona (hábitos de navegación, identidad, preferencias, etc.).
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Qué información guarda una cookie?</h2>
              <p>
                Las cookies no suelen recoger categorías especiales de datos personales (datos sensibles). Los datos que guardan son de carácter técnico, preferencias personales, personalización de contenidos, etc.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Qué tipo de cookies existen?</h2>
              <p className="mb-4">Con carácter general, existen cinco tipos de cookies:</p>
              <div className="space-y-3">
                {cookieTypes.map((c, i) => (
                  <div key={i} className="bg-secondary rounded-xl p-5">
                    <h3 className="font-heading text-base font-bold text-foreground mb-2">
                      <span className="text-primary mr-2">{i + 1}.</span>
                      {c.title}
                    </h3>
                    <p className="text-sm">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Qué son las cookies propias y las de terceros?</h2>
              <div className="space-y-3">
                <div className="bg-secondary rounded-xl p-5">
                  <h3 className="font-heading text-base font-bold text-foreground mb-2">Cookies propias</h3>
                  <p className="text-sm">Las cookies propias son aquellas que se generan y gestionan por el propio responsable que presta el servicio solicitado por el usuario.</p>
                </div>
                <div className="bg-secondary rounded-xl p-5">
                  <h3 className="font-heading text-base font-bold text-foreground mb-2">Cookies de terceros</h3>
                  <p className="text-sm">Son aquellas que se generan por otras entidades distintas al propio responsable (servicios o proveedores externos, como por ejemplo Google).</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Qué tipo de cookies guarda nuestra página web?</h2>
              <p>
                Cookies de Análisis correspondientes a Google Analytics, con la finalidad de recopilar datos estadísticos de visita a la web, datos que quedan recopilados en una cuenta particular de Analytics, durante al menos un año, gestionado por el responsable de seguridad de datos de esta web.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">¿Qué puedo hacer con las cookies?</h2>
              <p className="mb-4">
                Las cookies pueden ser borradas, aceptadas o bloqueadas, según desee, para esto sólo debe configurar convenientemente el navegador web.
              </p>
              <p className="mb-6">
                En cualquier momento, puede impedir la instalación de cookies (bloqueo) en su equipo mediante la opción correspondiente de su navegador, pero en dicho caso no podremos asegurarle el correcto funcionamiento de las distintas funcionalidades de nuestra página web.
              </p>
              <p className="mb-4 font-semibold text-foreground">
                Gestión y bloqueo de cookies según navegador:
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {browserLinks.map((b) => (
                  <a
                    key={b.name}
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-secondary rounded-xl p-4 hover:bg-primary/10 transition-colors group"
                  >
                    <span className="font-semibold text-foreground group-hover:text-primary transition-colors">{b.name}</span>
                    <span className="text-primary text-sm ml-auto">&rarr;</span>
                  </a>
                ))}
              </div>
              <p className="mt-6">
                También puede borrar las cookies que tenga guardadas en su navegador acudiendo a las opciones de configuración del mismo.
              </p>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default PoliticaCookies;
