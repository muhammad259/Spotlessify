import { motion } from "framer-motion";
import { CalendarCheck, ClipboardCheck, SprayCan, ThumbsUp } from "lucide-react";

const steps = [
  { icon: CalendarCheck, title: "Book Online", desc: "Choose your service, date & time in under 2 minutes." },
  { icon: ClipboardCheck, title: "We Confirm", desc: "Receive instant confirmation with your assigned team." },
  { icon: SprayCan, title: "We Clean", desc: "Our insured professionals arrive on time with all equipment." },
  { icon: ThumbsUp, title: "You Relax", desc: "Enjoy your spotless space. Not happy? We re-clean free." },
];

export function ProcessSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm mb-3 block">HOW IT WORKS</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
            4 Simple Steps
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border" />
              )}
              <div className="h-16 w-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 relative">
                <s.icon className="h-7 w-7 text-primary-foreground" />
                <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-heading font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
