const timeSpanPattern = /^(-)?(?:(\d+)\.)?(\d\d):(\d\d):(\d\d)(?:\.(\d{1,7}))?$/;

/**
 * Parses a .NET time amount, as produced by a `Stopwatch` instance.
 * Returns a numeric amount of time representing an amount of 100 nanosecond ticks.
 * 
 * @param text The string representation of the ticks
 * @returns A numeric amount of ticks from the string time amount
 */
export const parseTicks = (text : string) => {
  const match = timeSpanPattern.exec(text);
  if (!match) throw new Error(`Invalid TimeSpan: ${text}`);

  const [, sign, d = '0', h, m, s, f = ''] = match;
  const seconds = ((+d * 24 + +h) * 60 + +m) * 60 + +s;
  const ticks = seconds * 1e7 + +f.padEnd(7, '0');
  return sign ? -ticks : ticks;
}