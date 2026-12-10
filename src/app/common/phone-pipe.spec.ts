import { PhonePipe } from './phone-pipe';

describe('PhonePipe', () => {
  const pipe = new PhonePipe();

  it('formats "0102030405" to "01 02 03 04 05"', () => {
    expect(pipe.transform('0102030405')).toBe('01 02 03 04 05');
  });

  it('returns an unknown format untouched', () => {
    expect(pipe.transform('123')).toBe('123');
  });

  it('accepts null', () => {
    expect(pipe.transform(null)).toBe('');
  });
});
