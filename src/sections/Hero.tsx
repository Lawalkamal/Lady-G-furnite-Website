import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const chairRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Chair entrance animation
      gsap.fromTo(
        chairRef.current,
        { scale: 0.8, opacity: 0, y: 60 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.3,
        },
      );

      // Text entrance animation
      const textElements = textRef.current?.querySelectorAll(".hero-text-item");
      if (textElements) {
        gsap.fromTo(
          textElements,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            delay: 0.6,
          },
        );
      }

      // Subtle floating animation for the chair
      gsap.to(chairRef.current, {
        y: -12,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-cream"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-terracotta/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-warm-wood/5 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div
            ref={textRef}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <div className="hero-text-item">
              <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
                Nigerian Luxury Furniture
              </span>
            </div>

            <h1 className="hero-text-item font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-dark-wood leading-[1.1] mb-6">
              Luxury Furniture
              <br />
              Crafted for <span className="text-terracotta">Comfort</span>
              <br />& Style
            </h1>

            <p className="hero-text-item font-sans text-base sm:text-lg text-warm-wood max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Experience the perfect blend of elegance and comfort with our
              handcrafted furniture. Designed for modern Nigerian homes and
              offices.
            </p>

            <div className="hero-text-item flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection("#portfolio")}
                className="group bg-dark-wood text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-terracotta transition-all duration-300 flex items-center justify-center gap-2"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection("#contact")}
                className="group border-2 border-dark-wood text-dark-wood px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-dark-wood hover:text-cream transition-all duration-300"
              >
                Contact Us
              </button>
            </div>

            {/* Stats */}
            <div className="hero-text-item flex gap-8 sm:gap-12 mt-12 justify-center lg:justify-start">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-dark-wood">
                  200+
                </p>
                <p className="font-sans text-xs sm:text-sm text-warm-wood uppercase tracking-wider mt-1">
                  Projects
                </p>
              </div>
              <div className="w-px bg-warm-wood/20" />
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-dark-wood">
                  10+
                </p>
                <p className="font-sans text-xs sm:text-sm text-warm-wood uppercase tracking-wider mt-1">
                  Years
                </p>
              </div>
              <div className="w-px bg-warm-wood/20" />
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-dark-wood">
                  50+
                </p>
                <p className="font-sans text-xs sm:text-sm text-warm-wood uppercase tracking-wider mt-1">
                  Designs
                </p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative circle behind chair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full border border-terracotta/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] rounded-full border border-warm-wood/10" />

              <img
                ref={chairRef}
                src="/images/hero-chair.jpg"
                alt="Luxury terracotta armchair by LADYG-FURNITURE"
                className="relative z-10 w-[280px] sm:w-[350px] lg:w-[450px] xl:w-[500px] h-auto object-contain drop-shadow-2xl rounded-2xl"
              />

              {/* Floating badge */}
              <div className="absolute bottom-8 -left-4 sm:-left-8 bg-white rounded-xl shadow-card px-4 py-3 z-20">
                <p className="font-sans text-xs text-warm-wood uppercase tracking-wider">
                  Handcrafted
                </p>
                <p className="font-serif text-lg text-dark-wood">
                  Premium Quality
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-warm-wood hover:text-terracotta transition-colors animate-bounce hidden lg:block"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
