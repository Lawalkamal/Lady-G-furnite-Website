import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sofa,
  Armchair,
  Bed,
  Paintbrush,
  LayoutGrid,
  Building2,
  Check,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Sofa,
    title: "Sofa Upholstery",
    shortDesc: "Transform your sofas with premium fabrics and expert craftsmanship.",
    fullDesc: "Our sofa upholstery service breathes new life into your seating. Whether you need a complete reupholstering or a custom-built sofa from scratch, our artisans work with premium fabrics including Italian velvet, genuine leather, and high-performance linens to create pieces that are both beautiful and durable.",
    features: ["Complete reupholstering", "Custom sofa builds", "Fabric selection consultation", "Foam replacement & upgrades", "Structural repairs", "Stain-resistant treatments"],
    image: "/images/portfolio-5.jpg",
    price: "From ₦150,000",
  },
  {
    icon: Armchair,
    title: "Custom Chairs",
    shortDesc: "Bespoke chairs designed to your exact specifications.",
    fullDesc: "From dining chairs to accent armchairs, we create custom seating that perfectly matches your style and space. Each chair is built with solid hardwood frames and upholstered in your choice of fabric or leather, ensuring both comfort and longevity.",
    features: ["Dining chairs", "Accent armchairs", "Office chairs", "Outdoor seating", "Ergonomic design options", "Custom wood finishes"],
    image: "/images/portfolio-1.jpg",
    price: "From ₦75,000",
  },
  {
    icon: Bed,
    title: "Bed Frames",
    shortDesc: "Elegant bed frames and headboards crafted for comfort.",
    fullDesc: "Create the bedroom of your dreams with our custom bed frames and upholstered headboards. Available in all standard sizes and custom dimensions, our beds combine sturdy construction with luxurious finishes for the perfect night's sleep.",
    features: ["King, Queen & custom sizes", "Upholstered headboards", "Storage bed options", "Platform & canopy styles", "Matching side tables", "Premium mattress support"],
    image: "/images/portfolio-2.jpg",
    price: "From ₦200,000",
  },
  {
    icon: Paintbrush,
    title: "Furniture Restoration",
    shortDesc: "Breathe new life into antique and worn furniture.",
    fullDesc: "Don't discard your beloved furniture — restore it. Our restoration experts carefully repair, refinish, and reupholster antique and worn pieces, preserving their character while enhancing their beauty and functionality for years to come.",
    features: ["Wood refinishing", "Upholstery replacement", "Structural repairs", "Antique restoration", "Color matching", "Protective finishing"],
    image: "/images/portfolio-3.jpg",
    price: "From ₦50,000",
  },
  {
    icon: LayoutGrid,
    title: "Interior Furniture Design",
    shortDesc: "Complete interior furniture solutions for your space.",
    fullDesc: "Our interior furniture design service provides end-to-end solutions for your home or office. We work closely with you to understand your vision, then create a cohesive furniture plan that maximizes both aesthetics and functionality.",
    features: ["Space planning", "Concept development", "3D visualization", "Custom furniture design", "Complete room packages", "Installation & styling"],
    image: "/images/portfolio-7.jpg",
    price: "Custom Quote",
  },
  {
    icon: Building2,
    title: "Office Furniture",
    shortDesc: "Premium office furniture combining style and function.",
    fullDesc: "Elevate your workspace with our executive office furniture collection. From ergonomic desks to conference tables and executive seating, we create professional environments that inspire productivity and impress clients.",
    features: ["Executive desks", "Conference tables", "Ergonomic seating", "Reception furniture", "Storage solutions", "Cable management"],
    image: "/images/portfolio-4.jpg",
    price: "From ₦100,000",
  },
];

export default function ServicesPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeUps = sectionRef.current?.querySelectorAll(".fade-up");
      if (fadeUps) {
        fadeUps.forEach((el) => {
          gsap.fromTo(el, { y: 40, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* ===== PAGE HERO ===== */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-dark-wood overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up max-w-3xl">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Our Services</span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight mb-6">
              Expert Furniture <span className="text-terracotta">Services</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-cream/60 leading-relaxed">
              From custom upholstery to complete interior solutions, we offer comprehensive furniture services tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* ===== SERVICES LIST ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12 lg:space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`fade-up grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Image */}
                <div className={`relative rounded-2xl overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-cream/90 backdrop-blur-sm flex items-center justify-center shadow-soft">
                    <service.icon className="w-6 h-6 text-terracotta" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-terracotta text-cream px-4 py-2 rounded-lg font-sans text-sm font-semibold">
                    {service.price}
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-dark-wood mb-4">{service.title}</h2>
                  <p className="font-sans text-base text-warm-wood leading-relaxed mb-5">{service.fullDesc}</p>

                  {/* Features */}
                  <div className="grid sm:grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-terracotta" />
                        </div>
                        <span className="font-sans text-sm text-dark-wood">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 bg-terracotta text-cream px-6 py-3 rounded-lg font-sans text-sm font-semibold hover:bg-dark-wood transition-colors"
                    >
                      Request Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href="https://wa.me/2348012345678"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-dark-wood text-white px-6 py-3 rounded-lg font-sans text-sm font-medium hover:bg-dark-wood/90 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl text-cream leading-tight mb-5">
              Need a <span className="text-terracotta">Custom</span> Solution?
            </h2>
            <p className="font-sans text-base text-cream/60 leading-relaxed mb-8">
              We specialize in bespoke furniture projects. Tell us about your vision and we'll bring it to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-terracotta text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-cream hover:text-dark-wood transition-all duration-300"
            >
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
