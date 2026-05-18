import axios from "axios";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function fetcher<T = unknown>(url: string): Promise<T> {
  const res = await axios.get<T>(url);
  return res.data;
}

export function timeAgo(date: Date | string | number) {
  const s = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  const units: [string, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];

  for (const [name, sec] of units) {
    const val = Math.floor(s / sec);

    if (val) return `${val} ${name}${val > 1 ? "s" : ""} ago`;
  }
}

export function parseDevice(userAgent: string | null) {
  if (!userAgent) return "Unknown";

  if (userAgent.includes("iPhone")) return "iPhone";
  if (userAgent.includes("iPad")) return "iPad";
  if (userAgent.includes("Mac")) return "Mac";
  if (userAgent.includes("Windows")) return "Windows";
  if (userAgent.includes("Linux")) return "Linux";
  if (userAgent.includes("Android")) return "Android";

  return "Unknown";
}
