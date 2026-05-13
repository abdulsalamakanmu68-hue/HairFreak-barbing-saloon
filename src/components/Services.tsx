import { useState } from "react";
import { GiBeard, GiHairStrands } from "react-icons/gi";
import { PiScissorsBold } from "react-icons/pi";
import { IconType } from "react-icons";
import { X } from "lucide-react";

// Import your images (adjust paths as needed)
import womensBraiding from "../assets/femalepic1.jpg";
import locbraid from "../assets/locs1.jpg";
import locbraids from "../assets/locs2.jpg";
import menshair from "../assets/hairpic1.jpeg";
import menshair1 from "../assets/hairpic2.jpeg";
import menshair2 from "../assets/hairpic3.jpeg";
import menshair3 from "../assets/hairpic4.jpeg";

interface Service {
  icon: IconType;
  title: string;
  description: string;
  price: string;
  images: string[];
}

const services: Service[] = [
  {
    icon: GiBeard,
    title: "Men's Haircut",
    description: "Precision cuts, tints, classic fades and modern styles tailored to your look.",
    price: "From ₦3,000",
    images: [ menshair, menshair1, menshair2, menshair3],
  },
  {
    icon: PiScissorsBold,
    title: "Women's cuts",
    description: "Cuts, blowouts and signature styles crafted to turn heads.",
    price: "From ₦8,000",
    images: [womensBraiding, menshair1 ] // Add women's styling images here
  },
  {
    icon: GiHairStrands,
    title: "Braiding and Locking",
    description: "Box braids, cornrows, dread locks, knotless and protective styles done right.",
    price: "From ₦20,000",
    images: [locbraid, locbraids],
  },
];

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

const GalleryModal = ({ isOpen, onClose, service }: GalleryModalProps) => {
  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-3xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-card/95 backdrop-blur border-b border-border">
          <div>
            <h3 className="font-display text-2xl font-bold text-gradient-gold">
              {service.title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              {service.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors"
          >
            <X className="w-5 h-5 text-gold" />
          </button>
        </div>

        {/* Image Gallery */}
        <div className="p-6">
          {service.images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.images.map((img, index) => (
                <div 
                  key={index}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-border hover:border-gold/50 transition-all duration-300"
                >
                  <img
                    src={img}
                    alt={`${service.title} style ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">
                      Style {index + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                Gallery coming soon for {service.title}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 p-6 bg-card/95 backdrop-blur border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-gold font-semibold text-lg">
              {service.price}
            </span>
            <a
              href="#contact"
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-gradient-gold text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookClick = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedService(null), 300);
  };

  return (
    <>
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative h-full p-8 rounded-2xl bg-card border border-border hover:border-gold/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-gold"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gold/5 group-hover:bg-gold/10 transition-colors" />

                <div className="relative flex h-full flex-col">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gradient-gold transition-all duration-500">
                    <s.icon className="w-7 h-7 text-gold group-hover:text-primary-foreground transition-colors" />
                  </div>

                  <h3 className="font-display text-2xl font-bold mb-3">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {s.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/60">
                    <span className="text-gold font-semibold text-sm">
                      {s.price}
                    </span>
                    <button
                      onClick={() => handleBookClick(s)}
                      className="text-xs text-muted-foreground group-hover:text-gold transition-colors cursor-pointer hover:underline"
                    >
                      Book →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GalleryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
      />
    </>
  );
};

export default Services;
