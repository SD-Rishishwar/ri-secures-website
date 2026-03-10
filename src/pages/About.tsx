import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { ShieldCheck, Target, Eye, Award, Users, Clock, CheckCircle } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import training from "@/assets/training.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import sudarshan from "@/assets/Sd soni Image.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => (
  <Layout>
    {/* Hero Banner */}
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="About RI Securities" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85" />
      </div>
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-black text-card mb-4">
          About <span className="text-gradient-gold">RI Securities</span>
        </h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">Learn about our commitment to providing world-class security guard services across India.</p>
      </div>
    </section>

    {/* Company Introduction */}
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Who We Are</h2>
            <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
            <p className="text-muted-foreground mb-4 leading-relaxed">RI Securities was founded with a single mission: to make professional security services accessible to every business and community. Today, we are one of the most trusted security guard companies in India.</p>
            <p className="text-muted-foreground mb-4 leading-relaxed">Our team consists of highly trained, background-verified security professionals who bring discipline, vigilance, and professionalism to every assignment. From hospitals and corporate offices to residential complexes and industrial facilities, we provide customized security solutions.</p>
            <p className="text-muted-foreground leading-relaxed">We believe that security is not just about guarding premises — it's about creating an environment where people feel safe, protected, and confident.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={aboutTeam} alt="RI Securities Team" className="rounded-xl shadow-navy w-full" />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 bg-navy-gradient">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-navy-light/30 border border-navy-light/40 rounded-xl p-8">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4">
              <Target className="h-7 w-7 text-gold" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-card mb-4">Our Mission</h3>
            <p className="text-muted leading-relaxed">To provide reliable, professional, and affordable security guard services that protect lives, property, and assets. We are committed to delivering security solutions that exceed client expectations through continuous training, innovation, and integrity.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-navy-light/30 border border-navy-light/40 rounded-xl p-8">
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4">
              <Eye className="h-7 w-7 text-gold" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-card mb-4">Our Vision</h3>
            <p className="text-muted leading-relaxed">To become India's most trusted and preferred security services provider, setting industry benchmarks in guard training, service quality, and client satisfaction. We envision a safer India powered by professional security solutions.</p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Security Standards */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading title="Our Security Standards" subtitle="We maintain the highest standards in every aspect of our security operations." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, title: "Background Verification", desc: "Every guard undergoes thorough police verification, identity checks, and reference validation." },
            { icon: Award, title: "Certified Training", desc: "All guards complete our comprehensive training program covering all security protocols." },
            { icon: Users, title: "Experienced Personnel", desc: "We recruit experienced security professionals with proven track records." },
            { icon: Clock, title: "24/7 Monitoring", desc: "Round-the-clock supervision and support for all deployed guards." },
            { icon: CheckCircle, title: "Quality Assurance", desc: "Regular performance reviews and surprise inspections to maintain service quality." },
            { icon: Target, title: "Customized Solutions", desc: "Security plans tailored specifically to each client's unique requirements." },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card border border-border rounded-xl p-6 hover:border-gold/30 transition-all">
              <item.icon className="h-8 w-8 text-gold mb-4" />
              <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Leadership Team */}
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <SectionHeading title="Our Leadership" subtitle="Meet the people driving RI Securities forward." />
        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { name: "Dinesh Kumar Sharma", role: "Director" },
            { name: "Harsh Raj Sharma", role: "Managing Director" },
            { name: "Sudarshan Soni", role: "Branch Head", image: sudarshan },
          ].map((person, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center bg-background border border-border rounded-xl p-8 hover:border-gold/30 transition-all">
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4">
                {person.image ? (
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gold/10 flex items-center justify-center">
                    <Users className="h-10 w-10 text-gold" />
                  </div>
                )}
              </div>
              <h3 className="font-heading font-bold text-foreground text-lg">{person.name}</h3>
              <p className="text-sm text-gold mt-1">{person.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Guard Training */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Guard Training System</h2>
            <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
            <p className="text-muted-foreground mb-6">Every RI Securities guard completes a rigorous multi-phase training program before deployment.</p>
            <ul className="space-y-3">
              {[
                "Physical fitness and discipline training",
                "Security protocols and standard operating procedures",
                "First aid and emergency response",
                "Communication and reporting skills",
                "Legal aspects of private security",
                "Technology and surveillance systems",
                "Customer service and soft skills",
                "Specialized industry-specific training",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-gold shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <img src={training} alt="Guard Training" className="rounded-xl shadow-navy w-full" />
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
