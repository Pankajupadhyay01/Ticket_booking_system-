export const generateSeats = (rows: number, cols: number) => {
  const seats = [];

  for (let i = 0; i < rows; i++) {
    const row = String.fromCharCode(65 + i);  
    for (let j = 1; j <= cols; j++) {
      seats.push(`${row}${j}`);
    }
  }

  return seats;
};