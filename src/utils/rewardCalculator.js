export const calculatePoints = (amount) => {
  let points = 0;
  if (amount > 100) {
    points += (Math.floor(amount) - 100) * 2;
    points += 50; // 1 point for every dollar between 50 and 100
  } else if (amount > 50) {
    points += (Math.floor(amount) - 50);
  }
  return points;
};