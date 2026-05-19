import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Star, Clock, Heart, Play } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import GenreBadge from "./GenreBadge";

export default function MovieCard({ movie, index = 0 }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [imgLoaded, setImgLoaded] = useState(false);
  const fav = isFavorite(movie.id);

  function toggleFav(e) {
    e.preventDefault();
    e.stopPropagation();
    if (fav) removeFavorite(movie.id);
    else addFavorite(movie);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="group relative"
    >
      <Link href={`/movie/${movie.id}`}>
        <div className="relative overflow-hidden rounded-xl cursor-pointer bg-card border border-border transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-primary/10">
          <div className="relative aspect-[2/3] overflow-hidden bg-muted">
            {!imgLoaded && (
              <div className="absolute inset-0 animate-pulse bg-muted" />
            )}
            <img
              src={movie.poster}
              alt={movie.title}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
            </div>

            <button
              onClick={toggleFav}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${fav ? "fill-primary text-primary" : "text-white"}`}
              />
            </button>

            <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-xs font-semibold text-white">{movie.rating}</span>
            </div>
          </div>

          <div className="p-3">
            <h3 className="font-semibold text-foreground text-sm leading-tight line-clamp-1 mb-1">
              {movie.title}
            </h3>
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
              <span>{movie.year}</span>
              <span>•</span>
              <Clock className="w-3 h-3" />
              <span>{movie.duration}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {movie.genres.slice(0, 2).map((g) => (
                <GenreBadge key={g} genre={g} />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
