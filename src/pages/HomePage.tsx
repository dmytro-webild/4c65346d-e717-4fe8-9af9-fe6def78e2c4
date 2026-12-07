import HeroCanvasName from "@/components/sections/hero/HeroCanvasName";
import MetricsPhotoHold from "@/components/sections/metrics/MetricsPhotoHold";
import ServicesCanvasBoard from "@/components/sections/features/ServicesCanvasBoard";
import PricingFolderTabs from "@/components/sections/pricing/PricingFolderTabs";
import TestimonialCommentCards from "@/components/sections/testimonial/TestimonialCommentCards";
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
          status="Envíos a todo Chile"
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

      <div id="metrics" data-webild-section="MetricsPhotoHold" data-webild-section-id="MetricsPhotoHold-1" data-section="metrics">
        <MetricsPhotoHold
          note="Salud y diversión"
          title="Diversión y salud"
          imageSrc="https://img.b2bpic.net/free-photo/lateral-view-funny-dog-looking-bone_23-2148366844.jpg"
          imageAlt="dog lying down with ball toy"
          items={[
            {
              value: "99%",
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
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-european-woman-with-blonde-curly-hair-poses-with-pug-dog-being-glad-pet-owner-poses-making-memorable-photo-dressed-pink-casual-t-shirt-isolated-beige-background_273609-60879.jpg?_wi=2",
              imageAlt: "flying frisbee disc toy for dog in park",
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
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-beautiful-dachshund-dog-with-chewing-toy_23-2149202502.jpg",
              imageAlt: "Close up on beautiful dachshund dog with chewing toy",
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
                "Envío: [COMPLETAR]",
                "Pago seguro"
              ],
              button: {
                text: "Comprar 1 unidad",
                href: "#contact"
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
                "Envío: [COMPLETAR]",
                "Ahorro inmediato"
              ],
              button: {
                text: "Comprar Pack 2",
                href: "#contact"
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
                "Envío: [COMPLETAR]",
                "Máximo ahorro"
              ],
              button: {
                text: "Comprar Pack 3",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCommentCards" data-webild-section-id="TestimonialCommentCards-1" data-section="testimonial">
        <TestimonialCommentCards
          note="Opiniones"
          title="Dueños felices"
          items={[
            {
              quote: "A mi perro le encantó. Pasa horas corriendo tras el frisbee y se entretiene solo. Excelente opción para esta Navidad.",
              name: "Carlos Herrera",
              company: "Santiago",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-young-male-casual-outfit-playing-with-cute-dog-while-sitting-near-lake-boy-wearing-blue-shirt-white-jeans-shorts_1157-50530.jpg",
              imageAlt: "Handsome young male in casual outfit playing with cute dog while sitting near the lake. Boy wearing blue shirt and white jeans shorts",
              count: 5
            },
            {
              quote: "Increíble cómo cambia de forma en pleno vuelo. Mi perrita libera toda su energía y descansa feliz en la tarde.",
              name: "Valeria Romero",
              company: "Viña del Mar",
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-asian-housewife-carries-pedigree-dog-hands-expresses-love-pet-hugs-puppy-wears-casual-jumper-stands-with-furry-shiba-inu-isolated-pink-background_273609-34191.jpg",
              imageAlt: "Pretty Asian housewife carries pedigree dog on hands, expresses love to pet, hugs puppy, wears casual jumper, stands with furry shiba inu, isolated over pink background.",
              count: 5
            },
            {
              quote: "Muy práctico para llevar al parque. Mis muebles quedaron a salvo porque ahora quema su estrés jugando afuera.",
              name: "Diego Morales",
              company: "Concepción",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-owner-sitting-couch-with-dog_23-2150264996.jpg",
              imageAlt: "Side view owner sitting on couch with dog",
              count: 5
            },
            {
              quote: "El mejor regalo de Navidad. El material flexible resiste muy bien y la usamos siempre con supervisión en la plaza.",
              name: "Andrea Navarro",
              company: "Temuco",
              imageSrc: "https://img.b2bpic.net/free-photo/adorable-chihuahua-dog-with-female-owner_23-2149880100.jpg",
              imageAlt: "Adorable chihuahua dog with female owner",
              count: 5
            },
            {
              quote: "Llegó super rápido. A mi perro le fascina la transformación de pelota a frisbee. La lleva a todos lados.",
              name: "Pablo Torres",
              company: "Antofagasta",
              imageSrc: "https://img.b2bpic.net/free-photo/man-playing-with-dog_23-2148518238.jpg",
              imageAlt: "Man playing with dog",
              count: 5
            }
          ]}
          cardLabel="Reseña"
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
          title="Pide tu Frisbee Mágico"
          submitText="Enviar consulta"
          successText="¡Gracias! Te responderemos muy pronto para coordinar tu despacho."
          caption="Consultas y entregas"
          chip="Navidad"
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-shot-huntaway-puppy-grass-with-blue-leash_181624-42203.jpg",
              imageAlt: "High angle shot of a Huntaway puppy on the grass with a blue leash"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/back-view-woman-with-cute-dog_23-2149901499.jpg",
              imageAlt: "Back view woman with cute dog"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cute-bulldog-lifestyle_23-2151765752.jpg",
              imageAlt: "Cute bulldog lifestyle"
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
