import { describe, test, expect } from 'vitest';
import { formatTime } from './formatTime';

describe('The time formatting function', () => {
    test.for([
        ['45.34s', 453412345],
        ['453.41ms', 4534123],
        ['0.3456ms', 3456],
    ])('should return %s for %i ticks', ([expected, ticks]) => {
        expect(formatTime(ticks as number)).toBe(expected);
    });
});