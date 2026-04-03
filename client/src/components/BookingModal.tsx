import { useState } from "react";
import { Button } from "@/components/ui/button";

type Props = {
    open: boolean;
    onClose: () => void;
    onConfirm: (data: { name: string }) => void;
    user: any;
    loading: boolean;
    status: string;
};

export const BookingModal = ({
    open,
    onClose,
    onConfirm,
    user,
    loading,
    status,
}: Props) => {
    const [name, setName] = useState(user?.name || "");

    if (!open) return null;

    const handleConfirm = () => {
        if (!name.trim()) {
            alert("Enter name");
            return;
        }
        onConfirm({ name });
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl w-full max-w-sm flex flex-col gap-4">

                <h2 className="text-xl font-bold text-center">Confirm Booking</h2>

                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 rounded"
                    placeholder="Enter your name"
                />
 
                {status === "processing" && (
                    <p className="text-yellow-500 text-center">Processing...</p>
                )}
                {status === "success" && (
                    <p className="text-green-500 text-center">Confirmed ✅</p>
                )}
                {status === "failed" && (
                    <p className="text-red-500 text-center">Failed ❌</p>
                )}

                <div className="flex gap-2">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>

                    <Button
                        onClick={handleConfirm}
                        disabled={loading || status === "processing"}
                    >
                        {loading ? "Processing..." : "Confirm"}
                    </Button>
                </div>
            </div>
        </div>
    );
};