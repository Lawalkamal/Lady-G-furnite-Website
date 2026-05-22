import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ChevronDown,
  Sofa,
  Armchair,
  Bed,
  Paintbrush,
  LayoutGrid,
  Building2,
  Star,
  Quote,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const featuredServices = [
  { icon: Sofa, title: "Sofa Upholstery", description: "Transform your sofas with premium fabrics and expert craftsmanship.", image: "/images/portfolio-5.jpg" },
  { icon: Armchair, title: "Custom Chairs", description: "Bespoke chairs designed to your exact specifications.", image: "/images/portfolio-1.jpg" },
  { icon: Bed, title: "Bed Frames", description: "Elegant bed frames and headboards crafted for comfort.", image: "/images/portfolio-2.jpg" },
  { icon: Paintbrush, title: "Restoration", description: "Breathe new life into antique and worn furniture.", image: "/images/portfolio-3.jpg" },
  { icon: LayoutGrid, title: "Interior Design", description: "Complete interior furniture solutions for your space.", image: "/images/portfolio-7.jpg" },
  { icon: Building2, title: "Office Furniture", description: "Premium office furniture combining style and function.", image: "/images/portfolio-4.jpg" },
];

const featuredProjects = [
  { title: "Royal Velvet Sofa", category: "Sofas", image: "/images/sofa-hero.jpg" },
  { title: "Linen Dining Chair", category: "Chairs", image: "/images/portfolio-1.jpg" },
  { title: "Upholstered King Bed", category: "Beds", image: "/images/portfolio-2.jpg" },
  { title: "Living Room Collection", category: "Interior", image: "/images/portfolio-5.jpg" },
];

const testimonials = [
  { id: 1, name: "Amara Okafor", role: "Homeowner, Lagos", avatar: "/images/avatar-1.jpg", text: "LADYG-FURNITURE transformed our living room completely. The custom sofa they crafted is not only beautiful but incredibly comfortable. The quality of craftsmanship is unmatched!", rating: 5 },
  { id: 2, name: "Chinedu Obi", role: "CEO, TechStart Nigeria", avatar: "/images/avatar-2.jpg", text: "We furnished our entire office with LADYG-FURNITURE and the results are stunning. The executive desks and chairs are both elegant and ergonomic.", rating: 5 },
  { id: 3, name: "Ngozi Eze", role: "Interior Designer, Abuja", avatar: "/images/avatar-3.jpg", text: "As an interior designer, I need furniture partners who understand quality and aesthetics. LADYG-FURNITURE consistently delivers pieces that impress my clients.", rating: 5 },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const chairRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero chair entrance
      gsap.fromTo(chairRef.current, { scale: 0.8, opacity: 0, y: 60 }, { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 });

      // Hero text entrance
      const textElements = textRef.current?.querySelectorAll(".hero-text-item");
      if (textElements) {
        gsap.fromTo(textElements, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out", delay: 0.6 });
      }

      // Floating animation
      gsap.to(chairRef.current, { y: -12, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });

      // Fade-up animations
      const fadeUps = contentRef.current?.querySelectorAll(".fade-up");
      if (fadeUps) {
        fadeUps.forEach((el) => {
          gsap.fromTo(el, { y: 40, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          });
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={contentRef}>
      {/* ===== HERO SECTION ===== */}
      <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-cream">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-terracotta/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-warm-wood/5 blur-3xl" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div ref={textRef} className="order-2 lg:order-1 text-center lg:text-left">
              <div className="hero-text-item">
                <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
                  Nigerian Luxury Furniture
                </span>
              </div>
              <h1 className="hero-text-item font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-dark-wood leading-[1.1] mb-6">
                Luxury Furniture
                <br />Crafted for <span className="text-terracotta">Comfort</span>
                <br />& Style
              </h1>
              <p className="hero-text-item font-sans text-base sm:text-lg text-warm-wood max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Experience the perfect blend of elegance and comfort with our handcrafted furniture. Designed for modern Nigerian homes and offices.
              </p>
              <div className="hero-text-item flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/projects" className="group bg-dark-wood text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-terracotta transition-all duration-300 flex items-center justify-center gap-2">
                  View Projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/contact" className="group border-2 border-dark-wood text-dark-wood px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-dark-wood hover:text-cream transition-all duration-300 text-center">
                  Contact Us
                </Link>
              </div>
              <div className="hero-text-item flex gap-8 sm:gap-12 mt-12 justify-center lg:justify-start">
                <div><p className="font-serif text-3xl sm:text-4xl text-dark-wood">500+</p><p className="font-sans text-xs text-warm-wood uppercase tracking-wider mt-1">Projects</p></div>
                <div className="w-px bg-warm-wood/20" />
                <div><p className="font-serif text-3xl sm:text-4xl text-dark-wood">10+</p><p className="font-sans text-xs text-warm-wood uppercase tracking-wider mt-1">Years</p></div>
                <div className="w-px bg-warm-wood/20" />
                <div><p className="font-serif text-3xl sm:text-4xl text-dark-wood">50+</p><p className="font-sans text-xs text-warm-wood uppercase tracking-wider mt-1">Designs</p></div>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full border border-terracotta/10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] rounded-full border border-warm-wood/10" />
                <img ref={chairRef} src="/images/hero-chair.jpg" alt="Luxury terracotta armchair" className="relative z-10 w-[280px] sm:w-[350px] lg:w-[450px] xl:w-[500px] h-auto object-contain drop-shadow-2xl rounded-2xl" />
                <div className="absolute bottom-8 -left-4 sm:-left-8 bg-white rounded-xl shadow-card px-4 py-3 z-20">
                  <p className="font-sans text-xs text-warm-wood uppercase tracking-wider">Handcrafted</p>
                  <p className="font-serif text-lg text-dark-wood">Premium Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Link to="/#intro" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-warm-wood hover:text-terracotta transition-colors animate-bounce hidden lg:block">
          <ChevronDown className="w-6 h-6" />
        </Link>
      </section>

      {/* ===== BRIEF INTRO SECTION ===== */}
      <section id="intro" className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="fade-up">
              <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">About LADYG-FURNITURE</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-6">
                Crafting Luxury Furniture for <span className="text-terracotta">Modern Nigeria</span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-warm-wood leading-relaxed mb-6">
                LADYG-FURNITURE is a premium Nigerian furniture and upholstery brand dedicated to transforming living and working spaces with exceptional craftsmanship. We blend contemporary design with traditional African artistry.
              </p>
              <p className="font-sans text-base text-warm-wood/80 leading-relaxed mb-8">
                From custom sofas and bed frames to complete interior furniture solutions, every piece we create is a testament to our commitment to quality, comfort, and timeless elegance.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-terracotta hover:gap-3 transition-all">
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="fade-up relative">
              <div className="rounded-2xl overflow-hidden">
                <img src="/images/about-room.jpg" alt="Luxury Nigerian interior" className="w-full h-[400px] sm:h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-terracotta text-cream rounded-2xl p-5 sm:p-6 shadow-card">
                <p className="font-serif text-4xl sm:text-5xl">10+</p>
                <p className="font-sans text-xs sm:text-sm uppercase tracking-wider mt-1 opacity-90">Years of<br />Excellence</p>
              </div>
              <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-terracotta/20 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED SERVICES ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Our Services</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight mb-5">
              What We <span className="text-terracotta">Offer</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-cream/60 max-w-2xl mx-auto">
              Comprehensive furniture services for homes and offices across Nigeria.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredServices.map((service, index) => (
              <div key={index} className="fade-up group bg-dark-wood/50 rounded-2xl overflow-hidden border border-cream/10 hover:border-terracotta/30 transition-all duration-500">
                <div className="relative h-44 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-dark-wood/40" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-cream/90 flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-terracotta" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-cream mb-2 group-hover:text-terracotta transition-colors">{service.title}</h3>
                  <p className="font-sans text-sm text-cream/60 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 border border-cream/30 text-cream px-8 py-3.5 rounded-lg font-sans text-sm font-medium hover:bg-terracotta hover:border-terracotta transition-all duration-300">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Portfolio</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-5">
              Featured <span className="text-terracotta">Projects</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
            {featuredProjects.map((project, index) => (
              <div key={index} className="fade-up group relative rounded-2xl overflow-hidden cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-dark-wood/0 group-hover:bg-dark-wood/50 transition-all duration-500 flex items-end">
                    <div className="p-6 w-full opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <span className="font-sans text-xs uppercase tracking-wider text-terracotta">{project.category}</span>
                      <h3 className="font-serif text-2xl text-cream mt-1">{project.title}</h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/projects" className="inline-flex items-center gap-2 bg-dark-wood text-cream px-8 py-3.5 rounded-lg font-sans text-sm font-medium hover:bg-terracotta transition-all duration-300">
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS PREVIEW ===== */}
      <section className="py-20 sm:py-28 bg-cream relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-terracotta/3 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up text-center mb-14">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Testimonials</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-5">
              What Our <span className="text-terracotta">Clients</span> Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="fade-up bg-white rounded-2xl p-6 sm:p-8 shadow-soft hover:shadow-card transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-terracotta text-terracotta" />
                  ))}
                </div>
                <div className="mb-5">
                  <Quote className="w-8 h-8 text-terracotta/20 mb-2" />
                  <p className="font-sans text-sm text-dark-wood/80 leading-relaxed italic">"{t.text.slice(0, 120)}..."</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-warm-wood/10">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-terracotta/20" />
                  <div>
                    <h4 className="font-serif text-base text-dark-wood">{t.name}</h4>
                    <p className="font-sans text-xs text-warm-wood">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/testimonials" className="inline-flex items-center gap-2 text-dark-wood font-sans text-sm font-semibold hover:text-terracotta transition-colors">
              Read All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-terracotta/5 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up text-center max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight mb-6">
              Ready to Transform Your <span className="text-terracotta">Space</span>?
            </h2>
            <p className="font-sans text-base sm:text-lg text-cream/60 leading-relaxed mb-10">
              Let's create beautiful, comfortable furniture tailored to your style. Get a free consultation and quote today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-terracotta text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-cream hover:text-dark-wood transition-all duration-300 inline-flex items-center justify-center gap-2">
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="https://wa.me/2348012345678" target="_blank" rel="noopener noreferrer" className="border border-cream/30 text-cream px-8 py-4 rounded-lg font-sans text-sm font-medium hover:bg-cream/10 transition-all duration-300 inline-flex items-center justify-center gap-2">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
