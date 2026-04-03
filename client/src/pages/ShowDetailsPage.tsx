import { useParams } from "react-router-dom";
import { SeatGrid } from "@/components/SeatGrid";
import { useSeatLock } from "@/hooks/useSeatLock";
import { useAuthStore, useBookingStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/useCountdown";
import { generateSeats } from "@/utils/generateSeat";
import { useEffect, useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { createBooking, getShowDetails, getBookingStatus } from "@/services/api";
import { handleError } from "@/lib/error-handler";
import type { Show } from "@/types/show.types";

export const ShowDetailsPage = () => {
    const { id } = useParams();

    const [show, setShow] = useState<Show | null>(null);
    const [open, setOpen] = useState(false);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "processing" | "success" | "failed">("idle");
    const [bookingId, setBookingId] = useState<string | null>(null);

    const user = useAuthStore((state) => state.user);
    const { selectedSeats, lockedSeats, setSelectedSeats, setGlobalLockedSeats, resetSelection } = useBookingStore();
    const { lock } = useSeatLock();

    const fetchShow = async () => {
        try {
            const res = await getShowDetails(id);
            setShow(res.data);
            setGlobalLockedSeats(res.data.lockedSeats || []);
        } catch (err) {
            handleError(err);
        }
    };

    useEffect(() => {
        fetchShow();
    }, [id]);

    // 🔥 Poll booking status
    useEffect(() => {
        if (status !== "processing" || !bookingId) return;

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

        return () => clearInterval(interval);
    }, [status, bookingId]);

    useEffect(() => {
        if (status === "success" || status === "failed") {
            fetchShow();
            resetSelection();

            setTimeout(() => {
                setOpen(false);
                setStatus("idle");
                setBookingId(null);
            }, 2000);
        }
    }, [status]);

    const seats = generateSeats(show?.totalRows || 0, show?.seatsPerRow || 0);
    const timeLeft = useCountdown(lockedSeats.length ? 300 : 0);

    if (!show) return <div className="p-8 text-center">Show not found</div>;

    const handleBookNow = async () => {
        if (!selectedSeats.length) return;

        try {
            await lock(show._id);
            setOpen(true);
        } catch {
            alert("Seats not available");
        }
    };

    const handleConfirmBooking = async () => {
        if (loading || status === "processing") return;

        try {
            setLoading(true);

            const res = await createBooking({
                userId: user?.id,
                showId: show._id,
                seats: selectedSeats,
            });

            setBookingId(res.bookingId);
            setStatus("processing");

        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center py-10 px-4">
            <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6">

                <h1 className="text-2xl font-bold text-center">{show.movieName}</h1>
                <p className="text-center text-gray-500">{show.theatreName}</p>

                <SeatGrid seats={seats} bookedSeats={show.bookedSeats} />

                <div className="mt-6 flex justify-between items-center">
                    <div>
                        <p className="text-sm">Selected:</p>
                        <p className="font-semibold">
                            {selectedSeats.length ? selectedSeats.join(", ") : "None"}
                        </p>
                    </div>

                    <div>
                        <Button onClick={handleBookNow} disabled={!selectedSeats.length}>
                            Book Now
                        </Button>
                    </div>
                </div>
            </div>

            <BookingModal
                open={open}
                onClose={() => {
                    setOpen(false);
                    setSelectedSeats([]);
                }}
                onConfirm={handleConfirmBooking}
                user={user}
                loading={loading}
                status={status}
            />
        </div>
    );
};