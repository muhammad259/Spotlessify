import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, Minus, Plus, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const extras = [
  { id: "oven", label: "Oven Cleaning", price: 45 },
  { id: "carpet", label: "Carpet Steam", price: 60 },
  { id: "windows", label: "Window Cleaning", price: 40 },
  { id: "fridge", label: "Fridge Cleaning", price: 35 },
  { id: "laundry", label: "Laundry & Ironing", price: 50 },
  { id: "balcony", label: "Balcony Cleaning", price: 30 },
];

export function PriceCalculator() {
  const [bedrooms, setBedrooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [serviceType, setServiceType] = useState<"standard" | "deep" | "endOfLease">("standard");

  const baseRates = { standard: 50, deep: 80, endOfLease: 100 };
  const bathroomRate = { standard: 30, deep: 50, endOfLease: 60 };

  const price = useMemo(() => {
    const base = baseRates[serviceType] * bedrooms + bathroomRate[serviceType] * bathrooms;
    const extrasTotal = selectedExtras.reduce((sum, id) => {
      const e = extras.find((x) => x.id === id);
      return sum + (e?.price ?? 0);
    }, 0);
    return base + extrasTotal;
  }, [bedrooms, bathrooms, selectedExtras, serviceType]);

  const toggleExtra = (id: string) =>
    setSelectedExtras((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const Counter = ({ value, onChange, min = 1, max = 10, label }: { value: number; onChange: (v: number) => void; min?: number; max?: number; label: string }) => (
    <div className="flex flex-col items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="h-10 w-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
          aria-label={`Decrease ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="text-2xl font-bold w-8 text-center">{value}</span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="h-10 w-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
          aria-label={`Increase ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <section id="calculator" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-3">
            <Calculator className="h-4 w-4" /> INSTANT PRICING
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
            Get Your Price in Seconds
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            No hidden fees. Transparent pricing for every service.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-card rounded-2xl shadow-elevated p-6 md:p-10"
        >
          {/* Service type */}
          <div className="flex flex-wrap gap-3 mb-8">
            {(["standard", "deep", "endOfLease"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setServiceType(t)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  serviceType === t
                    ? "gradient-bg text-primary-foreground shadow-soft"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {t === "standard" ? "Standard Clean" : t === "deep" ? "Deep Clean" : "End of Lease"}
              </button>
            ))}
          </div>

          {/* Counters */}
          <div className="flex justify-center gap-12 mb-8">
            <Counter label="Bedrooms" value={bedrooms} onChange={setBedrooms} />
            <Counter label="Bathrooms" value={bathrooms} onChange={setBathrooms} />
          </div>

          {/* Extras */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4">ADD EXTRAS</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {extras.map((e) => {
                const active = selectedExtras.includes(e.id);
                return (
                  <button
                    key={e.id}
                    onClick={() => toggleExtra(e.id)}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-left text-sm transition-all ${
                      active
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    <div
                      className={`h-5 w-5 rounded-md flex items-center justify-center shrink-0 ${
                        active ? "gradient-bg" : "border border-border"
                      }`}
                    >
                      {active && <Check className="h-3 w-3 text-primary-foreground" />}
                    </div>
                    <div className="flex-1">
                      <span className="font-medium">{e.label}</span>
                      <span className="ml-1 text-muted-foreground">+${e.price}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price display */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-xl bg-muted/60 p-6">
            <div>
              <p className="text-sm text-muted-foreground">Estimated Total</p>
              <motion.p
                key={price}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl md:text-5xl font-heading font-extrabold gradient-text"
              >
                ${price}
              </motion.p>
            </div>
            <Button size="lg" className="gap-2 px-8">
              Book Now <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
