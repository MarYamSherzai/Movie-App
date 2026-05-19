import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search as SearchIcon, Filter, X } from "lucide-react";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { movies } from "../data/movies";

const ALL_GENRES = ["Action", "Adventure", "Sci-Fi", "Comedy", "Drama", "Thriller", "Horror", "Romance", "Fantasy", "Crime"];

export default function Search() {
  const { t } = useLanguage();
  const searchStr = useSearch();
  const urlParams = new URLSearchParams(searchStr);

  const [query, setQuery] = useState("");
  const [selectedGenres, setSelectedGenres] = useState(() => {
    const g = urlParams.get("genre");
    return g ? [g] : [];
  });
  const [sortBy, setSortBy] = useState("rating");
  const [showFilters, setShowFilters] = useState(false);

  function toggleGenre(genre) {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  }

  const filtered = movies
    .filter((m) => {
      const matchesQuery = !query || m.title.toLowerCase().includes(query.toLowerCase()) || m.description?.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = selectedGenres.length === 0 || m.genres?.some((g) => selectedGenres.includes(g));
      return matchesQuery && matchesGenre;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t("searchMovies")}</h1>
          <p className="text-muted-foreground text-sm">{filtered.length} movies found</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-card border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary"
            >
              <option value="rating">Top Rated</option>
              <option value="year">Newest</option>
              <option value="title">A–Z</option>
            </select>

            <button
              onClick={() => setShowFilters((p) => !p)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                showFilters || selectedGenres.length > 0
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-card border-border text-foreground hover:border-primary/30"
              }`}
            >
              <Filter className="w-4 h-4" />
              Genres {selectedGenres.length > 0 && `(${selectedGenres.length})`}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="flex flex-wrap gap-2 py-4">
                {ALL_GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => toggleGenre(genre)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedGenres.includes(genre)
                        ? "bg-primary text-white shadow-md shadow-primary/20"
                        : "bg-card border border-border text-foreground hover:border-primary/30 hover:text-primary"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
                {selectedGenres.length > 0 && (
                  <button
                    onClick={() => setSelectedGenres([])}
                    className="px-4 py-2 rounded-full text-sm text-muted-foreground hover:text-foreground transition-colors border border-dashed border-border"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <SearchIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-semibold mb-2">{t("noResults")}</p>
            <p className="text-muted-foreground text-sm">{t("noResultsHint")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {filtered.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
