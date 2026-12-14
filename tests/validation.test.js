import { describe, it, expect } from 'vitest';
import { normalizeMinutes, normalizeTitle } from '../validation.js';

describe('normalizeTitle', () => {
  it('trims outer spaces and keeps valid title', () => {
    expect(normalizeTitle('  Борщ український  ')).toBe('Борщ український');
  });

  it('rejects too short or too long titles', () => {
    expect(normalizeTitle('Суп')).toBe('Суп');
    expect(normalizeTitle('ab')).toBeNull();
    expect(normalizeTitle('a'.repeat(61))).toBeNull();
  });

  it('rejects non-string titles', () => {
    expect(normalizeTitle(null)).toBeNull();
    expect(normalizeTitle(123)).toBeNull();
  });
});

describe('normalizeMinutes', () => {
  it.each([1, 30, 240])('accepts valid minutes %i', value => {
    expect(normalizeMinutes(value)).toBe(value);
  });

  it.each([0, -5, 241, 999])('rejects out-of-range minutes %i', value => {
    expect(normalizeMinutes(value)).toBeNull();
  });

  it.each([15.5, NaN, Infinity, -Infinity])(
    'rejects non-integer or non-finite numbers %s',
    value => {
      expect(normalizeMinutes(value)).toBeNull();
    }
  );

  it.each(['30', null, undefined, true, {}])(
    'rejects non-number values %s',
    value => {
      expect(normalizeMinutes(value)).toBeNull();
    }
  );
});