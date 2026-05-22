import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Amara Okafor",
    role: "Homeowner, Lagos",
    avatar: "/images/avatar-1.jpg",
    text: "LADYG-FURNITURE transformed our living room completely. The custom sofa they crafted is not only beautiful but incredibly comfortable. The attention to detail and quality of craftsmanship is unmatched. I highly recommend them!",
    rating: 5,
  },
  {
    id: 2,
    name: "Chinedu Obi",
    role: "CEO, TechStart Nigeria",
    avatar: "/images/avatar-2.jpg",
    text: "We furnished our entire office with LADYG-FURNITURE and the results are stunning. The executive desks and chairs are both elegant and ergonomic. Their team was professional from design to delivery.",
    rating: 5,
  },
  {
    id: 3,
    name: "Ngozi Eze",
    role: "Interior Designer, Abuja",
    avatar: "/images/avatar-3.jpg",
    text: "As an interior designer, I need furniture partners who understand quality and aesthetics. LADYG-FURNITURE consistently delivers pieces that impress my clients. Their custom upholstery work is exceptional.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current?.querySelector(".testimonials-header");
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

      const content = sectionRef.current?.querySelector(".testimonials-content");
      if (content) {
        gsap.fromTo(
          content,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: content,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-cream relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-warm-wood/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-terracotta/3 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="testimonials-header text-center mb-14 lg:mb-20">
          <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dark-wood leading-tight mb-5">
            What Our <span className="text-terracotta">Clients</span> Say
          </h2>
          <p className="font-sans text-base sm:text-lg text-warm-wood max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our valued customers
            have to say about their experience with LADYG-FURNITURE.
          </p>
        </div>

        {/* Testimonial Content */}
        <div className="testimonials-content max-w-4xl mx-auto">
          <div className="relative bg-white rounded-3xl shadow-card p-6 sm:p-10 lg:p-14">
            {/* Quote icon */}
            <div className="absolute -top-5 left-8 sm:left-12 w-10 h-10 rounded-full bg-terracotta flex items-center justify-center">
              <Quote className="w-5 h-5 text-cream" />
            </div>

            <div className="text-center">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-terracotta text-terracotta"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="font-sans text-lg sm:text-xl lg:text-2xl text-dark-wood leading-relaxed mb-8 italic">
                "{current.text}"
              </p>

              {/* Author */}
              <div className="flex flex-col items-center">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-16 h-16 rounded-full object-cover mb-3 ring-4 ring-terracotta/20"
                />
                <h4 className="font-serif text-xl text-dark-wood">
                  {current.name}
                </h4>
                <p className="font-sans text-sm text-warm-wood mt-1">
                  {current.role}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-warm-wood/10">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full border border-warm-wood/20 flex items-center justify-center text-dark-wood hover:bg-terracotta hover:text-cream hover:border-terracotta transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? "bg-terracotta w-8"
                        : "bg-warm-wood/30 hover:bg-warm-wood/50"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full border border-warm-wood/20 flex items-center justify-center text-dark-wood hover:bg-terracotta hover:text-cream hover:border-terracotta transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
