import { useState, useEffect } from "react";

/**
 * useLocalStorage — a custom React hook
 *
 * Works exactly like useState, but also saves/loads the value
 * from localStorage so data survives page refreshes.
 *
 * Usage:
 *   const [name, setName] = useLocalStorage("username", "Guest");
 *   // "username" = the key in localStorage
 *   // "Guest"    = the default value if nothing is saved yet
 */
export function useLocalStorage(key, defaultValue) {
  // useState with a lazy initializer function
  // The function only runs ONCE when the component first mounts
  const [value, setValue] = useState(() => {
    try {
      // Try to read saved data from localStorage
      const saved = localStorage.getItem(key);

      if (saved !== null) {
        // localStorage stores strings, so we parse it back to JS
        return JSON.parse(saved);
      }

      // Nothing saved yet — use the default value
      return defaultValue;
    } catch (error) {
      // If JSON.parse fails (corrupted data), use default
      console.warn(`useLocalStorage: error reading key "${key}"`, error);
      return defaultValue;
    }
  });

  // useEffect runs after every render when `value` or `key` changes
  // It keeps localStorage in sync with our React state
  useEffect(() => {
    try {
      // Convert JS value to string and save it
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`useLocalStorage: error saving key "${key}"`, error);
    }
  }, [key, value]); // ← dependency array: only re-run when these change

  // Return exactly like useState — [currentValue, setterFunction]
  return [value, setValue];
}