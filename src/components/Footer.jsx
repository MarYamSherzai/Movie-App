import { useState } from "react";
import { Link } from "wouter";
import {
  Film,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  }

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/home">
              <div className="flex items-center gap-2 cursor-pointer w-fit">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Film className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-extrabold">
                  <span className="text-foreground">Cine</span>
                  <span className="text-primary">Verse</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("footerTagline")}
            </p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary/20 hover:text-primary text-muted-foreground flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                { href: "/home", label: t("home") },
                { href: "/search", label: t("movies") },
                { href: "/favorites", label: t("favorites") },
                { href: "/bookings", label: t("myBookings") },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span className="hover:text-primary transition-colors cursor-pointer">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t("ourLocations")}
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {[
                "CineVerse Grand — Kabul",
                "CineVerse Luxe — Logar",
                "CineVerse Plus — Mazar",
                "CineVerse Imax — Qandahar",
              ].map((loc) => (
                <li key={loc} className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                  <span>{loc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">
              {t("neverMissRelease")}
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              {t("newsletterDesc")}
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all whitespace-nowrap"
              >
                {subscribed ? "✓" : t("subscribe")}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-accent mt-2">{t("subscribed")}</p>
            )}
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span>+93 74 87 278</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span>MarO@cineverse.app</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} CineVerse. {t("allRightsReserved")}
          </p>
          <div className="flex gap-4">
            {[t("privacy"), t("terms"), t("cookies"), t("accessibility")].map(
              (item) => (
                <button
                  key={item}
                  className="hover:text-foreground transition-colors"
                >
                  {item}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
