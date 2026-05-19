import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Film, Play, Ticket, Star, Users, Award, ChevronDown } from "lucide-react";
import { movies } from "../data/movies";

const STATS = [
  { icon: Film, label: "Movies", value: "10,000+" },
  { icon: Users, label: "Members", value: "2M+" },
  { icon: Star, label: "Avg Rating", value: "8.4" },
  { icon: Award, label: "Awards", value: "500+" },
];

export default function Landing() {
  const [, navigate] = useLocation();
  const scrollRef = useRef(null);

  function scrollDown() {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <header className="fixed top-0 inset-x-0 z-50 bg-transparent">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <Film className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-foreground">Cine</span>
              <span className="text-primary">Verse</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="text-foreground/80 hover:text-foreground text-sm font-medium transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-lg shadow-primary/30 transition-all hover:scale-105 active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="grid grid-cols-4 grid-rows-3 gap-2 h-full opacity-15">
            {movies.slice(0, 12).map((m) => (
              <div key={m.id} className="overflow-hidden">
                <img src={m.poster} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
        </div>

        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-semibold tracking-wide uppercase">Now Streaming</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-5xl sm:text-7xl font-black leading-tight tracking-tight mb-6"
          >
            <span className="text-foreground">Movies</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-pink-400 to-primary bg-clip-text text-transparent">
              That Move You
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Discover blockbusters, book your seats, and experience cinema like never before.
            Thousands of titles, one destination.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <button
              onClick={() => navigate("/signup")}
              className="flex items-center gap-2.5 bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-full shadow-xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 text-base"
            >
              <Play className="w-5 h-5 fill-white" />
              Start Watching Free
            </button>
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2.5 bg-white/8 hover:bg-white/12 backdrop-blur-sm text-foreground font-semibold px-8 py-4 rounded-full border border-white/15 transition-all hover:scale-105 active:scale-95 text-base"
            >
              <Ticket className="w-5 h-5" />
              Book Tickets
            </button>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={scrollDown}
            className="text-muted-foreground hover:text-foreground transition-colors animate-bounce"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.button>
        </div>
      </section>

      <div ref={scrollRef} />

      <section className="py-20 bg-card/30 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-black text-foreground mb-1">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Right Now</h2>
            <p className="text-muted-foreground">The most popular movies this week</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movies.slice(0, 6).map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onClick={() => navigate("/login")}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl aspect-[2/3] bg-muted mb-2">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-full px-1.5 py-0.5">
                    <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-bold text-white">{movie.rating}</span>
                  </div>
                </div>
                <p className="text-xs font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {movie.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎬",
                title: "Curated Collections",
                desc: "Hand-picked selections for every mood, genre, and occasion.",
              },
              {
                icon: "🎟️",
                title: "Instant Booking",
                desc: "Choose your seats, pick your showtime, and confirm in seconds.",
              },
              {
                icon: "⚡",
                title: "HD Trailers",
                desc: "Watch official trailers before you decide what to book.",
              },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 via-card to-accent/5 rounded-3xl border border-primary/20 p-10 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Ready to start watching?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Join millions of movie lovers. Sign up free and get access to our entire catalog.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/signup")}
                className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-primary/30 transition-all hover:scale-105"
              >
                Create Free Account
              </button>
              <button
                onClick={() => navigate("/login")}
                className="border border-border hover:border-primary/40 text-foreground font-semibold px-8 py-3.5 rounded-full transition-all hover:scale-105"
              >
                I already have an account
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CineVerse. All rights reserved.</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <button key={item} className="hover:text-foreground transition-colors">{item}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
