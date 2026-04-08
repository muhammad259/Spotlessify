import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroImg from "@/assets/hero-cleaning.jpg";

const stats = [
  { icon: Star, value: "4.9★", label: "Google Rating" },
  { icon: Shield, value: "100%", label: "Satisfaction" },
  { icon: Clock, value: "Same Day", label: "Available" },
];

export function HeroSection() {
  const navigate = useNavigate();
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Professional cleaning team at work"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/20" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm mb-6">
              <Star className="h-4 w-4 fill-current" />
              #1 Rated Cleaning Service in Australia
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-tight text-primary-foreground mb-6"
          >
            Spotless Homes,{" "}
            <span className="gradient-text">Happy Lives</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-lg"
          >
            Premium residential & commercial cleaning across Sydney, Melbourne & Brisbane. 
            Trusted by 10,000+ happy customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button size="lg" className="text-base px-8 gap-2" onClick={() => navigate("/booking")}>
                Book Now <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base px-8 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
              <a href="#calculator">Get Instant Quote</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-6 md:gap-10"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/20 p-2 backdrop-blur-sm">
                  <s.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-lg font-bold text-primary-foreground">{s.value}</p>
                  <p className="text-xs text-primary-foreground/60">{s.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
