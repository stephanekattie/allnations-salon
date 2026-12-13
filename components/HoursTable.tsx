import { hours } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export default function HoursTable({ locale }: { locale: Locale }) {
  return (
    <table className="hours">
      <tbody>
        {hours.map((d) => (
          <tr key={d.day.en}>
            <td>{d.day[locale]}</td>
            <td style={d.closed ? { color: "var(--copper)" } : undefined}>
              {d.closed ? ui.closed[locale] : d.byAppointment ? ui.byAppointment[locale] : d.hours?.[locale]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
