import { Button } from "@/components/ui/button";
import type { Show } from "@/types/show.types";

type Props = {
    show: Show;
    onView: (id: string) => void;
};

export const ShowCard = ({ show, onView }: Props) => {
    return (
        <div className="border rounded-xl p-4 shadow-sm space-y-2 bg-white">
            <h3 className="text-lg font-semibold">
                {show.movieName}
            </h3>

            <p className="text-sm text-gray-600">
                {show.theatreName}
            </p>

            <p className="text-sm">
                {new Date(show.showTime).toLocaleString()}
            </p>

            <Button
                className="w-full mt-2"
                onClick={() => onView(show._id)}
            >
                View Seats
            </Button>
        </div>
    );
};