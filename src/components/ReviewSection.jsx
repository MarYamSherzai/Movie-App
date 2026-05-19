import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Trash2, Edit2, MessageSquare, Send, X } from "lucide-react";
import { useReviews } from "../context/ReviewsContext";
import { useAuth } from "../context/AuthContext";

function StarPicker({ value, onChange, size = "w-7 h-7" }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <Star
            className={`${size} transition-colors ${
              star <= (hovered || value)
                ? "text-amber-400 fill-amber-400"
                : "text-white/20"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ value, size = "w-4 h-4" }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= Math.round(value)
              ? "text-amber-400 fill-amber-400"
              : "text-white/15"
          }`}
        />
      ))}
    </div>
  );
}

function ReviewForm({ movieId, existing, onDone }) {
  const { user } = useAuth();
  const { addReview } = useReviews();
  const [rating, setRating] = useState(existing?.rating || 0);
  const [text, setText] = useState(existing?.text || "");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!rating) { setError("Please select a star rating."); return; }
    if (!text.trim()) { setError("Please write something about the movie."); return; }
    addReview(movieId, {
      userId: user.id,
      userName: user.name,
      rating,
      text: text.trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
    });
    onDone();
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      onSubmit={handleSubmit}
      className="bg-card border border-primary/20 rounded-2xl p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">
          {existing ? "Edit Your Review" : "Write a Review"}
        </h3>
        <button type="button" onClick={onDone} className="text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">Your Rating</p>
        <StarPicker value={rating} onChange={(v) => { setRating(v); setError(""); }} />
      </div>

      <div>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setError(""); }}
          placeholder="Share your thoughts about this movie..."
          rows={4}
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-none transition-colors"
        />
      </div>

      {error && <p className="text-red-400 text-xs">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-all hover:scale-105 active:scale-95 shadow-md shadow-primary/20"
        >
          <Send className="w-3.5 h-3.5" />
          {existing ? "Update Review" : "Submit Review"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="px-5 py-2.5 rounded-full text-sm border border-border text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
        >
          Cancel
        </button>
      </div>
    </motion.form>
  );
}

function ReviewCard({ review, isOwn, onEdit, onDelete }) {
  const initials = review.userName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const date = new Date(review.updatedAt || review.createdAt).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-card border border-border rounded-2xl p-5 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
            {initials}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm text-foreground">{review.userName}</p>
              {isOwn && (
                <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 rounded-full px-2 py-0.5 font-medium">You</span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{date}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StarDisplay value={review.rating} />
          {isOwn && (
            <div className="flex gap-1 ml-1">
              <button
                onClick={onEdit}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onDelete}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="text-sm text-foreground/80 leading-relaxed">{review.text}</p>
    </motion.div>
  );
}

export default function ReviewSection({ movieId }) {
  const { user } = useAuth();
  const { getReviews, getUserReview, deleteReview, getAverageRating } = useReviews();
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const reviews = getReviews(movieId);
  const userReview = getUserReview(movieId, user?.id);
  const avg = getAverageRating(movieId);

  function handleEdit() {
    setEditMode(true);
    setShowForm(true);
  }

  function handleFormDone() {
    setShowForm(false);
    setEditMode(false);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="mt-10 space-y-6"
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">
            Reviews
            {reviews.length > 0 && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({reviews.length})
              </span>
            )}
          </h2>
          {avg && (
            <div className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 rounded-full px-3 py-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-amber-400 font-bold text-sm">{avg}</span>
              <span className="text-muted-foreground text-xs">avg</span>
            </div>
          )}
        </div>

        {user && !userReview && !showForm && (
          <button
            onClick={() => { setEditMode(false); setShowForm(true); }}
            className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-semibold px-4 py-2 rounded-full text-sm transition-all hover:scale-105 active:scale-95"
          >
            <Edit2 className="w-3.5 h-3.5" />
            Write a Review
          </button>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <ReviewForm
            movieId={movieId}
            existing={editMode ? userReview : null}
            onDone={handleFormDone}
          />
        )}
      </AnimatePresence>

      {reviews.length === 0 && !showForm && (
        <div className="bg-card border border-border rounded-2xl p-10 text-center">
          <MessageSquare className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">No reviews yet. Be the first to share your thoughts!</p>
        </div>
      )}

      <AnimatePresence>
        {reviews.map((review) => (
          <ReviewCard
            key={review.userId}
            review={review}
            isOwn={review.userId === user?.id}
            onEdit={handleEdit}
            onDelete={() => deleteReview(movieId, review.userId)}
          />
        ))}
      </AnimatePresence>
    </motion.section>
  );
}
