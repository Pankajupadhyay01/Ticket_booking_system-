import { getBookingStatus } from "@/services/api";

export const startPolling = (bookingId: string, setStatus: (status: "idle" | "processing" | "success" | "failed") => void) => {
  const interval = setInterval(async () => {
    try {
      const res = await getBookingStatus(bookingId);

      if (res.status === "confirmed") {
        setStatus("success");
        clearInterval(interval);
      }

      if (res.status === "failed") {
        setStatus("failed");
        clearInterval(interval);
      }
    } catch (err) {
      console.error(err);
    }
  }, 3000);
};