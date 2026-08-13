export const employmentStartDate = '2023-04-02' as const;

function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function tenureFrom(
  start: string,
  now: Date = new Date(),
): { years: number; months: number } {
  const startDate = parseDate(start);

  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();

  if (now.getDate() < startDate.getDate()) {
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years < 0 || (years === 0 && months < 0)) {
    return { years: 0, months: 0 };
  }

  return { years, months };
}

export function formatTenure(
  start: string = employmentStartDate,
  now?: Date,
): string {
  const { years, months } = tenureFrom(start, now);
  const yearPart = `${years} ${years === 1 ? 'year' : 'years'}`;
  const monthPart = `${months} ${months === 1 ? 'month' : 'months'}`;

  if (years > 0 && months > 0) {
    return `${yearPart} ${monthPart}`;
  }

  if (years > 0) {
    return yearPart;
  }

  return monthPart;
}

export function formatYearsPlus(
  start: string = employmentStartDate,
  now?: Date,
): string {
  const { years } = tenureFrom(start, now);
  return `${years}+ years`;
}

export function formatPeriod(start: string = employmentStartDate): string {
  const startDate = parseDate(start);
  const formatted = startDate.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  return `${formatted} – Present`;
}
