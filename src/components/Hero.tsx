import heroImage from "@/assets/hero-salon.jpg";
import { Calendar, MapPin } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Hair+Freak+Unisex+Salon";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hair Freak Unisex Salon interior"
          className="w-full h-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="absolute inset-0 bg-radial-gold" />
      </div>

      <div className="container relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-medium tracking-widest uppercase mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-glow-pulse" />
            Premium Unisex Salon
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-6 animate-fade-in-up">
            Look Sharp.
            <br />
            <span className="text-gradient-gold">Feel Confident.</span>
          </h1>

          <p
            className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-10 animate-fade-in-up"
            style={{ animationDelay: "0.2s", opacity: 0 }}
          >
            Expert grooming, styling and care for men and women. Where every
            cut tells a story and every visit feels like a ritual.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.4s", opacity: 0 }}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-gold text-primary-foreground font-semibold hover:shadow-gold hover:scale-105 transition-all duration-300"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-gold/40 text-foreground font-semibold hover:border-gold hover:bg-gold/5 transition-all duration-300"
            >
              <MapPin className="w-5 h-5 text-gold" />
              Get Directions
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground text-xs tracking-widest uppercase animate-fade-in" style={{ animationDelay: "1s" }}>
        Scroll
      </div>
    </section>
  );
};

export default Hero;
