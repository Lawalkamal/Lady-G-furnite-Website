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
  Twitter,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+234 704 027 1685", href: "tel:+2347040271685" },
  { icon: Mail, label: "Email", value: "kega297@yahoo.com", href: "mailto:kega297@yahoo.com" },
  { icon: MapPin, label: "Showroom", value: "7 B A Street, Shagari Estate, Ipaja Lagos, Nigeria", href: "#" },
  { icon: Clock, label: "Business Hours", value: "Mon - Sat: 9:00 AM - 6:00 PM", href: "#" },
];

const faqs = [
  { q: "How long does a custom furniture order take?", a: "Most custom orders are completed within 2-4 weeks, depending on complexity. Rush orders can be accommodated for an additional fee." },
  { q: "Do you offer delivery outside Lagos?", a: "Yes! We deliver to all 36 states in Nigeria. Delivery fees vary based on location and item size." },
  { q: "Can I see fabric samples before ordering?", a: "Absolutely. We offer in-showroom fabric consultations and can also send sample swatches to clients outside Lagos." },
  { q: "What is your warranty policy?", a: "All our furniture comes with a 2-year craftsmanship warranty covering structural defects and workmanship issues." },
  { q: "Do you offer payment plans?", a: "Yes, we offer flexible payment options. A 50% deposit is required to begin work, with the balance due upon delivery." },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">Contact Us</span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight mb-6">
              Let's Create Something <span className="text-terracotta">Beautiful</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-cream/60 leading-relaxed">
              Ready to transform your space? Get in touch with us for a free consultation and quote.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Left Column - Contact Info */}
            <div className="lg:col-span-2">
              <div className="fade-up">
                <h2 className="font-serif text-2xl text-dark-wood mb-4">Get In Touch</h2>
                <p className="font-sans text-sm text-warm-wood leading-relaxed mb-8">
                  Whether you need a custom sofa, a complete interior makeover, or furniture restoration, we're here to help. Reach out through any of these channels.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {contactInfo.map((item, index) => (
                  <a key={index} href={item.href} className="fade-up group flex items-start gap-4 p-4 rounded-xl bg-white shadow-soft hover:shadow-card transition-all duration-300">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-terracotta/10 flex items-center justify-center group-hover:bg-terracotta transition-colors">
                      <item.icon className="w-5 h-5 text-terracotta group-hover:text-cream transition-colors" />
                    </div>
                    <div>
                      <p className="font-sans text-xs text-warm-wood uppercase tracking-wider mb-0.5">{item.label}</p>
                      <p className="font-sans text-sm text-dark-wood group-hover:text-terracotta transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/2347040271685"
                target="_blank"
                rel="noopener noreferrer"
                className="fade-up flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-sans text-sm font-semibold transition-colors mb-6"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>

              {/* Social Links */}
              <div className="fade-up">
                <p className="font-sans text-xs text-warm-wood uppercase tracking-wider mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "Instagram" },
                    { icon: Facebook, label: "Facebook" },
                    { icon: Twitter, label: "Twitter" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-white shadow-soft hover:bg-terracotta flex items-center justify-center text-warm-wood hover:text-cream transition-all"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-3">
              <div className="fade-up bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-card">
                <h3 className="font-serif text-2xl text-dark-wood mb-2">Request a Quote</h3>
                <p className="font-sans text-sm text-warm-wood mb-6">Fill out the form below and we'll get back to you within 24 hours.</p>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                    <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-7 h-7 text-green-600" />
                    </div>
                    <h4 className="font-serif text-xl text-dark-wood mb-2">Message Sent!</h4>
                    <p className="font-sans text-sm text-warm-wood">Thank you for reaching out. We'll contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">Full Name *</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-cream/50 font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all"
                          placeholder="Your name" />
                      </div>
                      <div>
                        <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-cream/50 font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all"
                          placeholder="your@email.com" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">Phone Number</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-cream/50 font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all"
                          placeholder="+234 800 000 0000" />
                      </div>
                      <div>
                        <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">Service Needed *</label>
                        <select name="service" value={formData.service} onChange={handleChange} required
                          className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-cream/50 font-sans text-sm text-dark-wood focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all appearance-none">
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
                      <label className="block font-sans text-sm font-medium text-dark-wood mb-1.5">Message</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-warm-wood/20 bg-cream/50 font-sans text-sm text-dark-wood placeholder:text-warm-wood/50 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta transition-all resize-none"
                        placeholder="Tell us about your project..." />
                    </div>
                    <button type="submit" disabled={isSubmitting}
                      className="w-full bg-terracotta text-cream px-6 py-4 rounded-xl font-sans text-sm font-semibold hover:bg-dark-wood transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                      {isSubmitting ? (
                        <><div className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin" /> Sending... </>
                      ) : (
                        <>Send Message <Send className="w-4 h-4" /></>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up rounded-3xl overflow-hidden shadow-card bg-dark-wood relative">
            <div className="aspect-[21/9] relative overflow-hidden">
              <img src="/images/about-room.jpg" alt="LADYG-FURNITURE showroom" className="w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-terracotta flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-7 h-7 text-cream" />
                  </div>
                  <h3 className="font-serif text-2xl text-cream mb-2">Visit Our Showroom</h3>
                  <p className="font-sans text-sm text-cream/60 mb-4">7 B A Street, Shagari Estate, Ipaja Lagos, Nigeria</p>
                  <a
                    href="https://www.google.com/maps/place/7+B+A+St,+Ipaja,+Lagos+102213,+Lagos/@6.6112979,3.2857558,470m/data=!3m1!1e3!4m6!3m5!1s0x103b90f7c408dc61:0xc0f2ffd5f60e1f9a!8m2!3d6.6112042!4d3.2869595!16s%2Fg%2F11z4d18smc?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-cream text-dark-wood px-6 py-3 rounded-lg font-sans text-sm font-medium hover:bg-terracotta hover:text-cream transition-colors"
                  >
                    Get Directions <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center mb-14">
            <span className="inline-block font-sans text-xs uppercase tracking-[0.3em] text-terracotta font-semibold mb-4">FAQ</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-dark-wood">
              Frequently Asked <span className="text-terracotta">Questions</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="fade-up bg-white rounded-xl shadow-soft overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-sans font-medium text-dark-wood pr-4">{faq.q}</span>
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-terracotta/10 flex items-center justify-center transition-transform ${openFaq === index ? "rotate-180" : ""}`}>
                    <svg className="w-3 h-3 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-40" : "max-h-0"}`}>
                  <div className="px-5 pb-5">
                    <p className="font-sans text-sm text-warm-wood leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
