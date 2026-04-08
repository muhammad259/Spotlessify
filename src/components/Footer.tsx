import { Sparkles } from "lucide-react";

const links = {
  Services: ["Home Cleaning", "End of Lease", "Deep Cleaning", "Office Cleaning"],
  Company: ["About Us", "Our Team", "Careers", "Blog"],
  Support: ["Contact", "FAQs", "Service Areas", "Privacy Policy"],
  Cities: ["Sydney", "Melbourne", "Brisbane", "Perth"],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground/80 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-lg font-heading font-bold text-primary-foreground">Spotlessify</span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Australia's trusted premium cleaning service. Insured, vetted & eco-friendly.
            </p>
          </div>
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-heading font-semibold text-primary-foreground mb-4 text-sm">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Spotlessify Services. All rights reserved. ABN 12 345 678 901
        </div>
      </div>
    </footer>
  );
}
