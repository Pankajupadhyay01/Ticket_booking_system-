import { useEffect, useState } from "react";
import { dummyShows } from "@/utils/dummyShows";
import { ShowCard } from "@/components/ShowCard";
import { useNavigate } from "react-router-dom";
import type { Show } from "@/types/show.types";
import { getShows } from "@/services/api";
import { handleError } from "@/lib/error-handler";

export const ShowsListPage = () => {
  const [shows, setShows] = useState<Show[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const response = await getShows();
        setShows(response.data);
      } catch (error) {
        handleError(error);
      }
    };
    fetchShows();
  }, []);

  const handleView = (id: string) => {
    navigate(`/shows/${id}`);
  };

  return (
    <div className="p-6 space-y-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold">
        Available Shows
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {shows.map((show) => (
          <ShowCard
            key={show._id}
            show={show}
            onView={handleView}
          />
        ))}
      </div>
    </div>
  );
};