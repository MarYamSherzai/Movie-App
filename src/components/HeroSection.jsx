import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Ticket, ChevronLeft, ChevronRight, Star, Clock } from "lucide-react";
import TrailerModal from "./TrailerModal";
import GenreBadge from "./GenreBadge";
import { movies } from "../data/movies";

const FEATURED = movies.slice(0, 5);
const INTERVAL = 7000;

export default function HeroSection({ t }) {
  const [, navigate] = useLocation();
  const [index, setIndex] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const timerRef = useRef(null);
  const movie = FEATURED[index];

  const preloadImages = useCallback(() => {
    FEATURED.forEach((m, i) => {
      const img = new Image();
      img.src = m.backdrop;
      img.onload = () => setImagesLoaded((prev) => ({ ...prev, [i]: true }));
    });
  }, []);

  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!showTrailer) {
        setIndex((prev) => (prev + 1) % FEATURED.length);
      }
    }, INTERVAL);
  }, [showTrailer]);

  useEffect(() => {
    if (showTrailer) {
      clearInterval(timerRef.current);
    } else {
      startTimer();
    }
    return () => clearInterval(timerRef.current);
  }, [showTrailer, startTimer]);

  const goTo = useCallback((i) => {
    setIndex(i);
    startTimer();
  }, [startTimer]);

  const prev = () => goTo((index - 1 + FEATURED.length) % FEATURED.length);
  const next = () => goTo((index + 1) % FEATURED.length);

  const handleWatchNow = (e) => {
    e.stopPropagation();
    setShowTrailer(true);
  };

  return (
    <>
      <div className="relative h-[92vh] min-h-[560px] overflow-hidden bg-black">
        <AnimatePresence mode="crossfade">
          <motion.div
            key={`backdrop-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {imagesLoaded[index] ? (
              <img
                src={movie.backdrop}
                alt={movie.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 animate-pulse" />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-6 lg:px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-xl space-y-5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 border border-primary/30 rounded-full px-3 py-1">
                    Featured
                  </span>
                  <div className="flex items-center gap-1.5 bg-black/40 rounded-full px-2.5 py-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold text-white">{movie.rating}</span>
                  </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg">
                  {movie.title}
                </h1>

                <div className="flex items-center gap-3 text-sm text-white/80">
                  <span>{movie.year}</span>
                  <span>•</span>
                  <Clock className="w-3.5 h-3.5" />
                  <span>{movie.duration}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((g) => (
                    <GenreBadge key={g} genre={g} />
                  ))}
                </div>

                <p className="text-sm md:text-base text-white/80 leading-relaxed line-clamp-3">
                  {movie.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={handleWatchNow}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-primary/30 transition-all hover:scale-105 active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Watch Trailer
                  </button>
                  <button
                    onClick={() => navigate(`/movie/${movie.id}`)}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-full border border-white/20 transition-all hover:scale-105 active:scale-95"
                  >
                    <Ticket className="w-4 h-4" />
                    Book Tickets
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-all border border-white/10 hover:border-white/30"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-all border border-white/10 hover:border-white/30"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {FEATURED.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === index
                  ? "w-8 h-2 bg-primary"
                  : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {showTrailer && (
        <TrailerModal
          trailerId={movie.trailerId}
          title={movie.title}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </>
  );
}
