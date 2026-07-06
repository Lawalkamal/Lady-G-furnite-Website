import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Twitter,
  ArrowUp,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Sofa Upholstery",
  "Custom Chairs",
  "Bed Frames",
  "Furniture Restoration",
  "Interior Design",
  "Office Furniture",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-soft-black text-cream/80">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <span className="font-serif text-3xl text-cream">
                LADYG<span className="text-terracotta">.</span>
              </span>
              <span className="block font-sans text-xs text-cream/50 uppercase tracking-[0.2em] mt-1">
                Furniture
              </span>
            </Link>
            <p className="font-sans text-sm text-cream/60 leading-relaxed mb-6 max-w-xs">
              Premium Nigerian furniture and upholstery craftsmanship. Creating
              beautiful, comfortable spaces since 2020.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/ladygfurniture?igsh=OXdsMzRvbnVxNG44"
                className="w-9 h-9 rounded-lg bg-cream/5 hover:bg-terracotta flex items-center justify-center text-cream/50 hover:text-cream transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/ladygfurniture"
                className="w-9 h-9 rounded-lg bg-cream/5 hover:bg-terracotta flex items-center justify-center text-cream/50 hover:text-cream transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/ladygfurniture"
                className="w-9 h-9 rounded-lg bg-cream/5 hover:bg-terracotta flex items-center justify-center text-cream/50 hover:text-cream transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-cream uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-sans text-sm text-cream/60 hover:text-terracotta transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-cream uppercase tracking-wider mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="font-sans text-sm text-cream/60">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-cream uppercase tracking-wider mb-5">
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                <span className="font-sans text-sm text-cream/60">
                  7 B A Street, Shagari Estate, Ipaja Lagos, Nigeria.
                </span>
              </li>
              <li>
                <a
                  href="tel:+2347040271685"
                  className="flex items-center gap-3 font-sans text-sm text-cream/60 hover:text-terracotta transition-colors"
                >
                  <Phone className="w-4 h-4 text-terracotta flex-shrink-0" />
                  +234 704 027 1685
                </a>
              </li>
              <li>
                <a
                  href="mailto:kega297@yahoo.com"
                  className="flex items-center gap-3 font-sans text-sm text-cream/60 hover:text-terracotta transition-colors"
                >
                  <Mail className="w-4 h-4 text-terracotta flex-shrink-0" />
                  kega297@yahoo.com
                </a>
              </li>
            </ul>

            {/* WhatsApp */}
            <a
              href="https://wa.me/2347040271685"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 bg-dark-wood hover:bg-dark-wood/90 text-white px-4 py-2.5 rounded-lg font-sans text-xs font-semibold transition-colors duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-sans text-xs text-cream/40 text-center sm:text-left">
              &copy; {new Date().getFullYear()} LADYG-FURNITURE. All rights
              reserved. Designed with care in Lagos, Nigeria.
            </p>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 font-sans text-xs text-cream/40 hover:text-terracotta transition-colors"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
