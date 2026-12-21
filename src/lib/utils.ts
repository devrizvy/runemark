import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const priceFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Prices: thousands commas + two decimals so every figure aligns. */
export function formatPrice(amount: number) {
  return priceFormatter.format(amount);
}
