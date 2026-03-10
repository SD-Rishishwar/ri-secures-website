import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Building2, Home, Briefcase, Factory, HardHat, Users, ShoppingBag, Warehouse,
  ShieldCheck, ChevronRight
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import hospitalImg from "@/assets/services/hospitalguard.png";
import residentialImg from "@/assets/services/residential-security.jpg";
import corporateImg from "@/assets/services/corporate-security.jpg";
import industrialImg from "@/assets/services/industrial-security.jpg";
import constructionImg from "@/assets/services/construction-security.jpg";
import eventImg from "@/assets/services/event-security.jpg";
import mallImg from "@/assets/services/mall-security.jpg";
import warehouseImg from "@/assets/services/warehouse-security.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  {
    icon: Building2,
    title: "Hospital Security Guards",
    image: hospitalImg,
    points: [
      "Security at hospital entry and exit points",
      "Patient and visitor access control",
      "Emergency response support",
      "24/7 guard presence at critical areas",
      "Parking lot security and patrolling",
      "Staff and visitor ID verification"
    ],
  },

  {
    icon: Home,
    title: "Residential Society Security",
    image: residentialImg,
    points: [
      "Gate entry and exit management",
      "24/7 perimeter patrolling",
      "Visitor registration and tracking",
      "CCTV surveillance monitoring",
      "Emergency evacuation assistance",
      "Package and delivery management"
    ],
  },

  {
    icon: Briefcase,
    title: "Corporate Office Security",
    image: corporateImg,
    points: [
      "Reception and lobby security",
      "Employee access card management",
      "Visitor management systems",
      "Floor-level security monitoring",
      "After-hours building security",
      "Executive protection services"
    ],
  },

  {
    icon: Factory,
    title: "Industrial Security Guards",
    image: industrialImg,
    points: [
      "Factory gate access control",
      "Worker safety monitoring",
      "Material movement tracking",
      "Perimeter and fence patrolling",
      "Fire and hazard watch",
      "Shift change security management"
    ],
  },

  {
    icon: HardHat,
    title: "Construction Site Security",
    image: constructionImg,
    points: [
      "Site perimeter fencing security",
      "Material and equipment theft prevention",
      "Worker entry/exit logging",
      "Night watchman services",
      "Safety compliance monitoring",
      "Incident reporting and documentation"
    ],
  },

  {
    icon: Users,
    title: "Event Security Guards",
    image: eventImg,
    points: [
      "Crowd control and management",
      "VIP protection and escort",
      "Entry point screening",
      "Parking and traffic management",
      "Emergency evacuation planning",
      "Stage and backstage security"
    ],
  },

  {
    icon: ShoppingBag,
    title: "Mall & Showroom Security",
    image: mallImg,
    points: [
      "Store entrance security",
      "Loss prevention and anti-shoplifting",
      "Customer assistance and safety",
      "Escalator and elevator monitoring",
      "Emergency exit management",
      "Cash transit escort"
    ],
  },

  {
    icon: Warehouse,
    title: "Warehouse Security Guards",
    image: warehouseImg,
    points: [
      "Inventory protection and monitoring",
      "Loading dock security",
      "24/7 CCTV surveillance",
      "Access point control",
      "Night security patrols",
      "Fire watch and safety compliance"
    ],
  },
];

const Services = () => (
  <Layout>
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Security Services" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85" />
      </div>
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-black text-card mb-4">
          Our Security <span className="text-gradient-gold">Services</span>
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">Comprehensive security guard services tailored for every industry and requirement.</p>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="space-y-16">
          {services.map((service, i) => (
            <motion.div
              id={service.title.toLowerCase().replace(/\s+/g, "-")}
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-gold" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-foreground">{service.title}</h2>
                </div>
                <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
                <ul className="space-y-3 mb-6">
                  {service.points.map((point, j) => (
                    <li key={j} className="flex items-center gap-3 text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button className="bg-navy text-card hover:bg-navy-light font-bold">
                    Get {service.title} <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className={`rounded-xl overflow-hidden shadow-lg`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-[360px] object-contain hover:scale-105 transition duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
