export const FIRST_YEAR = 2019;
export const FIRST_DATE = `${FIRST_YEAR}-01-01`;

export const currentYear = () => new Date().getFullYear();

export const lastDate = () => `${currentYear()}-12-31`;

export const years = () => Array.from(
  { length: currentYear() - FIRST_YEAR + 1 },
  (_, index) => String(currentYear() - index),
);

// Reads "2021-05-01" as that day here. Without a time, JavaScript reads it as
// midnight in London, which is still the day before in the Americas.
export const parseDate = (date) => new Date(`${date}T00:00:00`);
