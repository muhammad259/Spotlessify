import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Mitchell",
    location: "Sydney",
    rating: 5,
    text: "Absolutely brilliant! The team was professional, thorough, and my apartment has never looked this clean. Got my full bond back!",
  },
  {
    name: "James Chen",
    location: "Melbourne",
    rating: 5,
    text: "Been using Spotlessify for 6 months now. Consistently excellent service. The booking system is so easy and the cleaners are always on time.",
  },
  {
    name: "Emma Thompson",
    location: "Brisbane",
    rating: 5,
    text: "The deep cleaning service exceeded all expectations. They even cleaned behind the fridge and oven. Highly recommend for anyone moving in!",
  },
  {
    name: "David Kumar",
    location: "Sydney",
    rating: 5,
    text: "Our office has never looked better. The team is reliable, uses eco-friendly products, and the after-hours service is perfect for us.",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm mb-3 block">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
            Loved by 10,000+ Customers
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 font-semibold">4.9</span>
            <span className="text-muted-foreground text-sm ml-1">on Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border/50"
            >
              <Quote className="h-8 w-8 text-primary/20 mb-3" />
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-sm">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
