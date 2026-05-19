import { useState } from "react";
import { Link } from "wouter";
import { Star, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function MoviePoster({ movie, index = 0 }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className="group flex-shrink-0 w-36 sm:w-44 cursor-pointer"
    >
      <Link href={`/movie/${movie.id}`}>
        <div className="relative overflow-hidden rounded-lg aspect-[2/3] bg-muted mb-2">
          {!loaded && <div className="absolute inset-0 animate-pulse bg-muted" />}
          <img
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
          </div>
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-1.5 py-0.5">
            <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-white">{movie.rating}</span>
          </div>
        </div>
        <p className="text-sm font-medium text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {movie.title}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{movie.year}</p>
      </Link>
    </motion.div>
  );
}
