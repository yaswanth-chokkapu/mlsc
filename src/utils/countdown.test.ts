import { describe, expect, it } from 'vitest';
import { getCountdownState } from './countdown';

const START_IST = '2026-11-28T09:30:00+05:30';
const END_IST = '2026-11-28T12:30:00+05:30';

describe('getCountdownState (Asia/Kolkata)', () => {
  it('computes accurate upcoming days/hours/minutes/seconds before start', () => {
    // 2026-11-27 22:30:00 IST -> exactly 11 hours before 2026-11-28 09:30:00 IST
    const now = Date.parse('2026-11-27T22:30:00+05:30');
    const state = getCountdownState(START_IST, END_IST, now);

    expect(state.phase).toBe('upcoming');
    expect(state.days).toBe(0);
    expect(state.hours).toBe(11);
    expect(state.minutes).toBe(0);
    expect(state.seconds).toBe(0);
  });

  it('produces identical results using UTC equivalent regardless of local timezone', () => {
    // 2026-11-28T09:30:00+05:30 === 2026-11-28T04:00:00Z
    const nowUtc = Date.parse('2026-11-28T03:58:30Z');
    const state = getCountdownState(START_IST, END_IST, nowUtc);

    expect(state.phase).toBe('upcoming');
    expect(state.days).toBe(0);
    expect(state.hours).toBe(0);
    expect(state.minutes).toBe(1);
    expect(state.seconds).toBe(30);
  });

  it('shows live state at exact start and during the event', () => {
    const atStart = Date.parse('2026-11-28T09:30:00+05:30');
    const midEvent = Date.parse('2026-11-28T11:00:00+05:30');

    expect(getCountdownState(START_IST, END_IST, atStart).phase).toBe('live');
    expect(getCountdownState(START_IST, END_IST, atStart).statusMessage).toBe(
      'The inauguration is happening now.'
    );
    expect(getCountdownState(START_IST, END_IST, midEvent).phase).toBe('live');
  });

  it('switches to completed state at and after 12:30 PM IST with zero negative numbers', () => {
    const atEnd = Date.parse('2026-11-28T12:30:00+05:30');
    const afterEnd = Date.parse('2026-11-29T10:00:00+05:30');

    const endState = getCountdownState(START_IST, END_IST, atEnd);
    const afterState = getCountdownState(START_IST, END_IST, afterEnd);

    expect(endState.phase).toBe('completed');
    expect(endState.statusMessage).toBe('Event completed');
    expect(endState.days).toBe(0);
    expect(endState.hours).toBe(0);
    expect(endState.minutes).toBe(0);
    expect(endState.seconds).toBe(0);

    expect(afterState.phase).toBe('completed');
    expect(afterState.statusMessage).toBe('Event completed');
  });
});
