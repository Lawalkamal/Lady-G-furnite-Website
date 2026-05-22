import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Gem,
  Hand,
  Truck,
  Wallet,
  Palette,
  ShieldCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "We source only the highest-quality fabrics, woods, and materials from trusted suppliers worldwide.",
    color: "bg-terracotta/10 text-terracotta",
  },
  {
    icon: Hand,
    title: "Handmade Craftsmanship",
    description:
      "Every piece is meticulously handcrafted by our skilled artisans with decades of combined experience.",
    color: "bg-warm-wood/10 text-warm-wood",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description:
      "We deliver and install your furniture anywhere in Nigeria, from Lagos to Abuja and beyond.",
    color: "bg-terracotta/10 text-terracotta",
  },
  {
    icon: Wallet,
    title: "Affordable Luxury",
    description:
      "Premium quality furniture at competitive prices. Luxury doesn't have to break the bank.",
    color: "bg-warm-wood/10 text-warm-wood",
  },
  {
    icon: Palette,
    title: "Custom Designs",
    description:
      "Your vision, our expertise. We create bespoke furniture tailored to your unique style and space.",
    color: "bg-terracotta/10 text-terracotta",
  },
  {
    icon: ShieldCheck,
    title: "Durable Finishing",
    description:
      "Our furniture is built to last with protective finishes and reinforced construction techniques.",
    color: "bg-warm-wood/10 text-warm-wood",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current?.querySelector(".why-header");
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

      const cards = sectionRef.current?.querySelectorAll(".why-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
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
      id="why-us"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-cream relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-dark-wood/5" />
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-terracotta/3 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-warm-wood/3 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="why-header text-center mb-14 lg:mb-20">
          <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-5">
            The LADYG <span className="text-terracotta">Difference</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-warm-wood max-w-2xl mx-auto leading-relaxed">
            We go above and beyond to deliver furniture that exceeds your
            expectations. Here's why Nigerian homeowners trust us.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="why-card group bg-white rounded-2xl p-6 sm:p-8 shadow-soft hover:shadow-card transition-all duration-500 border border-transparent hover:border-terracotta/10"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl sm:text-2xl text-dark-wood mb-3 group-hover:text-terracotta transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-warm-wood leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 lg:mt-20 text-center">
          <p className="font-sans text-warm-wood mb-5">
            Ready to transform your space?
          </p>
          <button
            onClick={() => {
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-terracotta text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-dark-wood transition-colors duration-300"
          >
            Start Your Project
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
          </button>
        </div>
      </div>
    </section>
  );
}
