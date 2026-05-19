import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Play, Clock, Star } from "lucide-react";
import { movies } from "../data/movies";

const SHOWTIMES = ["10:00 AM", "1:30 PM", "4:00 PM", "7:00 PM", "10:00 PM"];

export default function NowPlaying({ t }) {
  const [, navigate] = useLocation();
  const [selectedIdx, setSelectedIdx] = useState(null);
  const featured = movies.slice(0, 4);

  return (
    <section className="py-12">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">{t("nowPlaying")}</h2>
            <p className="text-muted-foreground text-sm mt-1">Running in theaters now</p>
          </div>
          <span className="flex items-center gap-2 text-sm font-medium text-accent">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Live
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((movie, i) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={movie.backdrop}
                  alt={movie.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-bold text-white">{movie.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/80 text-xs">
                    <Clock className="w-3 h-3" />
                    <span>{movie.duration}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <h3 className="font-semibold text-foreground line-clamp-1">{movie.title}</h3>

                <div className="flex flex-wrap gap-1.5">
                  {SHOWTIMES.slice(0, 3).map((st, j) => (
                    <button
                      key={j}
                      onClick={() => setSelectedIdx(i === selectedIdx ? null : i)}
                      className={`text-xs px-2.5 py-1 rounded-lg transition-all ${
                        selectedIdx === i
                          ? "bg-primary text-white"
                          : "bg-secondary hover:bg-primary/20 hover:text-primary text-secondary-foreground"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  className="w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all py-2 rounded-xl text-sm font-medium"
                >
                  <Play className="w-3.5 h-3.5" />
                  {t("bookNow")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
