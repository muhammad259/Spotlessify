import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export function ContactSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Message Sent!", description: "We'll get back to you within 2 hours." });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm mb-3 block">GET IN TOUCH</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Contact Us</h2>
          <p className="text-muted-foreground">Free quotes within 30 minutes. Available 7 days a week.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6 mb-8">
              {[
                { icon: Phone, label: "1300 123 456", sub: "Mon–Sat 7am–8pm" },
                { icon: Mail, label: "hello@spotlessify.com.au", sub: "We reply within 2 hours" },
                { icon: MapPin, label: "Sydney · Melbourne · Brisbane", sub: "Servicing all metro areas" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                    <c.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold">{c.label}</p>
                    <p className="text-sm text-muted-foreground">{c.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-card h-48 bg-muted flex items-center justify-center">
              <iframe
                title="Service Area Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424146.10282780815!2d150.65178895!3d-33.847926449999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129838f39a743f%3A0x3017d681632a850!2sSydney%20NSW!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-8 shadow-card space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="First Name" required />
                <Input placeholder="Last Name" required />
              </div>
              <Input type="email" placeholder="Email Address" required />
              <Input type="tel" placeholder="Phone Number" />
              <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground">
                <option value="">Select Service</option>
                <option>Home Cleaning</option>
                <option>End of Lease</option>
                <option>Deep Cleaning</option>
                <option>Office Cleaning</option>
              </select>
              <Textarea placeholder="Tell us about your cleaning needs..." rows={4} />
              <Button type="submit" className="w-full gap-2" size="lg" disabled={loading}>
                {loading ? "Sending..." : <>Send Message <Send className="h-4 w-4" /></>}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
