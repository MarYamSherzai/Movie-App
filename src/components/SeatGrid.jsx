import { motion } from "framer-motion";

const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const COLS = 10;

function generateOccupied(movieId) {
  const seed = movieId * 13;
  const occupied = new Set();
  for (let i = 0; i < 20; i++) {
    const r = ROWS[Math.floor(((seed * (i + 1) * 7) % ROWS.length + ROWS.length) % ROWS.length)];
    const c = ((seed * (i + 3) * 11) % COLS) + 1;
    occupied.add(`${r}${c}`);
  }
  return occupied;
}

export default function SeatGrid({ movieId, selectedSeats, onSeatToggle, t }) {
  const occupied = generateOccupied(movieId);

  return (
    <div className="space-y-2">
      {ROWS.map((row, rowIdx) => (
        <div key={row} className="flex items-center gap-1 sm:gap-2">
          <span className="w-5 text-xs text-muted-foreground font-mono">{row}</span>
          <div className="flex gap-1 sm:gap-1.5 flex-1 justify-center">
            {Array.from({ length: COLS }, (_, i) => {
              const seatId = `${row}${i + 1}`;
              const isOccupied = occupied.has(seatId);
              const isSelected = selectedSeats.includes(seatId);

              return (
                <motion.button
                  key={seatId}
                  whileHover={!isOccupied ? { scale: 1.15 } : {}}
                  whileTap={!isOccupied ? { scale: 0.92 } : {}}
                  disabled={isOccupied}
                  onClick={() => !isOccupied && onSeatToggle(seatId)}
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-t-lg text-xs font-medium transition-colors ${
                    isOccupied
                      ? "bg-muted/40 text-muted-foreground/30 cursor-not-allowed"
                      : isSelected
                      ? "bg-primary text-white shadow-sm shadow-primary/50"
                      : "bg-secondary hover:bg-secondary/80 text-secondary-foreground cursor-pointer"
                  }`}
                  title={seatId}
                >
                  {i + 1}
                </motion.button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
