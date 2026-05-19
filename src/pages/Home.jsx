import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import HeroSection from "../components/HeroSection";
import NowPlaying from "../components/NowPlaying";
import Recommendations from "../components/Recommendations";
import MovieCard from "../components/MovieCard";
import MoviePoster from "../components/MoviePoster";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { movies } from "../data/movies";

const GENRES = [
  { name: "Action", emoji: "💥" },
  { name: "Sci-Fi", emoji: "🚀" },
  { name: "Adventure", emoji: "🗺️" },
  { name: "Drama", emoji: "🎭" },
  { name: "Thriller", emoji: "⚡" },
  { name: "Comedy", emoji: "😂" },
];

export default function Home() {
  const { t } = useLanguage();

  const trending = movies.sort((a, b) => b.rating - a.rating).slice(0, 8);
  const popularMovies = movies.slice(3, 11);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection t={t} />

      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">{t("trendingMovies")}</h2>
            <Link href="/search">
              <span className="flex items-center gap-1 text-sm text-primary hover:underline cursor-pointer">
                {t("viewAll")} <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-5">
            {trending.slice(0, 4).map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        </div>
      </section>

      <NowPlaying t={t} />

      <section className="py-12 bg-card/30">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">{t("popularGenres")}</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {GENRES.map((g) => (
              <Link key={g.name} href={`/search?genre=${encodeURIComponent(g.name)}`}>
                <div className="group flex flex-col items-center gap-2.5 bg-card border border-border rounded-2xl p-4 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{g.emoji}</span>
                  <span className="text-xs font-medium text-foreground/80 group-hover:text-primary transition-colors">
                    {g.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">{t("popularOn")}</h2>
            <Link href="/search">
              <span className="flex items-center gap-1 text-sm text-primary hover:underline cursor-pointer">
                {t("viewAll")} <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
            {popularMovies.map((movie, i) => (
              <MoviePoster key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Recommendations t={t} />

      <Footer />
    </div>
  );
}
