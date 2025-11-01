import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const buildUrlParams = <T extends Record<string, string | number>>(
  params: T
): string => {
  if (!params) return "";
  const entries = Object.entries(params);
  if (entries.length === 0) return "";

  return entries
    .map(([key, value]) => {
      const paramValue = value ?? "";
      return `${key}=${encodeURIComponent(paramValue)}`;
    })
    .join("&");
};
