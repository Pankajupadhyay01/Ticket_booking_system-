import { useEffect } from "react";

export const usePolling = (
  fn: () => void,
  interval: number = 3000
) => {
  useEffect(() => {
    const id = setInterval(fn, interval);
    return () => clearInterval(id);
  }, [fn, interval]);
};