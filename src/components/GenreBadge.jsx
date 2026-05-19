export default function GenreBadge({ genre }) {
  const colorMap = {
    Action: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    Adventure: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    "Sci-Fi": "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    Comedy: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    Drama: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    Thriller: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    Horror: "bg-red-900/40 text-red-300 border-red-800/40",
    Romance: "bg-pink-500/20 text-pink-300 border-pink-500/30",
    Fantasy: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    Crime: "bg-gray-500/20 text-gray-300 border-gray-500/30",
  };

  const className = colorMap[genre] || "bg-primary/20 text-primary border-primary/30";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${className}`}
    >
      {genre}
    </span>
  );
}
