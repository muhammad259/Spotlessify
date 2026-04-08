import { motion } from "framer-motion";
import { Home, Building2, Sparkles, Key, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Home Cleaning",
    desc: "Regular domestic cleaning tailored to your home. Weekly, fortnightly or one-off.",
    price: "From $120",
    features: ["All rooms cleaned", "Kitchen & bathroom focus", "Eco-friendly products"],
  },
  {
    icon: Key,
    title: "End of Lease",
    desc: "Bond-back guarantee cleaning for tenants moving out. 72hr re-clean warranty.",
    price: "From $250",
    features: ["Bond back guarantee", "Full property clean", "72hr re-clean policy"],
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    desc: "Intensive top-to-bottom cleaning for homes needing extra attention.",
    price: "From $200",
    features: ["Behind appliances", "Inside cabinets", "Baseboards & vents"],
  },
  {
    icon: Building2,
    title: "Office Cleaning",
    desc: "Professional commercial cleaning for offices, retail & medical facilities.",
    price: "From $180",
    features: ["After-hours available", "Daily or weekly plans", "OH&S compliant"],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm mb-3 block">OUR SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
            Professional Cleaning Solutions
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            From regular home cleaning to end-of-lease and commercial — we've got you covered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 hover:border-primary/30 flex flex-col"
            >
              <div className="h-12 w-12 rounded-xl gradient-bg flex items-center justify-center mb-5">
                <s.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-heading font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{s.desc}</p>
              <ul className="space-y-2 mb-5">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                <span className="font-heading font-bold text-primary">{s.price}</span>
                <Button variant="ghost" size="sm" className="gap-1 text-primary hover:text-primary">
                  Details <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
