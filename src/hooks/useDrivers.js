import { useEffect, useState } from "react";
import { defaultDrivers } from "../data/defaultDrivers.js";

const STORAGE_KEY = "polis-racing-drivers-v6";

function normalizeDrivers(drivers) {
  if (!Array.isArray(drivers) || drivers.length === 0) return defaultDrivers;
  return drivers.map((driver, index) => ({
    ...defaultDrivers[index % defaultDrivers.length],
    ...driver,
    photo: driver?.photo || defaultDrivers[index % defaultDrivers.length].photo
  }));
}

function loadDrivers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeDrivers(JSON.parse(saved)) : defaultDrivers;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return defaultDrivers;
  }
}

export function useDrivers() {
  const [items, setItems] = useState(loadDrivers);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Drivers could not be saved to LocalStorage:", error);
    }
  }, [items]);

  function createId() {
    return crypto?.randomUUID?.() || `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }

  function createDriver(driver) {
    setItems((current) => [{ ...driver, id: createId() }, ...current]);
  }

  function updateDriver(id, updates) {
    setItems((current) =>
      current.map((driver) => (driver.id === id ? { ...driver, ...updates } : driver))
    );
  }

  function deleteDriver(id) {
    setItems((current) => current.filter((driver) => driver.id !== id));
  }

  function resetDrivers() {
    setItems(defaultDrivers);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultDrivers));
    } catch (error) {
      console.error("Default drivers could not be saved to LocalStorage:", error);
    }
  }

  return { items, createDriver, updateDriver, deleteDriver, resetDrivers };
}
