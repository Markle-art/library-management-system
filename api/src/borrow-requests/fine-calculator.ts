
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (ratePerDay < 0) {
    throw new Error('Rate per day cannot be negative');
  }

  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  due.setHours(0, 0, 0, 0);
  returned.setHours(0, 0, 0, 0);

  const overdueMilliseconds = returned.getTime() - due.getTime();

  if (overdueMilliseconds <= 0) {
    return 0;
  }

  const overdueDays = Math.ceil(
    overdueMilliseconds / millisecondsPerDay,
  );

  return overdueDays * ratePerDay;
}
