export type CountdownPhase = 'upcoming' | 'live' | 'completed';

export interface CountdownState {
  phase: CountdownPhase;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  statusMessage: string;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

/**
 * Computes timezone-independent countdown state from ISO-8601 timestamps
 * that include explicit offsets (e.g. +05:30 for Asia/Kolkata).
 */
export function getCountdownState(
  startDateTime: string,
  endDateTime: string,
  nowMs: number = Date.now(),
  liveMessage = 'The inauguration is happening now.',
  completedMessage = 'Event completed'
): CountdownState {
  const startMs = Date.parse(startDateTime);
  const endMs = Date.parse(endDateTime);

  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    return {
      phase: 'completed',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      statusMessage: completedMessage,
    };
  }

  if (nowMs >= endMs) {
    return {
      phase: 'completed',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      statusMessage: completedMessage,
    };
  }

  if (nowMs >= startMs) {
    return {
      phase: 'live',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      statusMessage: liveMessage,
    };
  }

  const remainingMs = Math.max(0, startMs - nowMs);
  const days = Math.floor(remainingMs / MS_PER_DAY);
  const hours = Math.floor((remainingMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remainingMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remainingMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    phase: 'upcoming',
    days,
    hours,
    minutes,
    seconds,
    statusMessage: '',
  };
}

export function padTwoDigits(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}
