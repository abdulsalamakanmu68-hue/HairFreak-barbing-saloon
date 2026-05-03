import { Scissors } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

const socials = [
  { icon: FaInstagram, href: "https://instagram.com/hairfreaksalon", label: "Instagram" },
  { icon: FaTiktok, href: "https://tiktok.com/@hairfreaksalon", label: "TikTok" },
  { icon: FaWhatsapp, href: "https://wa.me/234XXXXXXXXXX", label: "WhatsApp" },
];

const hours = [
  { day: "Mon — Fri", time: "9:00 AM — 9:00 PM" },
  { day: "Saturday", time: "8:00 AM — 10:00 PM" },
  { day: "Sunday", time: "12:00 PM — 8:00 PM" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <Scissors className="w-6 h-6 text-gold" />
              <span className="font-display text-xl font-bold">
                Hair <span className="text-gradient-gold">Freak</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              Premium unisex salon delivering style, confidence and care
              with every visit.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold hover:scale-110 transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-gold">
              Business Hours
            </h4>
            <ul className="space-y-2 text-sm">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between text-muted-foreground">
                  <span>{h.day}</span>
                  <span className="text-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-gold">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
              <li><a href="#location" className="hover:text-gold transition-colors">Location</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Hair Freak Unisex Salon. All rights reserved.</p>
          <p>Crafted with <span className="text-gold">♦</span> for style.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
