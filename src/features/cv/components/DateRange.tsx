type Props = {
  locale: string;
  start: string;
  end?: string;
  /** "year" shows e.g. 2025 - Present, "month" shows e.g. Apr 2025 - Present */
  precision?: "year" | "month";
};

const formatDate = (date: string, locale: string, precision: "year" | "month") => {
  if (precision === "year") return date.slice(0, 4);
  return new Date(date).toLocaleDateString(locale === "en" ? "en-GB" : "sv-SE", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

export const CVDateRange = ({ locale, start, end, precision = "year" }: Props) => {
  const startDate = new Date(start);
  const endDate = end ? new Date(end) : new Date();
  const durationInDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <span
      className="text-xs text-neutral-600"
      title={`${durationInDays.toLocaleString(locale)} ${
        locale === "en" ? "days" : "dagar"
      } ${!end ? (locale === "en" ? "and counting" : "och pågår") : ""}`}
    >
      {formatDate(start, locale, precision)} {locale === "en" ? "-" : "–"}{" "}
      {end ? formatDate(end, locale, precision) : locale === "en" ? "Present" : "Nuvarande"}
    </span>
  );
};
