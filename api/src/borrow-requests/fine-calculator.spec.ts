
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-11-20T00:00:00');

  it('should return zero for an on-time return', () => {
    const returnDate = new Date('2026-11-20T00:00:00');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(0);
  });

  it('should calculate fines for a late return', () => {
    const returnDate = new Date('2026-11-23T00:00:00');

    expect(calculateFine(dueDate, returnDate, 50)).toBe(150);
  });
});
