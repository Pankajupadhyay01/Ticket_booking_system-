import { AppError } from "@/lib/error-handler";
import type { Show } from "@/types/show.types";

const BASE_URL = "http://localhost:5000/api/v1";

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new AppError(error.message || "Failed to communicate with server");
  }

  return res.json();
}

export const getShows = () => apiFetch<{ data: Show[] }>("/shows");

export const getShowDetails = (id: string) =>
  apiFetch<{ data: Show }>(`/shows/${id}`);

export const lockSeats = (data: {
    showId: string;
    seats: string[];
    userId: string;
}) =>
    apiFetch("/seats/lock", {
        method: "POST",
        body: JSON.stringify(data),
    });

export const createBooking = (data: any) =>
    apiFetch("/booking", {
        method: "POST",
        body: JSON.stringify(data),
    });

export const getBookingStatus = (id: string) =>
    apiFetch(`/booking/${id}`);

export const createShow = (data: any) =>
    apiFetch("/shows", {
        method: "POST",
        body: JSON.stringify(data),
    });