import HeroCanvasName from "@/components/sections/hero/HeroCanvasName";
import MetricsPhotoHold from "@/components/sections/metrics/MetricsPhotoHold";
import ServicesCanvasBoard from "@/components/sections/features/ServicesCanvasBoard";
import PricingFolderTabs from "@/components/sections/pricing/PricingFolderTabs";
import TiltedQuotePair from "@/components/showcase/TiltedQuotePair";
import FaqCommentThreads from "@/components/sections/faq/FaqCommentThreads";
import ContactFramedWindow from "@/components/sections/contact/ContactFramedWindow";
import LoaderTypingBubble from "@/components/loaders/LoaderTypingBubble";

export default function HomePage() {
  return (
    <>
      <LoaderTypingBubble
        word="Frisbee Mágico 🎄"
      />

      <div id="hero" data-webild-section="HeroCanvasName" data-webild-section-id="HeroCanvasName-1" data-section="hero" data-scene>
        <HeroCanvasName
          note="Regalo Navidad"
          title="Frisbee Mágico"
          notes={[
            "Oferta de Navidad $24.990",
            "Transformable pelota a frisbee"
          ]}
          status="Envíos a todo Chile y latam "
          description="Pelota transformable 2 en 1 para tu perro. Úsala siempre con supervisión."
          primaryButton={{
            text: "Ver ofertas",
            href: "#pricing"
          }}
          tags={[
            "Santiago, Chile",
            "Desde $24.990"
          ]}
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-european-woman-with-blonde-curly-hair-poses-with-pug-dog-being-glad-pet-owner-poses-making-memorable-photo-dressed-pink-casual-t-shirt-isolated-beige-background_273609-60879.jpg?_wi=1",
              imageAlt: "woman holding pug dog"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-smiling-handsome-european-man-with-his-dog-cafe-guy-pets-his-golden_1258-245412.jpg",
              imageAlt: "man petting golden retriever"
            }
          ]}
          timeZone="America/Santiago"
          introDelay={1.6}
        />
      </div>

      <div id="testimonial" data-webild-section="TiltedQuotePair" data-webild-section-id="TiltedQuotePair-1" data-section="testimonial">
        <TiltedQuotePair
          note="Problemáticas que soluciona"
          title="Problemas que resuelve"
          description="Descubre cómo Frisbee Mágico soluciona el aburrimiento, sobrepeso y estrés de tu mascota."
          tone="accent"
          items={[
            {
              title: "1. Sobrepeso por sedentarismo",
              text: "La falta de actividad física causa sobrepeso y aletargamiento. Frisbee Mágico motiva carreras intensas y saltos, quemando calorías y manteniendo el peso ideal de tu perro.",
              meta: "Solución: Ejercicio activo y control de peso",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796691719359-vpxgiavb.jpg?_wi=2",
              imageAlt: "Perro descansando en su cama por sedentarismo"
            },
            {
              title: "2. Hiperactividad y exceso de energía",
              text: "Sin un juego estimulante acumulan energía e inquietud. Su mecanismo 2 en 1 (pelota y disco volador) mantiene su mente alerta y canaliza su fuerza de forma saludable.",
              meta: "Solución: Liberación sana de energía",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796692146471-85nwqkic.jpg?_wi=2",
              imageAlt: "Perro jugando con hiperactividad y liberando energía"
            },
            {
              title: "3. Soledad y aburrimiento en casa",
              text: "Quedarse solo durante el día provoca aburrimiento y tristeza. Su diseño dinámico despierta el instinto de juego autónomo e interactivo para mantenerse entretenido.",
              meta: "Solución: Entretenimiento constante",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796693150506-t4ljpbj6.jpg?_wi=2",
              imageAlt: "Perro en casa combate la soledad y aburrimiento con juego"
            },
            {
              title: "4. Conducta destructiva y destrozos",
              text: "Morder muebles, ropa o calzado surge por estrés y aburrimiento. Este juguete de plástico ABS suave y flexible redirige la mordida hacia un objeto seguro.",
              meta: "Solución: Protección del hogar y mordida segura",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796693487632-phyzefuu.jpg?_wi=2",
              imageAlt: "Perro evitando conducta destructiva jugando de forma segura"
            },
            {
              title: "5. Falta de estimulación mental",
              text: "Los juguetes comunes pierden el interés rápidamente. Al transformarse en pleno vuelo de disco a pelota saltarina, agudiza los reflejos y coordinación de tu mascota.",
              meta: "Solución: Reflejos y agilidad mental",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796757514154-6te4jwoz.jpg?_wi=2",
              imageAlt: "Perro ejercitando la mente y reflejos"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoHold" data-webild-section-id="MetricsPhotoHold-1" data-section="metrics">
        <MetricsPhotoHold
          note="Salud y diversión"
          title="Diversión y salud"
          imageSrc="https://img.b2bpic.net/free-photo/lateral-view-funny-dog-looking-bone_23-2148366844.jpg?_wi=1"
          imageAlt="dog lying down with ball toy"
          items={[
            {
              value: "99",
              suffix: "%",
              label: "Juego activo"
            },
            {
              value: 97,
              suffix: "%",
              label: "Menos estrés"
            },
            {
              value: 17,
              suffix: "cm",
              label: "Pelota compacta"
            },
            {
              value: 23,
              suffix: "cm",
              label: "Disco volador"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesCanvasBoard" data-webild-section-id="ServicesCanvasBoard-1" data-section="services">
        <ServicesCanvasBoard
          note="Beneficios"
          title="Mecanismo mágico"
          items={[
            {
              title: "1. PRESIONA",
              description: "Presiona el centro hacia abajo para aplanar la pelota y formar el disco.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796681142406-tx9h71q7.png",
              imageAlt: "Pelota Frisbee Mágica - Presiona el centro",
              tags: [
                "Plástico ABS suave",
                "Resorte interno",
                "Forma de disco"
              ],
              href: "#pricing",
              linkText: "Ver ofertas"
            },
            {
              title: "2. LANZA",
              description: "Lánzala lejos. El aire la mantiene plana mientras vuela a gran velocidad.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796682065696-jj6oa8y7.jpg?_wi=1",
              imageAlt: "Pelota Frisbee Mágica - Lanza",
              tags: [
                "Disco 23 cm",
                "Vuelo estable",
                "Uso supervisado"
              ],
              href: "#pricing",
              linkText: "Ver ofertas"
            },
            {
              title: "3. ATRAPA",
              description: "En pleno vuelo, el resorte la vuelve a transformar en pelota saltarina.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796688913660-k0qjkbhp.jpg?_wi=1",
              imageAlt: "Perro jugando con la pelota azul de juguete",
              tags: [
                "Pelota 17 cm",
                "Azul y amarillo",
                "Diversión total"
              ],
              href: "#pricing",
              linkText: "Ver ofertas"
            }
          ]}
          linkText="Comprar ahora"
        />
      </div>

      <div id="pricing" data-webild-section="PricingFolderTabs" data-webild-section-id="PricingFolderTabs-1" data-section="pricing">
        <PricingFolderTabs
          note="Oferta de Navidad"
          title="Elige tu pack"
          items={[
            {
              label: "1 Unidad",
              title: "1 Frisbee Mágico",
              price: "$24.990",
              period: "CLP",
              description: "Precio normal $29.990",
              features: [
                "Azul con amarillo",
                "Envío: [$3.000CLP]",
                "Pago seguro"
              ],
              button: {
                text: "Comprar 1 unidad",
                href: "#contact?pack=pack1"
              }
            },
            {
              label: "Pack 2",
              title: "2 Frisbees Mágicos",
              price: "$44.990",
              period: "CLP",
              description: "El pack más vendido",
              features: [
                "2 Frisbees Azul/Amarillo",
                "Envío: [GRATIS]",
                "Ahorro inmediato"
              ],
              button: {
                text: "Comprar Pack 2",
                href: "#contact?pack=pack2"
              }
            },
            {
              label: "Pack 3",
              title: "3 Frisbees Mágicos",
              price: "$59.990",
              period: "CLP",
              description: "El mayor descuento",
              features: [
                "3 Frisbees Azul/Amarillo",
                "Envío: [1.000CLP]",
                "Máximo ahorro"
              ],
              button: {
                text: "Comprar Pack 3",
                href: "#contact?pack=pack3"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCommentThreads" data-webild-section-id="FaqCommentThreads-1" data-section="faq">
        <FaqCommentThreads
          title="Antes de comprar"
          avatarSrc="https://img.b2bpic.net/free-photo/side-view-smiling-young-man-having-fun-with-his-dog-garden_23-2147902075.jpg"
          avatarAlt="Side view of a smiling young man having fun with his dog in garden"
          items={[
            {
              title: "¿Es resistente para cualquier perro?",
              description: "Está fabricado en plástico ABS suave y flexible con resorte interno. Úsala siempre con supervisión.",
              reactions: 5
            },
            {
              title: "¿Cuáles son las medidas del juguete?",
              description: "Mide aproximadamente 17 cm de diámetro como pelota y 23 cm como disco frisbee.",
              reactions: 3
            },
            {
              title: "¿Cuánto tarda el envío y entrega?",
              description: "El tiempo estimado de despacho y entrega es de 3 a 7 días hábiles  a todo Chile y Latinoamérica ",
              reactions: 4
            },
            {
              title: "¿Qué garantía tiene mi compra?",
              description: "Garantía [30 días]. Contamos con pago seguro y número de seguimiento para tu tranquilidad. Garantía de devolución del dinero o cambio de producto en caso de descontento o producto mal hecho ",
              reactions: 2
            },
            {
              title: "¿Cómo funciona el sistema 2 en 1?",
              description: "Se aplasta al presionar la superficie, se lanza como disco volador y se transforma en pelota en aire.",
              reactions: 6
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFramedWindow" data-webild-section-id="ContactFramedWindow-1" data-section="contact">
        <ContactFramedWindow
          title="pide tu frisbee mágico "
          submitText="Enviar consulta"
          successText="¡Gracias! Te responderemos muy pronto para coordinar tu despacho."
          caption="Consultas y entregas"
          chip="Navidad"
          images={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796757817565-4t911eyi.jpg",
              imageAlt: "Pelota frisbee mágica azul transformable"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796757817567-soo4d09h.jpg",
              imageAlt: "Perro atrapando el frisbee mágico en el aire"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796757817568-jn0vqegc.jpg",
              imageAlt: "Entrega a domicilio del paquete de frisbee mágico"
            }
          ]}
          nameLabel="Nombre"
          emailLabel="Correo"
          extraLabel="Teléfono"
          messageLabel="Mensaje"
          sendingText="Enviando..."
          errorText="Error al enviar, intenta de nuevo."
        />
      </div>
    </>
  );
}
