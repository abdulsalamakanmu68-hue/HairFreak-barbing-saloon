import { MapPin, Navigation } from "lucide-react";

const MAPS_EMBED =
  "https://www.google.com/maps?q=Lagos,Nigeria&output=embed";
const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Hair+Freak+Unisex+Salon";

const Location = () => {
  return (
    <section id="location" className="py-24 sm:py-32 bg-gradient-dark">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-sm font-medium tracking-widest uppercase mb-4">
              — Visit Us
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find your <span className="text-gradient-gold">chair.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Step into our space and experience the Hair Freak difference.
              We're easy to find and easier to fall in love with.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Hair Freak Unisex Salon</p>
                  <p className="text-sm text-muted-foreground">
                    Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>

            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-gold text-primary-foreground font-semibold hover:shadow-gold hover:scale-105 transition-all duration-300"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-border shadow-elegant aspect-[4/3] lg:aspect-square">
            <div className="absolute inset-0 ring-1 ring-gold/20 rounded-2xl pointer-events-none z-10" />
            <iframe
              title="Hair Freak Unisex Salon Location"
              src={MAPS_EMBED}
              className="w-full h-full grayscale-[40%] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
