type Props = {
  id: string;
  status: "available" | "selected" | "locked" | "booked";
  onClick: () => void;
};

export const Seat = ({ id, status, onClick }: Props) => {
  const getColor = () => {
    switch (status) {
      case "available":
        return "bg-gray-200";
      case "selected":
        return "bg-blue-500";
      case "locked":
        return "bg-yellow-500";
      case "booked":
        return "bg-red-500";
    }
  };

  return (
    <div
      className={`w-8 h-8 text-xs flex items-center justify-center rounded cursor-pointer ${getColor()}`}
      onClick={status === "available" || status === "selected" ? onClick : undefined}
    >
      {id}
    </div>
  );
};