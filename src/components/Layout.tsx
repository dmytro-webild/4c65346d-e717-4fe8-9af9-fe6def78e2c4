import { Outlet } from "react-router-dom";
import NavbarTabStrip from "@/components/navbars/NavbarTabStrip";
import FooterRulerIndex from "@/components/sections/footer/FooterRulerIndex";
import MobileStickyBuyBar from "@/components/ui/MobileStickyBuyBar";
import WhatsAppFloatButton from "@/components/ui/WhatsAppFloatButton";
import DiscountBanner from "@/components/ui/DiscountBanner";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground overflow-x-hidden" data-button="default" data-card="default" data-pattern="grid">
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
              name: "Soluciones",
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

      {/* Main Content area with bottom padding on mobile for sticky buy bar */}
      <main className="flex-grow pb-24 lg:pb-0" data-button="default" data-card="default" data-pattern="grid">
        <Outlet />
      </main>

      {/* Floating UI Elements */}
      <DiscountBanner code="NAVIDAD10" discountText="🎁 ¡Descuento de Navidad! Consigue un 10% OFF EXTRA hoy:" />
      <MobileStickyBuyBar price="$44.990 CLP" packName="Pack 2 (Más vendido)" targetHref="#pricing" buttonText="Comprar ahora" />
      <WhatsAppFloatButton phone="[NÚMERO]" message="Hola, quiero info de la pelota frisbee" />

      <footer data-webild-section="Footer" data-section="footer" className="pb-20 lg:pb-0">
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
                  text: "Soluciones",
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
                  text: "Garantía [30 días]",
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
