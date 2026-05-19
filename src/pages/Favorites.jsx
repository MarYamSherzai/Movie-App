import { motion, AnimatePresence } from "framer-motion";
import { Heart, Trash2 } from "lucide-react";
import { Link } from "wouter";
import MovieCard from "../components/MovieCard";
import Footer from "../components/Footer";
import { useFavorites } from "../context/FavoritesContext";
import { useLanguage } from "../context/LanguageContext";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Heart className="w-8 h-8 text-primary fill-primary" />
              {t("myFavorites")}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {favorites.length} {favorites.length === 1 ? "movie" : "movies"} saved
            </p>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={() => favorites.forEach((m) => removeFavorite(m.id))}
              className="text-sm text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>

        <AnimatePresence mode="popLayout">
          {favorites.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-5" />
              <h2 className="text-xl font-semibold text-foreground mb-2">{t("noFavorites")}</h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">{t("noFavoritesHint")}</p>
              <Link href="/search">
                <button className="bg-primary hover:bg-primary/90 text-white font-medium px-6 py-2.5 rounded-full transition-all hover:scale-105 shadow-md shadow-primary/25">
                  Explore Movies
                </button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
            >
              {favorites.map((movie, i) => (
                <MovieCard key={movie.id} movie={movie} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {favorites.length > 0 && <Footer />}
    </div>
  );
}
