# CineVerse 🎬

A professional Netflix-style movie app built with React + Vite.

## Tech Stack

- React 18 + JSX
- Vite 6
- Tailwind CSS v4
- Framer Motion
- Wouter (routing)
- TanStack Query

## Color Palette

| Variable    | Value              | Description     |
|-------------|--------------------|-----------------| 
| Background  | `hsl(222, 47%, 7%)` | Dark blue       |
| Primary     | `hsl(322, 85%, 50%)` | Pink / Magenta |
| Accent      | `hsl(186, 100%, 50%)` | Cyan           |

## Getting Started

### 1. Make sure Node.js is installed

Download from [nodejs.org](https://nodejs.org) (v18 or newer recommended).

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Open in browser

Go to: [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.jsx              # Main router + providers
├── main.jsx             # Entry point
├── index.css            # Global styles + Tailwind theme
├── data/
│   └── movies.js        # Movie data (TMDB images)
├── context/
│   ├── AuthContext.jsx
│   ├── BookingContext.jsx
│   ├── FavoritesContext.jsx
│   ├── LanguageContext.jsx (EN/FA)
│   └── ReviewsContext.jsx
├── components/
│   ├── Navbar.jsx
│   ├── HeroSection.jsx  # Auto-sliding hero with crossfade
│   ├── MovieCard.jsx
│   ├── MoviePoster.jsx
│   ├── NowPlaying.jsx
│   ├── Recommendations.jsx
│   ├── TrailerModal.jsx
│   ├── ReviewSection.jsx
│   ├── SeatGrid.jsx
│   ├── BookingSummary.jsx
│   ├── GenreBadge.jsx
│   └── Footer.jsx
└── pages/
    ├── Landing.jsx      # Public landing page
    ├── Login.jsx
    ├── Signup.jsx
    ├── Home.jsx
    ├── MovieDetail.jsx
    ├── SeatSelection.jsx
    ├── Search.jsx
    ├── Favorites.jsx
    └── BookingHistory.jsx
```

## Features

- Landing page before login
- Protected routes (auth required)
- Hero slider with crossfade (no flicker)
- Movie detail + trailer modal
- Seat selection + booking
- Favorites with recommendations
- Booking history
- Search & genre filter
- EN / FA language toggle
- All data stored in localStorage
