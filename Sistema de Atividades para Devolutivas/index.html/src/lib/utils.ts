import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: string | number): string {
  if (!value) return "";
  const num = typeof value === "string" ? parseFloat(value.replace(/[^0-9,-]+/g,"").replace(",", ".")) : value;
  if (isNaN(num)) return typeof value === "string" ? value : "";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(num);
}
