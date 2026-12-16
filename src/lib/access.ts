import { useEffect, useState } from "react";

export const FULL_PRICE = "5.00";
const KEY = "unwritten-full-game";
const EVENT = "unwritten-unlock";

export function readUnlocked() {
  if (typeof localStorage === "undefined") return false;
  return localStorage.getItem(KEY) === "1";
}

export function writeUnlocked() {
  localStorage.setItem(KEY, "1");
  window.dispatchEvent(new Event(EVENT));
}

export function useUnlocked() {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOn(readUnlocked());
    setReady(true);
    const sync = () => setOn(readUnlocked());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { on, ready, unlock: writeUnlocked };
}
