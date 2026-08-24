const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const getMonthRange = (month) => {
  const value = MONTH_PATTERN.test(month || "")
    ? month
    : new Date().toISOString().slice(0, 7);

  const [year, monthNum] = value.split("-").map(Number);

  const start = new Date(Date.UTC(year, monthNum - 1, 1));
  const end = new Date(Date.UTC(year, monthNum, 1));

  return { start, end, month: value };
};

// Accepts an optional inclusive `from`/`to` (YYYY-MM-DD) date range, falling
// back to the single-month range when either is missing/invalid — lets
// callers (e.g. the Insights "This Year" view) request an arbitrary window
// without a dedicated endpoint.
const getDateRange = ({ from, to, month } = {}) => {
  if (DATE_PATTERN.test(from || "") && DATE_PATTERN.test(to || "")) {
    const start = new Date(`${from}T00:00:00.000Z`);
    const end = new Date(`${to}T00:00:00.000Z`);
    end.setUTCDate(end.getUTCDate() + 1);

    return { start, end };
  }

  return getMonthRange(month);
};

module.exports = { getMonthRange, getDateRange };
