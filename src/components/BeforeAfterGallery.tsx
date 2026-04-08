import { motion } from "framer-motion";
import { Images } from "lucide-react";
import kitchenImg from "@/assets/before-after-kitchen.jpg";
import bathroomImg from "@/assets/before-after-bathroom.jpg";
import livingImg from "@/assets/before-after-living.jpg";

const gallery = [
  { src: kitchenImg, label: "Kitchen Transformation", w: 1200, h: 800 },
  { src: bathroomImg, label: "Bathroom Revival", w: 1200, h: 800 },
  { src: livingImg, label: "Living Room Makeover", w: 1200, h: 800 },
];

export function BeforeAfterGallery() {
  return (
    <section id="gallery" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-3">
            <Images className="h-4 w-4" /> BEFORE & AFTER
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
            See the Difference
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Real results from our professional cleaning team.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {gallery.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all"
            >
              <div className="relative overflow-hidden">
                <img
                  src={g.src}
                  alt={g.label}
                  loading="lazy"
                  width={g.w}
                  height={g.h}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-card p-4 text-center">
                <h3 className="font-heading font-semibold">{g.label}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
