import { describe, test, expect } from 'vitest';
import { parseTicks } from './parseTicks';

describe('The parseTicks function', () => {
    test.for([
        [1234567, '00:00:00.1234567'],
        [1, '00:00:00.0000001'],
        [452967654321, '12:34:56.7654321']
    ])('should return %i for the input %s', ([expected, value]) => {
        expect(parseTicks(value as string)).toBe(expected);
    });

    test('should throw if the input is null', () => {
        expect(() => parseTicks(null as unknown as string)).toThrow();
    });

    test('should throw if the input is an empty string', () => {
        expect(() => parseTicks('')).toThrow();
    });

    test('should throw if the input is not a properly formatted timestamp', () => {
        expect(() => parseTicks('Elephants')).toThrow();
    });
});