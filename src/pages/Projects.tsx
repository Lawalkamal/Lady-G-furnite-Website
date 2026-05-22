import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ZoomIn, ArrowRight, Filter } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Sofas", "Chairs", "Beds", "Office", "Dining", "Restoration", "Interior"];

const projects = [
  { id: 1, title: "Royal Velvet Sofa", category: "Sofas", image: "/images/sofa-hero.jpg", description: "Custom terracotta velvet sofa for a Lagos residence", location: "Lekki, Lagos" },
  { id: 2, title: "Linen Dining Chair Set", category: "Chairs", image: "/images/portfolio-1.jpg", description: "Beige linen dining chairs with walnut frames", location: "Victoria Island, Lagos" },
  { id: 3, title: "Upholstered King Bed", category: "Beds", image: "/images/portfolio-2.jpg", description: "Luxury king-size bed with terracotta headboard", location: "Abuja" },
  { id: 4, title: "Restored Leather Armchair", category: "Restoration", image: "/images/portfolio-3.jpg", description: "Vintage armchair restored with premium leather", location: "Ikeja, Lagos" },
  { id: 5, title: "Executive Office Suite", category: "Office", image: "/images/portfolio-4.jpg", description: "Complete office furniture for a tech company", location: "Yaba, Lagos" },
  { id: 6, title: "Living Room Collection", category: "Interior", image: "/images/portfolio-5.jpg", description: "Full living room set in warm terracotta tones", location: "Lekki, Lagos" },
  { id: 7, title: "Velvet Ottoman Collection", category: "Chairs", image: "/images/portfolio-6.jpg", description: "Terracotta velvet ottomans with wooden bases", location: "Ikoyi, Lagos" },
  { id: 8, title: "Modern Lounge Chair", category: "Chairs", image: "/images/portfolio-7.jpg", description: "Contemporary lounge chair in cream fabric", location: "Port Harcourt" },
  { id: 9, title: "Mahogany Dining Set", category: "Dining", image: "/images/portfolio-8.jpg", description: "8-seater mahogany dining table with upholstered chairs", location: "Abuja" },
  { id: 10, title: "Master Bedroom Suite", category: "Beds", image: "/images/portfolio-2.jpg", description: "Complete bedroom furniture with matching set", location: "Banana Island, Lagos" },
  { id: 11, title: "Corporate Reception", category: "Office", image: "/images/portfolio-4.jpg", description: "Reception area furniture for a financial institution", location: "Marina, Lagos" },
  { id: 12, title: "Complete Home Makeover", category: "Interior", image: "/images/about-room.jpg", description: "Full home furniture design and installation", location: "Lekki Phase 1, Lagos" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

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

      const gridItems = sectionRef.current?.querySelectorAll(".project-item");
      if (gridItems) {
        gsap.fromTo(gridItems, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: gridItems[0], start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const grid = sectionRef.current?.querySelector(".projects-grid");
    if (grid) {
      gsap.fromTo(grid.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" });
    }
  }, [activeCategory]);

  return (
    <div ref={sectionRef}>
      {/* ===== PAGE HERO ===== */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 bg-dark-wood overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-terracotta/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-warm-wood/10 blur-3xl" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="fade-up max-w-3xl">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Our Portfolio</span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight mb-6">
              Featured <span className="text-terracotta">Projects</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-cream/60 leading-relaxed">
              Explore our collection of handcrafted furniture pieces, each designed with precision and passion for Nigerian homes and offices.
            </p>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="fade-up mb-10">
            {/* Mobile filter toggle */}
            <div className="sm:hidden mb-4">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 text-dark-wood font-sans text-sm font-medium"
              >
                <Filter className="w-4 h-4" /> Filter: {activeCategory}
              </button>
            </div>

            <div className={`flex flex-wrap gap-2 ${isFilterOpen ? "block" : "hidden sm:flex"}`}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setIsFilterOpen(false); }}
                  className={`px-5 py-2.5 rounded-lg font-sans text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-terracotta text-cream shadow-soft"
                      : "bg-dark-wood/5 text-dark-wood hover:bg-dark-wood/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="projects-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`project-item group relative rounded-2xl overflow-hidden cursor-pointer ${
                  index === 0 || index === 5 ? "sm:col-span-2 lg:col-span-2" : ""
                } ${index === 3 ? "sm:row-span-2" : ""}`}
                onClick={() => setSelectedProject(project)}
              >
                <div className={`relative overflow-hidden ${index === 3 ? "h-full min-h-[300px]" : "aspect-[4/3]"}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-dark-wood/0 group-hover:bg-dark-wood/60 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-end p-5">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 w-full">
                      <span className="inline-block font-sans text-xs uppercase tracking-wider text-terracotta bg-cream/20 backdrop-blur-sm px-3 py-1 rounded-full mb-2">
                        {project.category}
                      </span>
                      <h3 className="font-serif text-xl text-cream">{project.title}</h3>
                      <p className="font-sans text-xs text-cream/70 mt-1">{project.location}</p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-10 h-10 rounded-full bg-cream/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-cream" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="font-sans text-lg text-warm-wood">No projects found in this category.</p>
              <button
                onClick={() => setActiveCategory("All")}
                className="mt-4 text-terracotta font-sans text-sm font-medium hover:underline"
              >
                View all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 sm:py-28 bg-dark-wood">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl text-cream leading-tight mb-5">
              Have a <span className="text-terracotta">Project</span> in Mind?
            </h2>
            <p className="font-sans text-base text-cream/60 leading-relaxed mb-8">
              Let's create something beautiful together. Contact us for a free consultation.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-terracotta text-cream px-8 py-4 rounded-lg font-sans text-sm font-semibold hover:bg-cream hover:text-dark-wood transition-all duration-300"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-dark-wood/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
            onClick={() => setSelectedProject(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-auto max-h-[65vh] object-contain rounded-2xl"
            />
            <div className="mt-4 flex items-center justify-between">
              <div>
                <span className="font-sans text-xs uppercase tracking-wider text-terracotta">{selectedProject.category}</span>
                <h3 className="font-serif text-2xl text-cream">{selectedProject.title}</h3>
                <p className="font-sans text-sm text-cream/60 mt-1">{selectedProject.description}</p>
              </div>
              <span className="font-sans text-xs text-cream/40">{selectedProject.location}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
