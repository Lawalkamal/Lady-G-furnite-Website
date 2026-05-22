import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Truck,
  Palette,
  Gem,
  Hand,
  Wallet,
  ShieldCheck,
  Heart,
  Eye,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const whyChooseUs = [
  { icon: Gem, title: "Premium Materials", description: "We source only the highest-quality fabrics, woods, and materials from trusted suppliers worldwide." },
  { icon: Hand, title: "Handmade Craftsmanship", description: "Every piece is meticulously handcrafted by our skilled artisans with decades of combined experience." },
  { icon: Truck, title: "Nationwide Delivery", description: "We deliver and install your furniture anywhere in Nigeria, from Lagos to Abuja and beyond." },
  { icon: Wallet, title: "Affordable Luxury", description: "Premium quality furniture at competitive prices. Luxury doesn't have to break the bank." },
  { icon: Palette, title: "Custom Designs", description: "Your vision, our expertise. We create bespoke furniture tailored to your unique style and space." },
  { icon: ShieldCheck, title: "Durable Finishing", description: "Our furniture is built to last with protective finishes and reinforced construction techniques." },
];

const milestones = [
  { year: "2014", title: "Founded", description: "LADYG-FURNITURE was established in Lagos with a vision to bring luxury furniture to Nigerian homes." },
  { year: "2016", title: "First Showroom", description: "Opened our flagship showroom in Lekki Phase 1, showcasing over 50 unique furniture designs." },
  { year: "2018", title: "500th Project", description: "Completed our 500th custom furniture project for clients across Nigeria." },
  { year: "2020", title: "Expansion", description: "Launched our office furniture division and expanded delivery to all 36 states." },
  { year: "2023", title: "Award Winning", description: "Recognized as Nigeria's Best Luxury Furniture Brand by the Interior Design Association." },
  { year: "2025", title: "New Heights", description: "Continuing to innovate with sustainable materials and modern designs for the contemporary Nigerian home." },
];

export default function About() {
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

      const milestonesEls = sectionRef.current?.querySelectorAll(".milestone-item");
      if (milestonesEls) {
        gsap.fromTo(milestonesEls, { x: -30, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: milestonesEls[0], start: "top 85%", toggleActions: "play none none none" },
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
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-warm-wood/10 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up max-w-3xl">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">About Us</span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight mb-6">
              Our Story of <span className="text-terracotta">Craftsmanship</span> & Passion
            </h1>
            <p className="font-sans text-base sm:text-lg text-cream/60 leading-relaxed">
              For over a decade, LADYG-FURNITURE has been at the forefront of luxury furniture making in Nigeria, blending contemporary design with traditional African artistry.
            </p>
          </div>
        </div>
      </section>

      {/* ===== COMPANY STORY ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="fade-up">
              <h2 className="font-serif text-3xl sm:text-4xl text-dark-wood leading-tight mb-6">
                A Legacy of <span className="text-terracotta">Excellence</span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-warm-wood leading-relaxed mb-5">
                LADYG-FURNITURE was founded in 2014 with a simple mission: to bring world-class furniture craftsmanship to Nigerian homes and businesses. What started as a small workshop in Lagos has grown into one of Nigeria's most respected luxury furniture brands.
              </p>
              <p className="font-sans text-base text-warm-wood/80 leading-relaxed mb-5">
                Our founder, LadyG, believed that every Nigerian deserves access to beautifully crafted furniture that combines comfort, durability, and elegance. This vision drives everything we do, from selecting the finest materials to delivering impeccable customer service.
              </p>
              <p className="font-sans text-base text-warm-wood/80 leading-relaxed mb-8">
                Today, our team of over 30 skilled artisans produces custom furniture for homes, offices, hotels, and restaurants across all 36 states of Nigeria. Each piece tells a story of dedication, skill, and passion for the craft.
              </p>
              <div className="flex gap-8">
                <div><p className="font-serif text-3xl text-terracotta">30+</p><p className="font-sans text-xs text-warm-wood uppercase tracking-wider mt-1">Artisans</p></div>
                <div className="w-px bg-warm-wood/20" />
                <div><p className="font-serif text-3xl text-terracotta">36</p><p className="font-sans text-xs text-warm-wood uppercase tracking-wider mt-1">States Served</p></div>
                <div className="w-px bg-warm-wood/20" />
                <div><p className="font-serif text-3xl text-terracotta">100%</p><p className="font-sans text-xs text-warm-wood uppercase tracking-wider mt-1">Satisfaction</p></div>
              </div>
            </div>
            <div className="fade-up relative">
              <div className="rounded-2xl overflow-hidden">
                <img src="/images/about-room.jpg" alt="LADYG-FURNITURE workshop" className="w-full h-[450px] sm:h-[550px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white rounded-2xl shadow-card p-5 sm:p-6 max-w-[200px]">
                <p className="font-serif text-5xl text-terracotta">10+</p>
                <p className="font-sans text-sm text-warm-wood mt-1">Years of Crafting Beautiful Spaces</p>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-terracotta/20 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="fade-up bg-cream/5 rounded-3xl p-8 sm:p-10 border border-cream/10">
              <div className="w-14 h-14 rounded-xl bg-terracotta/20 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-terracotta" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-cream mb-4">Our Vision</h3>
              <p className="font-sans text-base text-cream/60 leading-relaxed">
                To become Africa's most trusted luxury furniture brand, recognized for exceptional craftsmanship, innovative design, and unwavering commitment to quality. We envision a future where every Nigerian home and office features furniture that inspires comfort, beauty, and pride.
              </p>
            </div>
            <div className="fade-up bg-cream/5 rounded-3xl p-8 sm:p-10 border border-cream/10">
              <div className="w-14 h-14 rounded-xl bg-terracotta/20 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-terracotta" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-cream mb-4">Our Mission</h3>
              <p className="font-sans text-base text-cream/60 leading-relaxed">
                To create handcrafted furniture that transforms spaces and enriches lives. We are committed to using premium materials, supporting local artisans, and delivering personalized service that exceeds expectations. Every piece we make carries our promise of quality, durability, and timeless elegance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TIMELINE / MILESTONES ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Our Journey</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight">
              Milestones & <span className="text-terracotta">Achievements</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-warm-wood/20" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="milestone-item relative flex gap-6 sm:gap-8">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-terracotta flex items-center justify-center z-10">
                    <span className="font-serif text-sm sm:text-lg text-cream">{milestone.year.slice(2)}</span>
                  </div>
                  <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-soft flex-1">
                    <span className="font-sans text-xs uppercase tracking-wider text-terracotta font-semibold">{milestone.year}</span>
                    <h4 className="font-serif text-xl text-dark-wood mt-1 mb-2">{milestone.title}</h4>
                    <p className="font-sans text-sm text-warm-wood leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CRAFTSMANSHIP SECTION ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="fade-up order-2 lg:order-1">
              <h2 className="font-serif text-3xl sm:text-4xl text-dark-wood leading-tight mb-6">
                The Art of <span className="text-terracotta">Handcrafting</span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-warm-wood leading-relaxed mb-5">
                At LADYG-FURNITURE, we believe that true luxury lies in the details. Every piece of furniture that leaves our workshop is the result of meticulous handcrafting, from the initial design sketch to the final polish.
              </p>
              <p className="font-sans text-base text-warm-wood/80 leading-relaxed mb-6">
                Our artisans are masters of their craft, combining traditional woodworking techniques with modern upholstery methods. Each joint is carefully constructed, each fabric is precisely measured and cut, and each finish is applied with artistic precision.
              </p>
              <ul className="space-y-3">
                {["Hand-selected premium hardwoods", "Italian-imported fabrics and leathers", "Traditional joinery techniques", "Multi-step quality inspection", "Custom stain and finish matching"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-sans text-sm text-dark-wood">
                    <div className="w-2 h-2 rounded-full bg-terracotta" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="fade-up order-1 lg:order-2 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden h-48 sm:h-56">
                <img src="/images/portfolio-3.jpg" alt="Furniture restoration" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 sm:h-56 mt-8">
                <img src="/images/portfolio-1.jpg" alt="Custom chair" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 sm:h-56 -mt-8">
                <img src="/images/portfolio-6.jpg" alt="Ottoman" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 sm:h-56">
                <img src="/images/portfolio-7.jpg" alt="Lounge chair" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-terracotta/5 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up text-center mb-14">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Why Choose Us</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight mb-5">
              The LADYG <span className="text-terracotta">Difference</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {whyChooseUs.map((feature, index) => (
              <div key={index} className="fade-up group bg-cream/5 rounded-2xl p-6 sm:p-8 border border-cream/10 hover:border-terracotta/30 transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-terracotta/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-terracotta" />
                </div>
                <h3 className="font-serif text-xl text-cream mb-3 group-hover:text-terracotta transition-colors">{feature.title}</h3>
                <p className="font-sans text-sm text-cream/60 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="fade-up text-center mt-12">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-terracotta text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-cream hover:text-dark-wood transition-all duration-300">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
