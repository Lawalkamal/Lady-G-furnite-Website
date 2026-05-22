import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Sofas", "Chairs", "Beds", "Office", "Restoration"];

const portfolioItems = [
  {
    id: 1,
    title: "Royal Velvet Sofa",
    category: "Sofas",
    image: "/images/sofa-hero.jpg",
    description: "Custom terracotta velvet sofa for a Lagos residence",
  },
  {
    id: 2,
    title: "Linen Dining Chair",
    category: "Chairs",
    image: "/images/portfolio-1.jpg",
    description: "Beige linen dining chair with walnut frame",
  },
  {
    id: 3,
    title: "Upholstered King Bed",
    category: "Beds",
    image: "/images/portfolio-2.jpg",
    description: "Luxury king-size bed with terracotta headboard",
  },
  {
    id: 4,
    title: "Restored Leather Armchair",
    category: "Restoration",
    image: "/images/portfolio-3.jpg",
    description: "Vintage armchair restored with premium leather",
  },
  {
    id: 5,
    title: "Executive Office Set",
    category: "Office",
    image: "/images/portfolio-4.jpg",
    description: "Complete office furniture for a corporate client",
  },
  {
    id: 6,
    title: "Living Room Collection",
    category: "Sofas",
    image: "/images/portfolio-5.jpg",
    description: "Full living room furniture set in warm tones",
  },
  {
    id: 7,
    title: "Velvet Ottoman",
    category: "Chairs",
    image: "/images/portfolio-6.jpg",
    description: "Terracotta velvet ottoman with wooden base",
  },
  {
    id: 8,
    title: "Modern Lounge Chair",
    category: "Chairs",
    image: "/images/portfolio-7.jpg",
    description: "Contemporary lounge chair in cream fabric",
  },
  {
    id: 9,
    title: "Mahogany Dining Set",
    category: "Chairs",
    image: "/images/portfolio-8.jpg",
    description: "8-seater mahogany dining table with upholstered chairs",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof portfolioItems[0] | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current?.querySelector(".portfolio-header");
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

      const grid = sectionRef.current?.querySelector(".portfolio-grid");
      if (grid) {
        gsap.fromTo(
          grid.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Re-animate on filter change
  useEffect(() => {
    const grid = sectionRef.current?.querySelector(".portfolio-grid");
    if (grid) {
      gsap.fromTo(
        grid.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" }
      );
    }
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-dark-wood"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="portfolio-header text-center mb-12 lg:mb-16">
          <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
            Our Portfolio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight mb-5">
            Featured <span className="text-terracotta">Projects</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-cream/60 max-w-2xl mx-auto leading-relaxed">
            Explore our collection of handcrafted furniture pieces, each designed
            with precision and passion for Nigerian homes and offices.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 lg:mb-14">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-lg font-sans text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-terracotta text-cream shadow-soft"
                  : "bg-cream/10 text-cream/70 hover:bg-cream/20 hover:text-cream"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-dark-wood/0 group-hover:bg-dark-wood/60 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-cream/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-3">
                      <ZoomIn className="w-5 h-5 text-cream" />
                    </div>
                    <h3 className="font-serif text-xl text-cream mb-1">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-cream/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Category badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cream/90 backdrop-blur-sm">
                <span className="font-sans text-xs font-medium text-dark-wood">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-dark-wood/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[70vh] object-contain rounded-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-serif text-2xl text-cream">
                {selectedImage.title}
              </h3>
              <p className="font-sans text-sm text-cream/60 mt-1">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
