import { describe, expect, it } from 'vitest';
import { quadratic, lens, trajectory } from '../site/lessons/models';

describe('classroom models', () => {
  it('translates, reflects and degenerates at zero', () => {
    expect(quadratic(-2, 3, -2, 1)).toBe(1);
    expect(quadratic(-3, -2, -2, 1)).toBe(quadratic(-1, -2, -2, 1));
    expect(quadratic(4, 0, -2, 1)).toBe(1);
  });
  it('covers both sides of the focal point and the 2f boundary', () => {
    expect(lens(20, 10)).toMatchObject({ v: 20, m: -1 });
    expect(lens(15, 10).v).toBe(30);
    expect(lens(30, 10).m).toBe(-0.5);
    expect(lens(10, 10).m).toBeNull();
    expect(lens(5, 10)).toMatchObject({ v: -10, m: 2 });
  });
  it('lands at the predicted range, maximized at 45 degrees', () => {
    const flight = (angle: number) => trajectory(20, angle, 9.8);
    expect(flight(30).range).toBeCloseTo(flight(60).range);
    expect(flight(45).range).toBeGreaterThan(flight(44).range);
    const p = flight(45);
    expect(p.position(p.duration / 2).y).toBeCloseTo(p.height);
    expect(p.position(p.duration).x).toBeCloseTo(p.range);
    expect(p.position(p.duration + 1).y).toBe(0);
    expect(p.position(p.duration / 2).vy).toBeCloseTo(0);
  });
});
