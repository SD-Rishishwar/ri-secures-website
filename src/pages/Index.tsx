import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Shield, ShieldCheck, Clock, Zap, Users, Award, Settings,
  Building2, Factory, Home, Briefcase, Warehouse, ShoppingBag, GraduationCap, Hotel, Landmark, HardHat,
  Lock, AlertTriangle, Flame, UsersRound, Monitor, ClipboardList,
  Star, ChevronRight
} from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/hero-bg.jpg";
import aboutTeam from "@/assets/about-team.jpg";
import training from "@/assets/training.jpg";
import { useState } from "react";
import { toast } from "sonner";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const services = [
  { icon: Building2, title: "Hospital Security Guards", desc: "Trained guards for patient safety, visitor control, and emergency response at healthcare facilities." },
  { icon: Home, title: "Residential Society Security", desc: "24/7 gate security, patrolling, and visitor management for residential complexes." },
  { icon: Briefcase, title: "Corporate Office Security", desc: "Professional security for office buildings including access control and surveillance." },
  { icon: Factory, title: "Industrial Security Guards", desc: "Factory and plant security with focus on safety compliance and asset protection." },
  { icon: HardHat, title: "Construction Site Security", desc: "Site perimeter security, material theft prevention, and worker safety management." },
  { icon: Users, title: "Event Security Guards", desc: "Crowd management, VIP protection, and safety coordination for events of all sizes." },
  { icon: ShoppingBag, title: "Mall & Showroom Security", desc: "Retail security including loss prevention, customer safety, and emergency evacuation." },
  { icon: Warehouse, title: "Warehouse Security Guards", desc: "Inventory protection, loading dock security, and 24/7 surveillance for warehouses." },
];

const whyChoose = [
  { icon: Award, title: "Professionally Trained Guards" },
  { icon: ShieldCheck, title: "Background Verified Staff" },
  { icon: Clock, title: "24/7 Security Coverage" },
  { icon: Zap, title: "Quick Guard Deployment" },
  { icon: Shield, title: "Reliable Security Solutions" },
  { icon: Users, title: "Experienced Security Personnel" },
  { icon: Settings, title: "Modern Security Management" },
];

const industries = [
  { icon: Building2, name: "Hospitals" },
  { icon: Factory, name: "Factories" },
  { icon: Home, name: "Residential Buildings" },
  { icon: Briefcase, name: "Corporate Offices" },
  { icon: Warehouse, name: "Warehouses" },
  { icon: ShoppingBag, name: "Shopping Malls" },
  { icon: GraduationCap, name: "Schools & Colleges" },
  { icon: Hotel, name: "Hotels" },
  { icon: Landmark, name: "Banks" },
  { icon: HardHat, name: "Construction Sites" },
];

const trainingTopics = [
  { icon: Lock, title: "Access Control", desc: "Systematic visitor screening and access management procedures." },
  { icon: AlertTriangle, title: "Emergency Response", desc: "Rapid response protocols for various emergency situations." },
  { icon: Flame, title: "Fire Safety Training", desc: "Fire prevention, evacuation procedures, and firefighting basics." },
  { icon: UsersRound, title: "Crowd Management", desc: "Techniques for managing large crowds and preventing stampedes." },
  { icon: Monitor, title: "CCTV Monitoring", desc: "Surveillance system operation and threat identification skills." },
  { icon: ClipboardList, title: "Visitor Management", desc: "Efficient visitor logging, verification, and tracking systems." },
];

const testimonials = [
  { name: "Dr. Rajesh Kumar", company: "City Hospital, Delhi", rating: 5, review: "RI Securities provides exceptional hospital security. Their guards are professional, well-trained, and handle sensitive situations with care. Highly recommended for healthcare facilities." },
  { name: "Anita Sharma", company: "Green Valley Residences", rating: 5, review: "Our residential complex has never felt safer. The guards are punctual, courteous, and very vigilant. RI Securities has exceeded our expectations in every way." },
  { name: "Vikram Singh", company: "TechPark Industries", rating: 5, review: "We've been using RI Securities for our factory security for over 2 years. Their industrial security expertise and quick response to incidents is outstanding." },
  { name: "Priya Mehta", company: "Horizon Mall", rating: 4, review: "Professional and reliable mall security services. Their guards handle crowd management beautifully during peak hours and festival seasons." },
];

const HomePage = () => {
  const [quoteForm, setQuoteForm] = useState({
    name: "", company: "", phone: "", location: "", guards: "", propertyType: "",
  });

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll contact you shortly with a quote.");
    setQuoteForm({ name: "", company: "", phone: "", location: "", guards: "", propertyType: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Professional Security Guards" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/80" />
        </div>
        <div className="relative container mx-auto px-4 py-20 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-card mb-6 leading-tight">
              Professional Security Guard{" "}
              <span className="text-gradient-gold">Services</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted max-w-3xl mx-auto mb-10 leading-relaxed">
              Providing trained and reliable security guards for hospitals, offices, factories, residential buildings and commercial properties.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gold-gradient text-navy-dark font-bold text-lg px-8 hover:opacity-90 shadow-gold">
                  Get Security Guards
                </Button>
              </Link>
              <a href="#quote-form">
                <Button size="lg" variant="outline" className="border-gold text-gold hover:bg-gold/10 font-bold text-lg px-8">
                  Request a Quote
                </Button>
              </a>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-card/30 text-card hover:bg-card/10 font-bold text-lg px-8">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                About <span className="text-gold">RI Securities</span>
              </h2>
              <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
              <p className="text-muted-foreground mb-4 leading-relaxed">
                RI Securities is a leading professional security services company dedicated to providing top-tier security guard solutions across India. With years of industry experience, we deliver trained, background-verified security personnel to protect your people, property, and assets.
              </p>
              <ul className="space-y-3">
                {["Professional security services tailored to your needs", "Extensively trained and certified guards", "Thorough background verification of all staff", "Reliable 24/7 protection and monitoring"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <ShieldCheck className="h-5 w-5 text-gold shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-block mt-6">
                <Button className="bg-navy text-card hover:bg-navy-light font-bold">
                  Learn More About Us <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <img src={aboutTeam} alt="RI Securities Team" className="rounded-xl shadow-navy w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Security Services" subtitle="Comprehensive security guard solutions for every industry and requirement." />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-card rounded-xl p-6 border border-border hover:border-gold/30 hover:shadow-gold transition-all group">
                <div className="w-14 h-14 rounded-lg bg-navy/10 flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors">
                  <s.icon className="h-7 w-7 text-navy group-hover:text-gold transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
                <Link to="/services" className="text-gold text-sm font-semibold hover:underline inline-flex items-center gap-1">
                  Learn More <ChevronRight className="h-3 w-3" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-navy-gradient">
        <div className="container mx-auto px-4">
          <SectionHeading title="Why Choose RI Securities" subtitle="Trusted by businesses across India for reliable, professional security services." light />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="text-center p-6 rounded-xl bg-navy-light/30 border border-navy-light/30 hover:border-gold/30 transition-all">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-heading font-bold text-card">{item.title}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <SectionHeading title="Industries We Serve" subtitle="Providing specialized security solutions across diverse sectors." />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Link to="/industries" className="flex flex-col items-center gap-3 p-6 rounded-xl bg-background border border-border hover:border-gold/30 hover:shadow-gold transition-all group">
                  <ind.icon className="h-10 w-10 text-navy group-hover:text-gold transition-colors" />
                  <span className="text-sm font-semibold text-foreground text-center">{ind.name}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Training */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src={training} alt="Security Guard Training" className="rounded-xl shadow-navy w-full" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Security Guard <span className="text-gold">Training Program</span>
              </h2>
              <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
              <p className="text-muted-foreground mb-6">Our guards undergo rigorous training programs to ensure they meet the highest professional standards.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {trainingTopics.map((t, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
                    <t.icon className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-heading font-bold text-sm text-foreground">{t.title}</h4>
                      <p className="text-xs text-muted-foreground">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-navy-gradient">
        <div className="container mx-auto px-4">
          <SectionHeading title="Client Testimonials" subtitle="What our valued clients say about our security services." light />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-navy-light/40 border border-navy-light/40 rounded-xl p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`h-4 w-4 ${j < t.rating ? "text-gold fill-gold" : "text-navy-light"}`} />
                  ))}
                </div>
                <p className="text-sm text-muted mb-4 italic">"{t.review}"</p>
                <div>
                  <p className="font-heading font-bold text-card text-sm">{t.name}</p>
                  <p className="text-xs text-gold">{t.company}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote-form" className="py-20 bg-card">
        <div className="container mx-auto px-4 max-w-2xl">
          <SectionHeading title="Need Security Guards?" subtitle="Fill out this form and we'll get back to you with a customized security quote." />
          <form onSubmit={handleQuoteSubmit} className="space-y-4 bg-background rounded-xl p-8 border border-border shadow-navy">
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name *" required value={quoteForm.name} onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              <input type="text" placeholder="Company Name" value={quoteForm.company} onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="tel" placeholder="Phone Number *" required value={quoteForm.phone} onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              <input type="text" placeholder="Location *" required value={quoteForm.location} onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="number" placeholder="Number of Guards Required *" required value={quoteForm.guards} onChange={(e) => setQuoteForm({ ...quoteForm, guards: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50" />
              <select value={quoteForm.propertyType} onChange={(e) => setQuoteForm({ ...quoteForm, propertyType: e.target.value })} required className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50">
                <option value="">Type of Property *</option>
                <option value="hospital">Hospital</option>
                <option value="residential">Residential Building</option>
                <option value="office">Corporate Office</option>
                <option value="factory">Factory / Industrial</option>
                <option value="warehouse">Warehouse</option>
                <option value="mall">Mall / Showroom</option>
                <option value="construction">Construction Site</option>
                <option value="event">Event</option>
                <option value="other">Other</option>
              </select>
            </div>
            <Button type="submit" size="lg" className="w-full bg-gold-gradient text-navy-dark font-bold text-lg hover:opacity-90 shadow-gold">
              Request Free Quote
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
