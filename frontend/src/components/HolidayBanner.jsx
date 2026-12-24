import { useHoliday } from "../context/HolidayContext.jsx";

export default function HolidayBanner() {
  const { holidayEnabled, snowEnabled, toggleSnow } = useHoliday();

  if (!holidayEnabled) return null;

  return (
    <div className="bg-emerald-950 text-amber-50 text-xs sm:text-sm py-2 px-4 border-b border-amber-500/20">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <p className="truncate tracking-wide">
          <span aria-hidden="true" className="mr-1.5">
            🎄
          </span>
          <span className="font-medium text-amber-200">Holiday Season</span>
          <span className="hidden sm:inline mx-2 text-emerald-600">·</span>
          <span className="hidden sm:inline text-emerald-100/90">
            Complimentary gift wrapping on every order
          </span>
        </p>

        <button
          type="button"
          onClick={toggleSnow}
          className="shrink-0 text-xs text-emerald-200 hover:text-amber-200 transition underline-offset-4 hover:underline"
          title="Toggle gentle snowfall"
        >
          {snowEnabled ? "Pause snow" : "Show snow"}
        </button>
      </div>
    </div>
  );
}
