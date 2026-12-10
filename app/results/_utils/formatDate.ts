const options: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
};

const shortFormatter = new Intl.DateTimeFormat("fa-IR-u-nu-latn", options);
const fullFormatter = new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
  ...options,
  weekday: "long",
});

function format(formatter: Intl.DateTimeFormat, date?: string | null) {
  const parsed = new Date(date ?? "");
  return Number.isNaN(parsed.getTime()) ? "—" : formatter.format(parsed);
}

export const formatShortDate = (date?: string | null) =>
  format(shortFormatter, date);

export const formatFullDate = (date?: string | null) =>
  format(fullFormatter, date);
