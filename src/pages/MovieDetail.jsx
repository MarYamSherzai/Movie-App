import { useState } from "react";
import { useParams, useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, Star, Clock, Play, Heart, Ticket, User, Calendar,
} from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import { useLanguage } from "../context/LanguageContext";
import { movies } from "../data/movies";
import TrailerModal from "../components/TrailerModal";
import GenreBadge from "../components/GenreBadge";
import MoviePoster from "../components/MoviePoster";
import Footer from "../components/Footer";
import ReviewSection from "../components/ReviewSection";

const SHOWTIMES = [
  { label: "Today", times: ["10:00 AM", "1:30 PM", "4:00 PM", "7:00 PM", "10:00 PM"] },
  { label: "Tomorrow", times: ["11:00 AM", "2:30 PM", "5:00 PM", "8:00 PM"] },
  { label: "Saturday", times: ["10:00 AM", "1:00 PM", "4:00 PM", "7:30 PM"] },
];

export default function MovieDetail() {
  const { id } = useParams();
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const movie = movies.find((m) => m.id === Number(id));
  const [showTrailer, setShowTrailer] = useState(false);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState(null);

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

  const fav = isFavorite(movie.id);
  const related = movies.filter((m) => m.id !== movie.id && m.genres?.some((g) => movie.genres?.includes(g))).slice(0, 6);

  function handleBook() {
    if (!selectedTime) return;
    const showtime = `${SHOWTIMES[selectedDay].label} at ${selectedTime}`;
    navigate(`/seats/${movie.id}?showtime=${encodeURIComponent(showtime)}`);
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[60vh] min-h-[380px] overflow-hidden">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />

        <div className="absolute top-20 left-6">
          <button
            onClick={() => navigate("/home")}
            className="flex items-center gap-2 bg-black/40 hover:bg-black/60 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full border border-white/10 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("backToHome")}
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-48 relative z-10 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-shrink-0"
          >
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-52 rounded-2xl shadow-2xl shadow-black/50 border border-white/10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-1 space-y-5 min-w-0"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {movie.genres?.map((g) => <GenreBadge key={g} genre={g} />)}
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight">
                {movie.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 rounded-full px-3 py-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-amber-400 font-bold">{movie.rating}</span>
                <span className="text-muted-foreground">/10</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" />
                <span>{movie.year}</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                <span>{movie.duration}</span>
              </div>
            </div>

            <p className="text-foreground/80 leading-relaxed max-w-2xl">{movie.description}</p>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-card border border-border rounded-xl p-4">
                <p className="text-muted-foreground text-xs mb-1">Director</p>
                <p className="font-medium text-foreground flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-accent" />
                  {movie.director}
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <p className="text-muted-foreground text-xs mb-1">Stars</p>
                <p className="font-medium text-foreground truncate">{movie.stars?.join(", ")}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowTrailer(true)}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                {t("trailer")}
              </button>
              <button
                onClick={() => fav ? removeFavorite(movie.id) : addFavorite(movie)}
                className={`flex items-center gap-2 font-semibold px-6 py-3 rounded-full border transition-all hover:scale-105 active:scale-95 ${
                  fav
                    ? "bg-primary/10 border-primary/30 text-primary"
                    : "bg-white/5 border-white/15 text-foreground hover:border-primary/30 hover:text-primary"
                }`}
              >
                <Heart className={`w-4 h-4 ${fav ? "fill-primary" : ""}`} />
                {fav ? t("removeFromFavorites") : t("addToFavorites")}
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-12 bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-5">
            <Ticket className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">{t("selectShowtime")}</h2>
          </div>

          <div className="flex gap-2 mb-5">
            {SHOWTIMES.map((day, i) => (
              <button
                key={i}
                onClick={() => { setSelectedDay(i); setSelectedTime(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedDay === i
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {SHOWTIMES[selectedDay].times.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time === selectedTime ? null : time)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                  selectedTime === time
                    ? "bg-primary/10 border-primary text-primary"
                    : "border-border text-foreground hover:border-primary/30 hover:text-primary"
                }`}
              >
                {time}
              </button>
            ))}
          </div>

          <button
            onClick={handleBook}
            disabled={!selectedTime}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-8 py-3 rounded-full shadow-lg shadow-primary/25 transition-all hover:scale-105 disabled:hover:scale-100"
          >
            <Ticket className="w-4 h-4" />
            {selectedTime ? `Book for ${selectedTime}` : t("selectShowtime")}
          </button>
        </motion.div>

        <ReviewSection movieId={movie.id} />

        {related.length > 0 && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-16"
          >
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
              {related.map((m, i) => (
                <MoviePoster key={m.id} movie={m} index={i} />
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <Footer />

      {showTrailer && (
        <TrailerModal
          trailerId={movie.trailerId}
          title={movie.title}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </div>
  );
}
