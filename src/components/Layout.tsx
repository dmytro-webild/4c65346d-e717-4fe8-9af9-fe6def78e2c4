import { Outlet } from "react-router-dom";
import NavbarTabStrip from "@/components/navbars/NavbarTabStrip";
import FooterRulerIndex from "@/components/sections/footer/FooterRulerIndex";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarTabStrip
          brand="Frisbee Mágico"
          navItems={[
            {
              name: "Inicio",
              href: "#hero"
            },
            {
              name: "Beneficios",
              href: "#metrics"
            },
            {
              name: "Cómo funciona",
              href: "#services"
            },
            {
              name: "Ofertas",
              href: "#pricing"
            },
            {
              name: "Opiniones",
              href: "#testimonial"
            },
            {
              name: "Preguntas",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Comprar ahora",
            href: "#pricing"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRulerIndex
          wordmark="Frisbee Mágico"
          columns={[
            {
              title: "Navegación",
              links: [
                {
                  text: "Inicio",
                  href: "#hero"
                },
                {
                  text: "Beneficios",
                  href: "#metrics"
                },
                {
                  text: "Cómo funciona",
                  href: "#services"
                },
                {
                  text: "Packs en oferta",
                  href: "#pricing"
                },
                {
                  text: "Opiniones",
                  href: "#testimonial"
                },
                {
                  text: "Preguntas frecuentes",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Información",
              links: [
                {
                  text: "contacto@frisbeemagico.cl",
                  href: "mailto:contacto@frisbeemagico.cl"
                },
                {
                  text: "Garantía [COMPLETAR]",
                  href: "#faq"
                },
                {
                  text: "Políticas de Privacidad",
                  href: "#"
                },
                {
                  text: "Términos del Servicio",
                  href: "#"
                }
              ]
            }
          ]}
          city="Santiago"
          timeZone="America/Santiago"
          copyright="© 2026 Frisbee Mágico Chile. Todos los derechos reservados."
          backToTop="Volver arriba"
        />
      </footer>
    </div>
  );
}
