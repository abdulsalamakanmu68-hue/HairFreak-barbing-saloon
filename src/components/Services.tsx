import { GiBeard, GiHairStrands, GiComb } from "react-icons/gi";
import { PiScissorsBold } from "react-icons/pi";
import { IconType } from "react-icons";

interface Service {
  icon: IconType;
  title: string;
  description: string;
  price: string;
}

const services: Service[] = [
  {
    icon: GiBeard,
    title: "Men's Haircut",
    description: "Precision cuts, classic fades and modern styles tailored to your look.",
    price: "From ₦3,000",
  },
  {
    icon: PiScissorsBold,
    title: "Women's Styling",
    description: "Cuts, blowouts and signature styles crafted to turn heads.",
    price: "From ₦8,000",
  },
  {
    icon: GiHairStrands,
    title: "Braiding and Locking",
    description: "Box braids, cornrows, dread locks, knotless and protective styles done right.",
    price: "From ₦10,000",
  },
  {
    icon: GiComb,
    title: "Hair Treatment",
    description: "Nourishing treatments to restore shine, strength and softness.",
    price: "From ₦7,000",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 sm:py-32 bg-gradient-dark relative">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-4">
            — Our Services
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Signature <span className="text-gradient-gold">treatments</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            From sharp cuts to creative styles — pick your moment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-gold/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-gold"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gold/5 group-hover:bg-gold/10 transition-colors" />

              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gradient-gold transition-all duration-500">
                  <s.icon className="w-7 h-7 text-gold group-hover:text-primary-foreground transition-colors" />
                </div>

                <h3 className="font-display text-2xl font-bold mb-3">
                  {s.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {s.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border/60">
                  <span className="text-gold font-semibold text-sm">
                    {s.price}
                  </span>
                  <span className="text-xs text-muted-foreground group-hover:text-gold transition-colors">
                    Book →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
