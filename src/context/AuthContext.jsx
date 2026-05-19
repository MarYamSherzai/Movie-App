import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("cineverse-user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("cineverse-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("cineverse-user");
    }
  }, [user]);

  function login(email, name) {
    const userData = {
      id: Date.now(),
      email,
      name: name || email.split("@")[0],
      avatar: null,
      joinedAt: new Date().toISOString(),
    };
    setUser(userData);
    return userData;
  }

  function signup(name, email) {
    const userData = {
      id: Date.now(),
      email,
      name,
      avatar: null,
      joinedAt: new Date().toISOString(),
    };
    setUser(userData);
    return userData;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("cineverse-user");
    localStorage.removeItem("cineverse-bookings");
    localStorage.removeItem("cineverse-favorites");
  }

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
