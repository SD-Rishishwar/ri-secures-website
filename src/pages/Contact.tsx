import { useState } from "react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon.");
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50";

  return (
    <Layout>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Contact Us" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/85" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-card mb-4">
            Contact <span className="text-gradient-gold">Us</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">Get in touch with us for professional security guard services.</p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Get In Touch</h2>
              <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
              <p className="text-muted-foreground mb-8">Whether you need security guards for your hospital, office, factory, or any other property, our team is ready to help.</p>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: "Phone", value: "+91 78801 30661\n+91 96968 27577\n+91 75660 72349", href: "tel:+917880130661" },
                  { icon: Mail, label: "Email", value: "info@rishishwarindustry.in", href: "mailto:info@rishishwarindustry.in" },
                  { icon: MapPin, label: "Office Address", value: "1st Floor, Shorted Sqared, Panchwati Vastra Nagar, Roshni Ghar Mohalla,\nLashkar, Gwalior, Madhya Pradesh 474009" },
                  { icon: Clock, label: "Working Hours", value: "Monday - Saturday: 9:00 AM - 6:00 PM\nSunday: Emergency Support Only" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground text-sm mb-1">{item.label}</h3>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-muted-foreground hover:text-gold transition-colors whitespace-pre-line">{item.value}</a>
                      ) : (
                        <p className="text-sm text-muted-foreground whitespace-pre-line">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Map */}
              <div className="mt-8 rounded-xl overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.0!2d78.1828!3d26.2183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDEzJzA1LjkiTiA3OMKwMTAnNTguMSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="RI Securities Office Location"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <SectionHeading title="Send Us a Message" subtitle="Fill out the inquiry form and we'll respond promptly." />
              <form onSubmit={handleSubmit} className="space-y-4 bg-card rounded-xl p-8 border border-border shadow-navy">
                <input type="text" placeholder="Your Name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                <input type="tel" placeholder="Phone Number *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                <input type="email" placeholder="Email Address *" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                <textarea placeholder="Your Message *" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
                <Button type="submit" size="lg" className="w-full bg-gold-gradient text-navy-dark font-bold text-lg hover:opacity-90 shadow-gold">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
