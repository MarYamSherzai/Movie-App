import { useState } from "react";
import { useParams, useLocation, useSearch, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useBookings } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { movies } from "../data/movies";
import SeatGrid from "../components/SeatGrid";
import BookingSummary from "../components/BookingSummary";

export default function SeatSelection() {
  const { id } = useParams();
  const searchStr = useSearch();
  const urlParams = new URLSearchParams(searchStr);
  const showtime = urlParams.get("showtime") || "Today at 7:00 PM";

  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const { addBooking } = useBookings();

  const movie = movies.find((m) => m.id === Number(id));
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Movie not found.</p>
          <Link href="/home">
            <button className="text-primary hover:underline">{t("backToHome")}</button>
          </Link>
        </div>
      </div>
    );
  }

  function toggleSeat(seatId) {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  }

  async function handlePay() {
    if (selectedSeats.length === 0) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1400));

    addBooking({
      movieId: movie.id,
      movieTitle: movie.title,
      moviePoster: movie.poster,
      showtime,
      seats: selectedSeats,
      totalPrice: selectedSeats.length * 14.99,
    });

    setProcessing(false);
    setSuccess(true);
    setTimeout(() => navigate("/bookings"), 2200);
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-16 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div className="w-20 h-20 rounded-full bg-green-400/10 border border-green-400/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-1">
            {selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} for{" "}
            <span className="text-foreground font-medium">{movie.title}</span>
          </p>
          <p className="text-muted-foreground text-sm mb-6">{showtime}</p>
          <p className="text-xs text-muted-foreground">Redirecting to your bookings...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Link href={`/movie/${movie.id}`}>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              {t("backToMovie")}
            </button>
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium text-sm">{t("selectSeats")}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">{t("selectSeats")}</h1>
              <p className="text-muted-foreground text-sm">{movie.title} — {showtime}</p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
              <div className="flex justify-center">
                <div className="w-2/3 h-2 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full mb-1" />
              </div>
              <p className="text-center text-xs text-muted-foreground font-semibold tracking-widest uppercase mb-4">
                {t("screen")}
              </p>

              <SeatGrid
                movieId={movie.id}
                selectedSeats={selectedSeats}
                onSeatToggle={toggleSeat}
                t={t}
              />

              <div className="flex flex-wrap justify-center gap-5 pt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-t-lg bg-secondary" />
                  {t("available")}
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-t-lg bg-primary" />
                  {t("selected")}
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-t-lg bg-muted/40" />
                  {t("occupied")}
                </div>
              </div>
            </div>

            {selectedSeats.length > 0 && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} selected
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{selectedSeats.join(", ")}</p>
                </div>
                <button
                  onClick={() => setSelectedSeats([])}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Clear
                </button>
              </div>
            )}

            <button
              onClick={handlePay}
              disabled={selectedSeats.length === 0 || processing}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 transition-all hover:scale-[1.01] disabled:hover:scale-100 text-base"
            >
              {processing
                ? t("processing")
                : selectedSeats.length === 0
                ? t("selectAtLeastOne")
                : `${t("proceedToPay")} — $${(selectedSeats.length * 14.99).toFixed(2)}`}
            </button>
          </div>

          <div>
            <BookingSummary
              movie={movie}
              showtime={showtime}
              selectedSeats={selectedSeats}
              t={t}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
