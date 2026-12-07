import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Service = {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  tags?: string[];
  href?: string;
  linkText?: string;
};

export type ServicesCanvasBoardProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Service[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_TOY_PHOTOS = [
  {
    imageSrc: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600",
    imageAlt: "blue and yellow magic frisbee ball toy for dogs",
  },
  {
    imageSrc: "https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&cs=tinysrgb&w=1400&_wi=2",
    imageAlt: "flying frisbee disc toy in mid air for dog",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/attractive-young-woman-colorful-sport-wear-beach_343596-1832.jpg",
    imageAlt: "Attractive young woman in colorful sport wear on beach",
  },
];

const ServicesCanvasBoard = ({
  note = "Beneficios",
  title = "Mecanismo mágico",
  description,
  items = [
    {
      title: "1. PRESIONA",
      description: "Presiona el centro hacia abajo para aplanar la pelota y formar el disco.",
      tags: ["Plástico ABS suave", "Resorte interno", "Forma de disco"],
      href: "#pricing",
      linkText: "Ver ofertas",
    },
    {
      title: "2. LANZA",
      description: "Lánzala lejos. El aire la mantiene plana mientras vuela a gran velocidad.",
      tags: ["Disco 23 cm", "Vuelo estable", "Uso supervisado"],
      href: "#pricing",
      linkText: "Ver ofertas",
    },
    {
      title: "3. ATRAPA",
      description: "En pleno vuelo, el resorte la vuelve a transformar en pelota saltarina.",
      tags: ["Pelota 17 cm", "Azul y amarillo", "Diversión total"],
      href: "#pricing",
      linkText: "Ver ofertas",
    },
  ],
  linkText = "Comprar ahora",
  ariaLabel,
  className,
}: ServicesCanvasBoardProps) => {
  const sliderItems: SpatialCardItem[] = items.map((item, index) => {
    const fallbackPhoto = DEFAULT_TOY_PHOTOS[index % DEFAULT_TOY_PHOTOS.length];
    return {
      title: item.title,
      description: item.description,
      imageSrc: item.imageSrc || fallbackPhoto.imageSrc,
      imageAlt: item.imageAlt || fallbackPhoto.imageAlt,
      tags: item.tags,
      href: item.href,
      linkText: item.linkText || linkText,
    };
  });

  return (
    <section aria-label={ariaLabel ?? title ?? "Beneficios"} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(2rem,4vw,3.5rem)]">
        <NudgeHeader note={note} title={title} description={description} />
        <div className="w-full">
          <SpatialCardSlider
            items={sliderItems}
            prevLabel="Anterior"
            nextLabel="Siguiente"
            ariaLabel={`Carrusel 3D: ${title}`}
            curve={28}
            autoplay={4}
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesCanvasBoard;
