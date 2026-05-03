import { Award, Sparkles, Users } from "lucide-react";

const stats = [
  { icon: Users, value: "5K+", label: "Happy Clients" },
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Sparkles, value: "20+", label: "Expert Stylists" },
];

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold text-sm font-medium tracking-widest uppercase mb-4">
              — About Us
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Crafting confidence,
              <br />
              <span className="text-gradient-gold">one cut at a time.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At <span className="text-foreground font-medium">Hair Freak Unisex Salon</span>,
              we don't just cut hair — we craft style. Our team of seasoned
              professionals blends classic technique with modern trends to
              bring out the best in every client.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From precision fades to elegant braids, every service is
              delivered in a relaxed, premium environment built around you.
              Walk in as you are. Walk out unforgettable.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="group relative p-6 rounded-2xl bg-card border border-border hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <s.icon className="w-6 h-6 text-gold" />
                </div>
                <div className="font-display text-3xl font-bold text-gradient-gold mb-1">
                  {s.value}
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
