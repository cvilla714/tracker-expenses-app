import { totalPerMonth } from '../components/Chart/BarChart';
import { parseDate } from '../dates';

describe('Expenses of each month', () => {
  test('adds the amounts to the right month', () => {
    const totals = totalPerMonth([
      { date: '2026-01-01', amount: 10.5 },
      { date: '2026-01-31', amount: 4.5 },
      { date: '2026-12-31', amount: 7 },
    ]);
    expect(totals[0]).toBe(15);
    expect(totals[11]).toBe(7);
  });

  test('keeps the day that was chosen', () => {
    expect(parseDate('2026-05-01').getDate()).toBe(1);
  });
});
