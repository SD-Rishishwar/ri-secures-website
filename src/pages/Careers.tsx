import { useState } from "react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Briefcase, Upload } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Careers = () => {
  const [form, setForm] = useState({
    fullName: "", phone: "", age: "", experience: "", location: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted successfully! We will contact you soon.");
    setForm({ fullName: "", phone: "", age: "", experience: "", location: "" });
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50";

  return (
    <Layout>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Careers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy-dark/85" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-card mb-4">
            Join Our <span className="text-gradient-gold">Team</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">Apply for security guard positions and build a rewarding career with RI Securities.</p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                <Briefcase className="inline h-8 w-8 text-gold mr-2" />
                Security Guard Positions
              </h2>
              <div className="w-20 h-1 bg-gold-gradient rounded-full mb-6" />
              <p className="text-muted-foreground mb-6">We are always looking for dedicated, disciplined, and reliable individuals to join our security team. If you have a passion for safety and security, apply now!</p>
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-foreground">Requirements:</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  {[
                    "Minimum age: 18 years",
                    "Physically fit and healthy",
                    "Valid government-issued ID proof",
                    "Clean background record",
                    "Basic literacy and communication skills",
                    "Prior security experience preferred but not required",
                    "Willingness to work in shifts",
                  ].map((r, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
                <h3 className="font-heading font-bold text-foreground mt-6">Benefits:</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  {[
                    "Competitive salary packages",
                    "Professional training provided",
                    "Uniform and equipment supplied",
                    "Health insurance coverage",
                    "Growth opportunities within the company",
                  ].map((b, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div>
              <SectionHeading title="Apply Now" subtitle="Fill out the form below to apply for a security guard position." />
              <form onSubmit={handleSubmit} className="space-y-4 bg-card rounded-xl p-8 border border-border shadow-navy">
                <input type="text" placeholder="Full Name *" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className={inputClass} />
                <input type="tel" placeholder="Phone Number *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" placeholder="Age *" required min={18} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className={inputClass} />
                  <input type="text" placeholder="Experience (years)" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className={inputClass} />
                </div>
                <input type="text" placeholder="Current Location *" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} />
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Upload className="inline h-4 w-4 mr-1" /> Upload ID Proof
                  </label>
                  <input type="file" accept="image/*,.pdf" className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gold/10 file:text-gold file:font-semibold hover:file:bg-gold/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Upload className="inline h-4 w-4 mr-1" /> Upload Resume
                  </label>
                  <input type="file" accept=".pdf,.doc,.docx" className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gold/10 file:text-gold file:font-semibold hover:file:bg-gold/20" />
                </div>
                <Button type="submit" size="lg" className="w-full bg-gold-gradient text-navy-dark font-bold text-lg hover:opacity-90 shadow-gold">
                  Submit Application
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Careers;
