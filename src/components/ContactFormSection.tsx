import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactFormSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [sent, setSent] = useState(false);
  const [tried, setTried] = useState(false);

  const errors = {
    name: tried && !name.trim() ? "Por favor, introduce tu nombre." : "",
    email: tried && !email.trim()
      ? "Por favor, introduce tu email."
      : tried && !emailRegex.test(email)
        ? "Por favor, introduce un email válido."
        : "",
    message: tried && !message.trim() ? "Por favor, escribe un mensaje." : "",
    consent: tried && !consent ? "Debes aceptar el consentimiento para enviar el formulario." : "",
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);

    if (!name.trim() || !emailRegex.test(email) || !message.trim() || !consent) return;

    // TODO: Reactivar en producción – descomentar para habilitar envío
    // const subject = encodeURIComponent(`Mensaje de ${name} desde la web`);
    // const body = encodeURIComponent(
    //   `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`
    // );
    // window.location.href = `mailto:info@pizzascaruso.com?subject=${subject}&body=${body}`;
    // setSent(true);
  };

  const inputClass = (error: string) =>
    `w-full px-4 py-3 rounded-xl border font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${
      error
        ? "border-red-400 bg-red-50/50 focus:ring-red-200 focus:border-red-400"
        : "border-border bg-secondary/50 focus:ring-primary/30 focus:border-primary"
    }`;

  return (
    <section id="contactform" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="font-body text-primary text-sm uppercase tracking-[0.2em] font-semibold mb-3">
            Escríbenos
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Formulario de <span className="text-primary">Contacto</span>
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          onSubmit={handleSubmit}
          noValidate
          className="max-w-2xl mx-auto space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block font-body text-sm font-medium text-foreground mb-1.5">
                Nombre
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass(errors.name)}
                placeholder="Tu nombre"
              />
              {errors.name && <p className="mt-1.5 font-body text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block font-body text-sm font-medium text-foreground mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass(errors.email)}
                placeholder="tu@email.com"
              />
              {errors.email && <p className="mt-1.5 font-body text-xs text-red-500">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block font-body text-sm font-medium text-foreground mb-1.5">
              Mensaje
            </label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClass(errors.message)} resize-none`}
              placeholder="¿En qué podemos ayudarte?"
            />
            {errors.message && <p className="mt-1.5 font-body text-xs text-red-500">{errors.message}</p>}
          </div>

          <div>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary/30 accent-primary cursor-pointer"
              />
              <span className="font-body text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors">
                Consiento que Pizzería Caruso · El Puerto de Santa María recopile mis datos a través de este formulario.
              </span>
            </label>
            {errors.consent && <p className="mt-1.5 ml-7 font-body text-xs text-red-500">{errors.consent}</p>}
          </div>

          <div>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary/30 accent-primary cursor-pointer"
              />
              <span className="font-body text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors">
                Así mismo, acepto el envío de publicaciones, promociones y/o recursos de mi interés, vía electrónica, postal o por cualquier otro medio. En caso de consentir, podrá revocar dicho consentimiento en:{" "}
                <a href="mailto:info@pizzascaruso.com" className="text-primary hover:underline" onClick={(e) => e.stopPropagation()}>
                  info@pizzascaruso.com
                </a>
              </span>
            </label>
          </div>

          <button
            type="submit"
            className={`flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full font-body font-semibold text-white uppercase tracking-wider transition-all ${
              sent
                ? "bg-green-600"
                : tried && hasErrors
                  ? "bg-primary/40 cursor-not-allowed"
                  : "bg-primary hover:bg-primary/90 hover:shadow-lg"
            }`}
          >
            <Send size={16} />
            {sent ? "¡Mensaje enviado!" : "Enviar mensaje"}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="max-w-2xl mx-auto mt-12 pt-10 border-t border-border"
        >
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            Según la RGPD y normativa española concordante, los datos de carácter personal que nos proporciona cumplimentando este formulario serán tratados por TRATTORÍA PIZZERÍA CARUSO, como Responsable de Tratamiento. La finalidad de la recogida y tratamiento de los datos es prestarle el servicio que nos encomienda, y responder a la mayor brevedad posible a sus preguntas, para lo que estamos legitimados en base a su consentimiento. No realizaremos análisis de perfiles ni cederemos la información salvo por obligación legal. Los datos que nos facilita están ubicados en nuestros archivos y/o servidores. Puede acceder, rectificar, limitar y suprimirlos en{" "}
            <a href="mailto:info@pizzascaruso.com" className="text-primary hover:underline">info@pizzascaruso.com</a>
            . Tiene derecho a presentar una reclamación ante la Agencia Española de Protección de datos en:{" "}
            <a href="https://www.agpd.es" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.agpd.es</a>
            . Mayor información en nuestra{" "}
            <Link to="/politica-de-privacidad" className="text-primary hover:underline">Política de Privacidad</Link>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactFormSection;
