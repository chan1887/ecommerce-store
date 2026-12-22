import { useHoliday } from "../context/HolidayContext.jsx";

const FLAKES = [
  { left: "4%", size: 4, duration: "13s", delay: "-1s", opacity: 0.45 },
  { left: "10%", size: 3, duration: "16s", delay: "-7s", opacity: 0.35 },
  { left: "16%", size: 5, duration: "14s", delay: "-3s", opacity: 0.4 },
  { left: "23%", size: 3, duration: "18s", delay: "-11s", opacity: 0.3 },
  { left: "29%", size: 4, duration: "15s", delay: "-5s", opacity: 0.45 },
  { left: "36%", size: 6, duration: "19s", delay: "-9s", opacity: 0.3 },
  { left: "42%", size: 3, duration: "14s", delay: "-2s", opacity: 0.4 },
  { left: "49%", size: 4, duration: "17s", delay: "-13s", opacity: 0.35 },
  { left: "55%", size: 5, duration: "13s", delay: "-6s", opacity: 0.4 },
  { left: "62%", size: 3, duration: "16s", delay: "-10s", opacity: 0.3 },
  { left: "68%", size: 4, duration: "15s", delay: "-4s", opacity: 0.45 },
  { left: "74%", size: 5, duration: "18s", delay: "-12s", opacity: 0.35 },
  { left: "81%", size: 3, duration: "14s", delay: "-8s", opacity: 0.4 },
  { left: "87%", size: 4, duration: "17s", delay: "-3s", opacity: 0.35 },
  { left: "93%", size: 6, duration: "20s", delay: "-15s", opacity: 0.25 },
  { left: "97%", size: 3, duration: "15s", delay: "-6s", opacity: 0.4 }
];

export default function Snowfall() {
  const { holidayEnabled, snowEnabled } = useHoliday();

  if (!holidayEnabled || !snowEnabled) return null;

  return (
    <div
      aria-hidden="true"
      className="snowfall-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay
          }}
        />
      ))}
    </div>
  );
}
