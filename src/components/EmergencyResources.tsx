import { Phone, LifeBuoy, MessageCircle, Globe } from "lucide-react";

// India-first emergency helplines for the Bengaluru Hackathon audience
const resources = [
  {
    name: "iCall – TISS",
    number: "9152987821",
    desc: "Free counselling helpline (India) · Mon–Sat",
    Icon: Phone,
    href: "tel:9152987821",
  },
  {
    name: "Vandrevala Foundation",
    number: "1860-2662-345",
    desc: "24/7 mental health support (India)",
    Icon: Phone,
    href: "tel:18602662345",
  },
  {
    name: "iCall WhatsApp",
    number: "Text on WhatsApp",
    desc: "Chat-based support from TISS counsellors",
    Icon: MessageCircle,
    href: "https://wa.me/919152987821",
  },
  {
    name: "AASRA",
    number: "9820466627",
    desc: "24/7 crisis intervention & suicide prevention",
    Icon: Phone,
    href: "tel:9820466627",
  },
  {
    name: "International Helplines",
    number: "findahelpline.com",
    desc: "Country-specific resources worldwide",
    Icon: Globe,
    href: "https://findahelpline.com",
  },
];

const EmergencyResources = () => {
  return (
    <div className="glass p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-destructive/20 text-destructive">
          <LifeBuoy className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-medium">Emergency resources</h3>
          <p className="text-xs text-muted-foreground">
            If you're in crisis, reach out — help is one tap away.
          </p>
        </div>
      </div>

      <div className="grid gap-2">
        {resources.map(({ name, number, desc, Icon, href }) => (
          <a
            key={name}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-secondary/30 p-3 transition hover:border-accent-1/60 hover:bg-secondary/60"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-accent-1 transition group-hover:bg-gradient-primary group-hover:text-primary-foreground">
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{name}</div>
              <div className="truncate text-xs text-muted-foreground">{desc}</div>
            </div>
            <span className="shrink-0 text-xs font-medium text-accent-1">{number}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default EmergencyResources;
