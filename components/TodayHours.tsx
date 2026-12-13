"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Shows today's opening hours, using the salon's time zone. */
export default function TodayHours({ locale }: { locale: Locale }) {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const weekday = new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      timeZone: "Europe/Amsterdam",
    }).format(new Date());
    const index = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(weekday);
    const day = hours[index];
    if (!day) return;
    if (day.closed) setText(ui.closedToday[locale]);
    else if (day.byAppointment) setText(`${ui.today[locale]}: ${ui.byAppointment[locale].toLowerCase()}`);
    else if (day.hours) setText(`${ui.today[locale]}: ${day.hours[locale]}`);
  }, [locale]);

  return <span className="hide-sm">{text ?? " "}</span>;
}
