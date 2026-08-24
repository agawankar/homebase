const pad = (value) => String(value).padStart(2, "0");

export const toISODate = (date) => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;

export const todayISODate = () => toISODate(new Date());

// Monday-start week containing `date`, matching the calendar's Mon-Sun header
export const startOfWeek = (date = new Date()) => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setUTCDate(d.getUTCDate() + diff);
  return d;
};

export const endOfWeek = (date = new Date()) => {
  const start = startOfWeek(date);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 6);
  return end;
};

export const yearRange = (year) => ({
  from: `${year}-01-01`,
  to: `${year}-12-31`,
});

// Filters an already-fetched (current month) list down to Today/This Week —
// This Week may miss a couple of days if the week spans a month boundary,
// an accepted simplification since the data was only fetched for one month.
export const filterByRange = (items, range) => {
  if (range === "month") {
    return items;
  }

  if (range === "today") {
    const today = todayISODate();
    return items.filter((item) => item.date.slice(0, 10) === today);
  }

  if (range === "week") {
    const start = toISODate(startOfWeek());
    const end = toISODate(endOfWeek());
    return items.filter((item) => {
      const key = item.date.slice(0, 10);
      return key >= start && key <= end;
    });
  }

  return items;
};

// Group-header label for a transaction list ("Today" / "Yesterday" / "14 Apr")
// or, with `long`, the Calendar day-detail heading ("Tuesday, 14 April")
export const formatDayHeading = (dateStr, { long = false } = {}) => {
  const key = dateStr.slice(0, 10);
  const date = new Date(`${key}T00:00:00.000Z`);

  if (!long) {
    if (key === todayISODate()) {
      return "Today";
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (key === toISODate(yesterday)) {
      return "Yesterday";
    }

    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "UTC" });
  }

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    timeZone: "UTC",
  });
};
