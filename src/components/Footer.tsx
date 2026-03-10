import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-navy-dark text-muted">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <img src={logo} alt="RI Securities" className="h-16 w-auto mb-4" />
            <p className="text-sm leading-relaxed opacity-80">
              RI Securities is a leading professional security guard services company providing trained, background-verified security personnel for hospitals, offices, factories, residential buildings and commercial properties across India.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-navy-light/50 flex items-center justify-center text-gold hover:bg-gold hover:text-navy-dark transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gold font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Hospital Security Guards", link: "/services#hospital-security-guards" },
                { name: "Residential Society Security", link: "/services#residential-society-security" },
                { name: "Corporate Office Security", link: "/services#corporate-office-security" },
                { name: "Industrial Security Guards", link: "/services#industrial-security-guards" },
                { name: "Construction Site Security", link: "/services#construction-site-security" },
                { name: "Event Security Guards", link: "/services#event-security-guards" },
                { name: "Mall & Showroom Security", link: "/services#mall-&-showroom-security" },
                { name: "Warehouse Security Guards", link: "/services#warehouse-security-guards" },
              ].map((s) => (
                <li key={s.name}>
                  <Link
                    to={s.link}
                    onClick={() => window.scrollTo(0, 0)}
                    className="hover:text-gold transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-heading font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Industries", path: "/industries" },
                { label: "Gallery", path: "/gallery" },
                { label: "Careers", path: "/careers" },
                { label: "Contact Us", path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold font-heading font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-gold mt-1 shrink-0" />
                <div>
                  <a href="tel:+917880130661" className="hover:text-gold transition-colors">+91 78801 30661</a><br />
                  <a href="tel:+919696827577" className="hover:text-gold transition-colors">+91 96968 27577</a><br />
                  <a href="tel:+917566072349" className="hover:text-gold transition-colors">+91 75660 72349</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-gold mt-1 shrink-0" />
                <a href="mailto:info@rishishwarindustry.in" className="hover:text-gold transition-colors">info@rishishwarindustry.in</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold mt-1 shrink-0" />
                <span>1st Floor, Shorted Sqared, Panchwati Vastra Nagar, Roshni Ghar Mohalla, Lashkar, Gwalior, Madhya Pradesh 474009</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-light/30">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-xs opacity-70">
          <p>&copy; {new Date().getFullYear()} RI Securities. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
