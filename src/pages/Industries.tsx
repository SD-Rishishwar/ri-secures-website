import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Building2, Factory, Home, Briefcase, Warehouse, ShoppingBag, GraduationCap, Hotel, Landmark, HardHat,
  ChevronRight, ShieldCheck
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const industries = [
  { icon: Building2, name: "Hospitals", desc: "Comprehensive hospital security including entry control, patient safety, emergency support, and parking security. Our guards are trained in healthcare-specific protocols.", features: ["Entry & exit access control", "Emergency response readiness", "Patient & visitor management", "Ambulance area security"] },
  { icon: Factory, name: "Factories", desc: "Industrial-grade security for manufacturing plants and factories. We protect assets, monitor worker safety, and prevent unauthorized access.", features: ["Gate access management", "Material movement tracking", "Fire & hazard monitoring", "CCTV surveillance"] },
  { icon: Home, name: "Residential Buildings", desc: "Round-the-clock security for housing societies and apartment complexes. Our guards ensure safe living environments.", features: ["24/7 gate security", "Visitor registration system", "Night patrolling", "Emergency response"] },
  { icon: Briefcase, name: "Corporate Offices", desc: "Professional security for corporate campuses and office buildings with focus on access control and employee safety.", features: ["Reception security", "Access card management", "Floor-level monitoring", "After-hours security"] },
  { icon: Warehouse, name: "Warehouses", desc: "Protecting inventory, equipment, and goods in storage facilities with comprehensive surveillance and access control.", features: ["Inventory protection", "Loading dock security", "Night watch services", "Fire safety monitoring"] },
  { icon: ShoppingBag, name: "Shopping Malls", desc: "Retail security covering loss prevention, crowd management, and customer safety in shopping complexes.", features: ["Anti-shoplifting measures", "Crowd management", "Parking security", "Emergency evacuation"] },
  { icon: GraduationCap, name: "Schools & Colleges", desc: "Campus security focused on student safety, visitor screening, and maintaining a secure educational environment.", features: ["Campus perimeter security", "Student safety protocols", "Visitor screening", "Event security"] },
  { icon: Hotel, name: "Hotels", desc: "Hospitality security blending guest safety with discreet, professional protection for hotel properties.", features: ["Guest safety & privacy", "Lobby & entrance security", "Parking management", "VIP protection"] },
  { icon: Landmark, name: "Banks", desc: "High-security protection for banking institutions with armed and unarmed guard options.", features: ["Branch entrance security", "ATM security", "Cash transit escort", "Vault area monitoring"] },
  { icon: HardHat, name: "Construction Sites", desc: "Construction site security preventing theft, ensuring worker safety, and controlling access to active sites.", features: ["Equipment protection", "Worker access control", "Night security", "Safety compliance"] },
];

const Industries = () => (
  <Layout>
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Industries We Serve" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85" />
      </div>
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-black text-card mb-4">
          Industries We <span className="text-gradient-gold">Serve</span>
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">Specialized security solutions across diverse industry sectors.</p>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((ind, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-card border border-border rounded-xl p-8 hover:border-gold/30 hover:shadow-gold transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                  <ind.icon className="h-6 w-6 text-gold" />
                </div>
                <h2 className="text-xl font-heading font-bold text-foreground">{ind.name}</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{ind.desc}</p>
              <ul className="space-y-2 mb-4">
                {ind.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="h-3 w-3 text-gold shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button variant="outline" size="sm" className="border-gold text-gold hover:bg-gold/10 font-semibold">
                  Get Guards <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Industries;
