import { motion } from "framer-motion";
import { Film, Clock, MapPin, Ticket, DollarSign } from "lucide-react";

const PRICE_PER_TICKET = 14.99;

export default function BookingSummary({ movie, showtime, selectedSeats, t }) {
  const total = (selectedSeats.length * PRICE_PER_TICKET).toFixed(2);

  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4 sticky top-24">
      <div className="flex gap-3">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground line-clamp-2 leading-snug mb-1">
            {movie.title}
          </h3>
          <p className="text-xs text-muted-foreground">{movie.year}</p>
          <p className="text-xs text-primary font-medium mt-1">{movie.rating} ★</p>
        </div>
      </div>

      <div className="h-px bg-border" />

      <div className="space-y-3 text-sm">
        {showtime && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-accent flex-shrink-0" />
            <span className="text-foreground">{showtime}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
          <span className="text-foreground">CineVerse Premiere Hall</span>
        </div>
        <div className="flex items-center gap-2">
          <Ticket className="w-4 h-4 text-accent flex-shrink-0" />
          <span className="text-foreground">
            {selectedSeats.length > 0
              ? selectedSeats.join(", ")
              : <span className="text-muted-foreground">{t("noneSelected")}</span>}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-accent flex-shrink-0" />
          <span className="text-muted-foreground">${PRICE_PER_TICKET} × {selectedSeats.length}</span>
        </div>
      </div>

      <div className="h-px bg-border" />

      <div className="flex items-center justify-between">
        <span className="font-semibold text-foreground">{t("totalPrice")}</span>
        <motion.span
          key={total}
          initial={{ scale: 1.2, color: "hsl(322,85%,50%)" }}
          animate={{ scale: 1, color: "hsl(210,40%,95%)" }}
          className="text-xl font-bold"
        >
          ${total}
        </motion.span>
      </div>
    </div>
  );
}
