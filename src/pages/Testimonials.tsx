import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Amara Okafor",
    role: "Homeowner, Lagos",
    avatar: "/images/avatar-1.jpg",
    text: "LADYG-FURNITURE transformed our living room completely. The custom sofa they crafted is not only beautiful but incredibly comfortable. The attention to detail and quality of craftsmanship is unmatched. I highly recommend them to anyone looking for premium furniture in Nigeria!",
    rating: 5,
    project: "Custom Living Room Set",
  },
  {
    id: 2,
    name: "Chinedu Obi",
    role: "CEO, TechStart Nigeria",
    avatar: "/images/avatar-2.jpg",
    text: "We furnished our entire office with LADYG-FURNITURE and the results are stunning. The executive desks and chairs are both elegant and ergonomic. Their team was professional from design to delivery, and the installation was seamless. Our employees love the new workspace.",
    rating: 5,
    project: "Executive Office Suite",
  },
  {
    id: 3,
    name: "Ngozi Eze",
    role: "Interior Designer, Abuja",
    avatar: "/images/avatar-3.jpg",
    text: "As an interior designer, I need furniture partners who understand quality and aesthetics. LADYG-FURNITURE consistently delivers pieces that impress my clients. Their custom upholstery work is exceptional, and they always meet deadlines. They've become my go-to furniture supplier.",
    rating: 5,
    project: "Multiple Residential Projects",
  },
  {
    id: 4,
    name: "Fatima Abdullahi",
    role: "Restaurant Owner, Kano",
    avatar: "/images/avatar-1.jpg",
    text: "We needed durable yet beautiful furniture for our restaurant, and LADYG-FURNITURE delivered beyond expectations. The custom dining chairs and booths are not only stunning but have held up perfectly to daily use. Our customers always compliment the decor!",
    rating: 5,
    project: "Restaurant Furniture Set",
  },
  {
    id: 5,
    name: "Olumide Adeyemi",
    role: "Real Estate Developer, Lagos",
    avatar: "/images/avatar-2.jpg",
    text: "I've worked with LADYG-FURNITURE on multiple luxury apartment projects. Their furniture adds tremendous value to our properties. The quality is consistently excellent, and their ability to handle large orders while maintaining craftsmanship is remarkable.",
    rating: 5,
    project: "Luxury Apartment Furnishing",
  },
  {
    id: 6,
    name: "Chioma Nwosu",
    role: "Hotel Manager, Port Harcourt",
    avatar: "/images/avatar-3.jpg",
    text: "LADYG-FURNITURE refurbished our hotel lobby and guest rooms. The transformation was incredible. The custom headboards and lounge furniture create such a welcoming atmosphere for our guests. Their restoration work on our antique pieces was also masterful.",
    rating: 5,
    project: "Hotel Furniture & Restoration",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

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

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, []);

  const featured = testimonials[activeIndex];

  return (
    <div ref={sectionRef}>
      {/* ===== PAGE HERO ===== */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-dark-wood overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up max-w-3xl">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Testimonials</span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight mb-6">
              Client <span className="text-terracotta">Stories</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-cream/60 leading-relaxed">
              Hear from our valued customers about their experience with LADYG-FURNITURE.
            </p>
          </div>
        </div>
      </section>

      {/* ===== FEATURED TESTIMONIAL ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up max-w-4xl mx-auto">
            <div className="relative bg-white rounded-3xl shadow-card p-8 sm:p-12 lg:p-16">
              <div className="absolute -top-6 left-8 sm:left-16 w-12 h-12 rounded-full bg-terracotta flex items-center justify-center">
                <Quote className="w-6 h-6 text-cream" />
              </div>

              <div className="text-center mb-10">
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: featured.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-terracotta text-terracotta" />
                  ))}
                </div>
                <p className="font-sans text-lg sm:text-xl lg:text-2xl text-dark-wood leading-relaxed italic">
                  "{featured.text}"
                </p>
              </div>

              <div className="flex flex-col items-center">
                <img
                  src={featured.avatar}
                  alt={featured.name}
                  className="w-20 h-20 rounded-full object-cover mb-4 ring-4 ring-terracotta/20"
                />
                <h3 className="font-serif text-2xl text-dark-wood">{featured.name}</h3>
                <p className="font-sans text-sm text-warm-wood mt-1">{featured.role}</p>
                <span className="mt-3 px-4 py-1.5 rounded-full bg-terracotta/10 font-sans text-xs text-terracotta font-medium">
                  {featured.project}
                </span>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-warm-wood/10">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-warm-wood/20 flex items-center justify-center text-dark-wood hover:bg-terracotta hover:text-cream hover:border-terracotta transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeIndex ? "bg-terracotta w-8" : "bg-warm-wood/30"}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border border-warm-wood/20 flex items-center justify-center text-dark-wood hover:bg-terracotta hover:text-cream hover:border-terracotta transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ALL TESTIMONIALS GRID ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="absolute top-0 left-0 w-full h-px bg-warm-wood/10" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl text-dark-wood">
              More <span className="text-terracotta">Reviews</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="fade-up bg-white rounded-2xl p-6 sm:p-8 shadow-soft hover:shadow-card transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-terracotta text-terracotta" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-terracotta/20 mb-3" />
                <p className="font-sans text-sm text-dark-wood/80 leading-relaxed italic mb-5">
                  "{t.text.slice(0, 140)}..."
                </p>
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
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl text-cream leading-tight mb-5">
              Join Our <span className="text-terracotta">Satisfied</span> Clients
            </h2>
            <p className="font-sans text-base text-cream/60 leading-relaxed mb-8">
              Experience the LADYG-FURNITURE difference. Get started on your project today.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-terracotta text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-cream hover:text-dark-wood transition-all duration-300"
            >
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
