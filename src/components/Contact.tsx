import { Phone } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";
import { IconType } from "react-icons";

interface Channel {
  icon: IconType | typeof Phone;
  label: string;
  value: string;
  href: string;
  accent: string;
}

const channels: Channel[] = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+234 XXX XXX XXXX",
    href: "tel:+234XXXXXXXXXX",
    accent: "from-gold to-amber-500",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/234XXXXXXXXXX",
    accent: "from-green-500 to-emerald-600",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: "@hairfreaksalon",
    href: "https://instagram.com/hairfreaksalon",
    accent: "from-pink-500 to-fuchsia-600",
  },
  {
    icon: FaTiktok,
    label: "TikTok",
    value: "@hairfreaksalon",
    href: "https://tiktok.com/@hairfreaksalon",
    accent: "from-cyan-400 to-rose-500",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-4">
            — Get In Touch
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Ready for your <span className="text-gradient-gold">glow up?</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Reach out — we'll get you booked in no time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {channels.map((c) => {
            const Icon = c.icon as IconType;
            return (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group relative p-6 rounded-2xl bg-card border border-border hover:border-gold/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                  {c.label}
                </p>
                <p className="font-medium text-foreground group-hover:text-gold transition-colors">
                  {c.value}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
