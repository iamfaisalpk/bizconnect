import { useEffect, useState } from "react";
import type { Offer } from "@/types/business";

function today() {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function useToday() {
  const [day, setDay] = useState(today);
  useEffect(() => {
    const refresh = () => setDay(today());
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => { clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  return day;
}

export function status(offer: Offer, day: string) {
  if (offer.end < day) return "Expired";
  if (!offer.published) return "Draft";
  return offer.start > day ? "Scheduled" : "Published";
}
