import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sofa,
  Armchair,
  Bed,
  Paintbrush,
  LayoutGrid,
  Building2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Sofa,
    title: "Sofa Upholstery",
    description:
      "Transform your sofas with premium fabrics and expert craftsmanship. From reupholstering to complete custom builds.",
    image: "/images/portfolio-5.jpg",
  },
  {
    icon: Armchair,
    title: "Custom Chairs",
    description:
      "Bespoke chairs designed to your specifications. Dining chairs, accent chairs, office chairs, and more.",
    image: "/images/portfolio-1.jpg",
  },
  {
    icon: Bed,
    title: "Bed Frames",
    description:
      "Elegant bed frames and headboards crafted for comfort and style. King, queen, and custom sizes available.",
    image: "/images/portfolio-2.jpg",
  },
  {
    icon: Paintbrush,
    title: "Furniture Restoration",
    description:
      "Breathe new life into antique and worn furniture. Our restoration experts preserve while enhancing beauty.",
    image: "/images/portfolio-3.jpg",
  },
  {
    icon: LayoutGrid,
    title: "Interior Furniture Design",
    description:
      "Complete interior furniture solutions tailored to your space. From concept to installation.",
    image: "/images/portfolio-7.jpg",
  },
  {
    icon: Building2,
    title: "Office Furniture",
    description:
      "Premium office furniture that combines functionality with elegance. Desks, conference tables, and seating.",
    image: "/images/portfolio-4.jpg",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current?.querySelector(".services-header");
      const cards = sectionRef.current?.querySelectorAll(".service-card");

      if (header) {
        gsap.fromTo(
          header.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: header,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-cream"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="services-header text-center mb-14 lg:mb-20">
          <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-5">
            What We <span className="text-terracotta">Offer</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-warm-wood max-w-2xl mx-auto leading-relaxed">
            From upholstery to complete interior solutions, we provide
            comprehensive furniture services for homes and offices across Nigeria.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-dark-wood/30 transition-opacity duration-300 group-hover:bg-dark-wood/20" />

                {/* Icon badge */}
                <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-cream/90 backdrop-blur-sm flex items-center justify-center shadow-soft">
                  <service.icon className="w-5 h-5 text-terracotta" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-xl sm:text-2xl text-dark-wood mb-2 group-hover:text-terracotta transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-warm-wood leading-relaxed">
                  {service.description}
                </p>

                {/* Link */}
                <div className="mt-4 pt-4 border-t border-warm-wood/10">
                  <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-terracotta group-hover:gap-3 transition-all duration-300">
                    Learn More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
