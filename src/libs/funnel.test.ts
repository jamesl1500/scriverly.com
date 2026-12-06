import { describe, it, expect } from 'vitest';
import { signupHref } from './funnel';

describe('signupHref', () => {
  it('adds the source', () => {
    expect(signupHref({ source: 'pricing' })).toBe('/signup?source=pricing');
  });

  it('adds a premium plan intent', () => {
    expect(signupHref({ source: 'pricing', plan: 'premium' })).toBe('/signup?source=pricing&plan=premium');
  });

  it('omits the free plan', () => {
    expect(signupHref({ source: 'pricing', plan: 'free' })).toBe('/signup?source=pricing');
  });

  it('encodes unsafe characters', () => {
    expect(signupHref({ source: 'a b&c' })).toBe('/signup?source=a+b%26c');
  });
});
