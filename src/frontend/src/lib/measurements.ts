export function formatINR(amount: number): string {
  if (Number.isNaN(amount) || amount === 0) return "Rs 0";
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const [intPart, decPart] = absAmount.toFixed(2).split(".");
  const lastThree = intPart.slice(-3);
  const otherNumbers = intPart.slice(0, -3);
  const formatted =
    otherNumbers !== ""
      ? `${otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}`
      : lastThree;
  const result = `Rs ${formatted}${decPart !== "00" ? `.${decPart}` : ""}`;
  return isNegative ? `- ${result}` : result;
}

export function calculateArea(length: number, width: number): number {
  return Number((length * width).toFixed(2));
}

export function calculateVolume(
  length: number,
  width: number,
  height: number,
): number {
  return Number((length * width * height).toFixed(2));
}

export function calculatePerimeter(length: number, width: number): number {
  return Number((2 * (length + width)).toFixed(2));
}

export function calculateTotalCost(
  unitPrice: number,
  quantity: number,
): number {
  return Number((unitPrice * quantity).toFixed(2));
}
