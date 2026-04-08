import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTABanner() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="gradient-bg rounded-3xl p-8 md:p-14 text-center text-primary-foreground"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-4">
            Ready for a Spotless Home?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
            Book today and get 15% off your first clean. No contracts, cancel anytime.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild className="gap-2 px-8 text-base">
              <a href="#calculator">
                Get Instant Quote <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="gap-2 px-8 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
              <a href="tel:+611300123456">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
