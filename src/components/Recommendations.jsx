import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useFavorites } from "../context/FavoritesContext";
import { movies } from "../data/movies";
import MoviePoster from "./MoviePoster";

export default function Recommendations({ t }) {
  const { favorites } = useFavorites();

  const genreCount = {};
  favorites.forEach((m) => {
    m.genres?.forEach((g) => {
      genreCount[g] = (genreCount[g] || 0) + 1;
    });
  });

  const favoriteIds = new Set(favorites.map((m) => m.id));
  const topGenres = Object.keys(genreCount).sort((a, b) => genreCount[b] - genreCount[a]).slice(0, 3);

  const recommended = topGenres.length > 0
    ? movies
        .filter((m) => !favoriteIds.has(m.id) && m.genres?.some((g) => topGenres.includes(g)))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8)
    : [];

  if (recommended.length === 0) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold">{t("yourRecommendations")}</h2>
          </div>
          <div className="bg-card border border-dashed border-border rounded-2xl p-10 text-center">
            <Sparkles className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground max-w-sm mx-auto">{t("recommendationsHint")}</p>
            <Link href="/search">
              <button className="mt-5 inline-flex items-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all px-5 py-2.5 rounded-full text-sm font-medium">
                {t("exploreMovies")}
              </button>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-5 h-5 text-accent" />
          <h2 className="text-2xl font-bold">{t("yourRecommendations")}</h2>
          <div className="flex gap-1.5 ml-2 flex-wrap">
            {topGenres.map((g) => (
              <span key={g} className="text-xs bg-accent/10 text-accent border border-accent/20 rounded-full px-2 py-0.5">
                {g}
              </span>
            ))}
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
          {recommended.map((movie, i) => (
            <MoviePoster key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
