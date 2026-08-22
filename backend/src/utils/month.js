const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

const getMonthRange = (month) => {
  const value = MONTH_PATTERN.test(month || "")
    ? month
    : new Date().toISOString().slice(0, 7);

  const [year, monthNum] = value.split("-").map(Number);

  const start = new Date(Date.UTC(year, monthNum - 1, 1));
  const end = new Date(Date.UTC(year, monthNum, 1));

  return { start, end, month: value };
};

module.exports = { getMonthRange };
