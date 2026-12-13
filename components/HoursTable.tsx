import { getSiteData } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export default async function HoursTable({ locale }: { locale: Locale }) {
  const { hours } = await getSiteData();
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
