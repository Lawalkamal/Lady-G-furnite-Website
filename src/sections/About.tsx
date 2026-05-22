import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Users, Truck, Palette } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Award,
    title: "Premium Materials",
    description: "We source only the finest fabrics, woods, and leathers for lasting quality.",
  },
  {
    icon: Users,
    title: "Expert Craftsmen",
    description: "Our team of skilled artisans brings decades of combined experience.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "We deliver and install your furniture anywhere in Nigeria.",
  },
  {
    icon: Palette,
    title: "Custom Designs",
    description: "Every piece can be customized to match your unique style and space.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax
      gsap.fromTo(
        imageRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Content fade up
      const items = contentRef.current?.querySelectorAll(".about-item");
      if (items) {
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 75%",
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
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-cream overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/images/about-room.jpg"
                alt="Luxury Nigerian living room interior"
                className="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-dark-wood/10" />
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-terracotta text-cream rounded-2xl p-5 sm:p-6 shadow-card">
              <p className="font-serif text-4xl sm:text-5xl">10+</p>
              <p className="font-sans text-xs sm:text-sm uppercase tracking-wider mt-1 opacity-90">
                Years of
                <br />
                Excellence
              </p>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-terracotta/20 rounded-xl -z-10" />
          </div>

          {/* Content */}
          <div ref={contentRef}>
            <span className="about-item inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
              About Us
            </span>

            <h2 className="about-item font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-6">
              Crafting Luxury Furniture
              <br />
              for <span className="text-terracotta">Modern Nigeria</span>
            </h2>

            <p className="about-item font-sans text-base sm:text-lg text-warm-wood leading-relaxed mb-6">
              LADYG-FURNITURE is a premium Nigerian furniture and upholstery brand
              dedicated to transforming living and working spaces with exceptional
              craftsmanship. Based in Lagos, we blend contemporary design with
              traditional African artistry to create furniture that tells a story.
            </p>

            <p className="about-item font-sans text-base text-warm-wood/80 leading-relaxed mb-8">
              From custom sofas and bed frames to complete interior furniture
              solutions, every piece we create is a testament to our commitment to
              quality, comfort, and timeless elegance. We believe that luxury
              furniture should be accessible to every Nigerian home.
            </p>

            {/* Features grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="about-item group flex gap-4 p-4 rounded-xl bg-white/60 hover:bg-white transition-all duration-300 hover:shadow-soft"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-terracotta/10 flex items-center justify-center group-hover:bg-terracotta transition-colors duration-300">
                    <feature.icon className="w-5 h-5 text-terracotta group-hover:text-cream transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-dark-wood text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="font-sans text-xs text-warm-wood leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
