import { useHoliday } from "../context/HolidayContext.jsx";

const FLAKES = [
  { left: "2%", size: 6, duration: "11s", delay: "-1s", opacity: 0.85 },
  { left: "6%", size: 5, duration: "14s", delay: "-6s", opacity: 0.7 },
  { left: "10%", size: 8, duration: "13s", delay: "-3s", opacity: 0.75 },
  { left: "14%", size: 5, duration: "16s", delay: "-9s", opacity: 0.65 },
  { left: "18%", size: 7, duration: "12s", delay: "-4s", opacity: 0.8 },
  { left: "22%", size: 9, duration: "17s", delay: "-11s", opacity: 0.6 },
  { left: "26%", size: 5, duration: "13s", delay: "-2s", opacity: 0.75 },
  { left: "31%", size: 6, duration: "15s", delay: "-8s", opacity: 0.7 },
  { left: "35%", size: 8, duration: "11s", delay: "-5s", opacity: 0.8 },
  { left: "39%", size: 5, duration: "14s", delay: "-10s", opacity: 0.65 },
  { left: "44%", size: 7, duration: "13s", delay: "-4s", opacity: 0.85 },
  { left: "48%", size: 9, duration: "16s", delay: "-12s", opacity: 0.65 },
  { left: "52%", size: 5, duration: "12s", delay: "-7s", opacity: 0.75 },
  { left: "56%", size: 6, duration: "15s", delay: "-1s", opacity: 0.7 },
  { left: "60%", size: 8, duration: "14s", delay: "-9s", opacity: 0.8 },
  { left: "64%", size: 5, duration: "11s", delay: "-3s", opacity: 0.65 },
  { left: "68%", size: 7, duration: "16s", delay: "-13s", opacity: 0.75 },
  { left: "72%", size: 9, duration: "13s", delay: "-6s", opacity: 0.7 },
  { left: "76%", size: 5, duration: "15s", delay: "-10s", opacity: 0.65 },
  { left: "80%", size: 6, duration: "12s", delay: "-2s", opacity: 0.8 },
  { left: "84%", size: 8, duration: "17s", delay: "-8s", opacity: 0.7 },
  { left: "88%", size: 5, duration: "14s", delay: "-5s", opacity: 0.75 },
  { left: "92%", size: 7, duration: "11s", delay: "-11s", opacity: 0.8 },
  { left: "96%", size: 6, duration: "15s", delay: "-4s", opacity: 0.7 },
  { left: "8%", size: 6, duration: "18s", delay: "-14s", opacity: 0.6 },
  { left: "29%", size: 7, duration: "16s", delay: "-7s", opacity: 0.65 },
  { left: "58%", size: 6, duration: "18s", delay: "-15s", opacity: 0.6 },
  { left: "82%", size: 7, duration: "19s", delay: "-12s", opacity: 0.65 }
];

export default function Snowfall() {
  const { holidayEnabled, snowEnabled } = useHoliday();

  if (!holidayEnabled || !snowEnabled) return null;

  return (
    <div
      aria-hidden="true"
      className="snowfall-layer pointer-events-none fixed inset-0 z-20 overflow-hidden"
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
