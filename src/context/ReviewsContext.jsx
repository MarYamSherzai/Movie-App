import { createContext, useContext, useState, useEffect } from "react";

const ReviewsContext = createContext(null);

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const stored = localStorage.getItem("cineverse-reviews");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("cineverse-reviews", JSON.stringify(reviews));
  }, [reviews]);

  function addReview(movieId, review) {
    setReviews((prev) => {
      const existing = prev[movieId] || [];
      const alreadyReviewed = existing.find((r) => r.userId === review.userId);
      if (alreadyReviewed) {
        return {
          ...prev,
          [movieId]: existing.map((r) =>
            r.userId === review.userId ? { ...review, updatedAt: new Date().toISOString() } : r
          ),
        };
      }
      return {
        ...prev,
        [movieId]: [review, ...existing],
      };
    });
  }

  function deleteReview(movieId, userId) {
    setReviews((prev) => ({
      ...prev,
      [movieId]: (prev[movieId] || []).filter((r) => r.userId !== userId),
    }));
  }

  function getReviews(movieId) {
    return reviews[movieId] || [];
  }

  function getUserReview(movieId, userId) {
    return (reviews[movieId] || []).find((r) => r.userId === userId) || null;
  }

  function getAverageRating(movieId) {
    const list = reviews[movieId] || [];
    if (!list.length) return null;
    const sum = list.reduce((acc, r) => acc + r.rating, 0);
    return (sum / list.length).toFixed(1);
  }

  return (
    <ReviewsContext.Provider value={{ addReview, deleteReview, getReviews, getUserReview, getAverageRating }}>
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewsContext);
  if (!ctx) throw new Error("useReviews must be used within ReviewsProvider");
  return ctx;
}
