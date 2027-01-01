export function CheckNumbers(number: number) {
  if (typeof number !== "number" || Number.isNaN(number)) {
    throw new Error("Invalid number");
  }

  return number;
}
