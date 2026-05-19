import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { BookingProvider } from "./context/BookingContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ReviewsProvider } from "./context/ReviewsContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import SeatSelection from "./pages/SeatSelection";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";
import BookingHistory from "./pages/BookingHistory";
import Navbar from "./components/Navbar";

const queryClient = new QueryClient();

function ProtectedRoute({ component: Component }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect to="/login" />;
  return <Component />;
}

function PublicOnlyRoute({ component: Component }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Redirect to="/home" />;
  return <Component />;
}

function AppRouter() {
  const { isAuthenticated } = useAuth();
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/">
          {isAuthenticated ? <Redirect to="/home" /> : <Landing />}
        </Route>
        <Route path="/login">
          <PublicOnlyRoute component={Login} />
        </Route>
        <Route path="/signup">
          <PublicOnlyRoute component={Signup} />
        </Route>
        <Route path="/home">
          <ProtectedRoute component={Home} />
        </Route>
        <Route path="/movie/:id">
          <ProtectedRoute component={MovieDetail} />
        </Route>
        <Route path="/seats/:id">
          <ProtectedRoute component={SeatSelection} />
        </Route>
        <Route path="/search">
          <ProtectedRoute component={Search} />
        </Route>
        <Route path="/favorites">
          <ProtectedRoute component={Favorites} />
        </Route>
        <Route path="/bookings">
          <ProtectedRoute component={BookingHistory} />
        </Route>
        <Route>
          <Redirect to="/" />
        </Route>
      </Switch>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BookingProvider>
          <FavoritesProvider>
            <ReviewsProvider>
              <LanguageProvider>
                <WouterRouter>
                  <AppRouter />
                </WouterRouter>
              </LanguageProvider>
            </ReviewsProvider>
          </FavoritesProvider>
        </BookingProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
