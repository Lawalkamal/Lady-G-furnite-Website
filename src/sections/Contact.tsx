import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Instagram,
  Facebook,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+234 801 234 5678",
    href: "tel:+2348012345678",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@ladyg-furniture.ng",
    href: "mailto:hello@ladyg-furniture.ng",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "12 Furniture Lane, Lekki Phase 1, Lagos, Nigeria",
    href: "#",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon - Sat: 9:00 AM - 6:00 PM",
    href: "#",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const leftCol = sectionRef.current?.querySelector(".contact-left");
      const rightCol = sectionRef.current?.querySelector(".contact-right");

      if (leftCol) {
        gsap.fromTo(
          leftCol.children,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: leftCol,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (rightCol) {
        gsap.fromTo(
          rightCol,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rightCol,
              start: "top 80%",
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
      id="contact"
      ref={sectionRef}
      className="py-20 sm:py-28 lg:py-36 bg-dark-wood relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-cream/5" />
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-terracotta/5 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <span className="inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">
            Contact Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream leading-tight mb-5">
            Let's Create Something{" "}
            <span className="text-terracotta">Beautiful</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-cream/60 max-w-2xl mx-auto leading-relaxed">
            Ready to transform your space? Get in touch with us for a free
            consultation and quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left Column - Contact Info */}
          <div className="contact-left lg:col-span-2">
            <h3 className="font-serif text-2xl text-cream mb-6">
              Get In Touch
            </h3>
            <p className="font-sans text-sm text-cream/60 leading-relaxed mb-8">
              Whether you need a custom sofa, a complete interior makeover, or
              furniture restoration, we're here to help. Reach out through any
              of these channels.
            </p>

            {/* Contact Details */}
            <div className="space-y-5 mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="group flex items-start gap-4 p-4 rounded-xl bg-cream/5 hover:bg-cream/10 transition-colors duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-terracotta/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-terracotta" />
                  </div>
                  <div>
                    <p className="font-sans text-xs text-cream/50 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="font-sans text-sm text-cream group-hover:text-terracotta transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/2348012345678"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-sans text-sm font-semibold transition-colors duration-300 mb-6"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            {/* Social Links */}
            <div>
              <p className="font-sans text-xs text-cream/50 uppercase tracking-wider mb-3">
                Follow Us
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-cream/5 hover:bg-terracotta flex items-center justify-center text-cream/60 hover:text-cream transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-cream/5 hover:bg-terracotta flex items-center justify-center text-cream/60 hover:text-cream transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="contact-right lg:col-span-3">
            <div className="bg-cream rounded-3xl p-6 sm:p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-dark-wood mb-2">
                Request a Quote
              </h3>
              <p className="font-sans text-sm text-warm-wood mb-6">
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <Send className="w-5 h-5 text-green-600" />
                  </div>
                  <h4 className="font-serif text-xl text-dark-wood mb-1">
                    Message Sent!
                  </h4>
                  <p className="font-sans text-sm text-warm-wood">
                    Thank you for reaching out. We'll contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-white font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-white font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-white font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all"
                        placeholder="+234 800 000 0000"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-white font-sans text-sm text-dark-wood focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all appearance-none"
                      >
                        <option value="">Select a service</option>
                        <option value="sofa">Sofa Upholstery</option>
                        <option value="chairs">Custom Chairs</option>
                        <option value="beds">Bed Frames</option>
                        <option value="restoration">Furniture Restoration</option>
                        <option value="interior">Interior Design</option>
                        <option value="office">Office Furniture</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-white font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-terracotta text-cream px-6 py-4 rounded-xl font-sans text-sm font-semibold hover:bg-dark-wood transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
