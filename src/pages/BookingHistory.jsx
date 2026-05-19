import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ticket, CheckCircle, XCircle, Clock, Calendar, MapPin,
  Download, AlertTriangle, Film,
} from "lucide-react";
import { useBookings } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import Footer from "../components/Footer";

export default function BookingHistory() {
  const { bookings, cancelBooking } = useBookings();
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [cancelId, setCancelId] = useState(null);

  const filtered = bookings.filter((b) => {
    if (filter === "confirmed") return b.status === "confirmed";
    if (filter === "cancelled") return b.status === "cancelled";
    return true;
  });

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
    spent: bookings
      .filter((b) => b.status === "confirmed")
      .reduce((acc, b) => acc + (b.totalPrice || 0), 0)
      .toFixed(2),
  };

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString("en-US", {
        year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-10">
          <h1 className="text-3xl font-bold flex items-center gap-3 mb-1">
            <Ticket className="w-8 h-8 text-primary" />
            {t("myBookingsTitle")}
          </h1>
          <p className="text-muted-foreground">{t("myBookingsSubtitle")}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: t("totalBookings"), value: stats.total, icon: Ticket, color: "text-foreground" },
            { label: t("confirmed"), value: stats.confirmed, icon: CheckCircle, color: "text-green-400" },
            { label: t("cancelled"), value: stats.cancelled, icon: XCircle, color: "text-destructive" },
            { label: t("totalSpent"), value: `$${stats.spent}`, icon: Film, color: "text-accent" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-card border border-border rounded-2xl p-4">
              <Icon className={`w-5 h-5 ${color} mb-2`} />
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-6">
          {["all", "confirmed", "cancelled"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
                filter === f
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-card border border-border text-foreground hover:border-primary/30"
              }`}
            >
              {f === "all" ? t("all") : f === "confirmed" ? t("confirmed") : t("cancelled")}
              {f === "all" && ` (${stats.total})`}
              {f === "confirmed" && ` (${stats.confirmed})`}
              {f === "cancelled" && ` (${stats.cancelled})`}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <Ticket className="w-16 h-16 text-muted-foreground mx-auto mb-5" />
              <h2 className="text-xl font-semibold mb-2">
                {bookings.length === 0 ? t("noBookingsYet") : "No bookings match this filter"}
              </h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                {bookings.length === 0 ? t("noBookingsHint") : "Try a different filter."}
              </p>
              {bookings.length === 0 && (
                <Link href="/home">
                  <button className="bg-primary hover:bg-primary/90 text-white font-medium px-6 py-2.5 rounded-full transition-all hover:scale-105 shadow-md shadow-primary/25">
                    {t("browseMovies")}
                  </button>
                </Link>
              )}
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filtered.map((booking) => (
                <motion.div
                  key={booking.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`bg-card border rounded-2xl overflow-hidden transition-colors ${
                    booking.status === "cancelled"
                      ? "border-destructive/20 opacity-70"
                      : "border-border hover:border-primary/20"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row gap-4 p-5">
                    {booking.moviePoster && (
                      <img
                        src={booking.moviePoster}
                        alt={booking.movieTitle}
                        className="w-20 h-28 object-cover rounded-xl flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-foreground text-lg leading-snug">
                            {booking.movieTitle}
                          </h3>
                          <p className="text-xs text-muted-foreground font-mono mt-0.5">{booking.id}</p>
                        </div>
                        <span
                          className={`flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                            booking.status === "confirmed"
                              ? "bg-green-400/10 text-green-400 border border-green-400/20"
                              : "bg-destructive/10 text-destructive border border-destructive/20"
                          }`}
                        >
                          {booking.status === "confirmed"
                            ? <CheckCircle className="w-3 h-3" />
                            : <XCircle className="w-3 h-3" />}
                          {booking.status === "confirmed" ? t("confirmed") : t("cancelled")}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                        {booking.showtime && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-accent" />
                            <span>{booking.showtime}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-accent" />
                          <span>CineVerse Premiere Hall</span>
                        </div>
                        {booking.seats?.length > 0 && (
                          <div className="flex items-center gap-1.5">
                            <Ticket className="w-3.5 h-3.5 text-accent" />
                            <span>Seats: {booking.seats.join(", ")}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-accent" />
                          <span>{formatDate(booking.bookedAt)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="font-bold text-foreground text-lg">
                          ${booking.totalPrice?.toFixed(2)}
                        </p>
                        {booking.status === "confirmed" && (
                          <div className="flex gap-2">
                            <button className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-secondary px-3 py-1.5 rounded-lg transition-colors">
                              <Download className="w-3.5 h-3.5" />
                              {t("downloadReceipt")}
                            </button>
                            <button
                              onClick={() => setCancelId(booking.id)}
                              className="flex items-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 px-3 py-1.5 rounded-lg transition-colors border border-destructive/20"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              {t("cancelBooking")}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      <Footer />

      <AnimatePresence>
        {cancelId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setCancelId(null)} />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm text-center z-10"
            >
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">{t("confirmCancel")}</h3>
              <p className="text-muted-foreground text-sm mb-6">{t("cancelWarning")}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setCancelId(null)}
                  className="flex-1 bg-secondary text-foreground font-medium py-2.5 rounded-xl transition-colors hover:bg-secondary/80"
                >
                  {t("keepBooking")}
                </button>
                <button
                  onClick={() => { cancelBooking(cancelId); setCancelId(null); }}
                  className="flex-1 bg-destructive hover:bg-destructive/90 text-white font-medium py-2.5 rounded-xl transition-colors"
                >
                  {t("yesCancelIt")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
