import { createContext, useContext, useState, useEffect } from "react";

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    try {
      const stored = localStorage.getItem("cineverse-bookings");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cineverse-bookings", JSON.stringify(bookings));
  }, [bookings]);

  function addBooking(booking) {
    const newBooking = {
      ...booking,
      id: `BK-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      bookedAt: new Date().toISOString(),
      status: "confirmed",
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  }

  function cancelBooking(bookingId) {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
    );
  }

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  return useContext(BookingContext);
}
