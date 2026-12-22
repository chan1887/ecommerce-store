import { createContext, useContext, useEffect, useState } from "react";

const HolidayContext = createContext(null);

const HOLIDAY_KEY = "storefront_holiday_theme";
const SNOW_KEY = "storefront_holiday_snow";

export function HolidayProvider({ children }) {
  const [holidayEnabled, setHolidayEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(HOLIDAY_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  const [snowEnabled, setSnowEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(SNOW_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HOLIDAY_KEY, String(holidayEnabled));
    } catch {
      // ignore storage errors
    }
  }, [holidayEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(SNOW_KEY, String(snowEnabled));
    } catch {
      // ignore storage errors
    }
  }, [snowEnabled]);

  const toggleHoliday = () => setHolidayEnabled((prev) => !prev);
  const toggleSnow = () => setSnowEnabled((prev) => !prev);

  return (
    <HolidayContext.Provider
      value={{
        holidayEnabled,
        snowEnabled,
        toggleHoliday,
        toggleSnow
      }}
    >
      {children}
    </HolidayContext.Provider>
  );
}

export function useHoliday() {
  const ctx = useContext(HolidayContext);
  if (!ctx) {
    throw new Error("useHoliday must be used within a HolidayProvider");
  }
  return ctx;
}
