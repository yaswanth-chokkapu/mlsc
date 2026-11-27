import { useEffect, useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { getCountdownState, padTwoDigits } from '../../utils/countdown';

interface CountdownTimerProps {
  startDateTime: string;
  endDateTime: string;
  timezoneLabel?: string;
  liveMessage?: string;
  completedMessage?: string;
  compact?: boolean;
}

export function CountdownTimer({
  startDateTime,
  endDateTime,
  timezoneLabel = 'IST (Asia/Kolkata)',
  liveMessage = 'The inauguration is happening now.',
  completedMessage = 'Event completed',
  compact = false,
}: CountdownTimerProps) {
  const [state, setState] = useState(() =>
    getCountdownState(startDateTime, endDateTime, Date.now(), liveMessage, completedMessage)
  );

  useEffect(() => {
    const update = () => {
      setState(
        getCountdownState(
          startDateTime,
          endDateTime,
          Date.now(),
          liveMessage,
          completedMessage
        )
      );
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [startDateTime, endDateTime, liveMessage, completedMessage]);

  if (state.phase === 'completed') {
    return (
      <div
        className="inline-flex items-center gap-2 rounded-btn bg-warm-white border border-[#dcd6ce] px-4 py-2.5 text-sm font-semibold text-ink"
        role="status"
      >
        <CheckCircle2 className="w-4 h-4 text-azure shrink-0" aria-hidden="true" />
        <span>{state.statusMessage}</span>
      </div>
    );
  }

  if (state.phase === 'live') {
    return (
      <div
        className="inline-flex items-center gap-2 rounded-btn bg-[#e7f3cf] border border-[#b9d977] px-4 py-2.5 text-sm font-bold text-[#2d4a00]"
        role="status"
        aria-live="polite"
      >
        <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{state.statusMessage}</span>
      </div>
    );
  }

  const blocks = [
    { label: 'Days', value: padTwoDigits(state.days) },
    { label: 'Hours', value: padTwoDigits(state.hours) },
    { label: 'Minutes', value: padTwoDigits(state.minutes) },
    { label: 'Seconds', value: padTwoDigits(state.seconds) },
  ];

  return (
    <div aria-label={`Countdown in ${timezoneLabel}`}>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {blocks.map((block) => (
          <div
            key={block.label}
            className={`bg-navy text-white rounded-lg border border-[#0b4d8f] text-center ${
              compact ? 'px-2 py-2' : 'px-2.5 py-3 sm:px-3 sm:py-3.5'
            }`}
          >
            <div
              className={`font-bold tabular-nums tracking-tight text-ms-yellow ${
                compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {block.value}
            </div>
            <div className="mt-0.5 text-[11px] sm:text-xs font-medium uppercase tracking-wider text-light-blue">
              {block.label}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-azure shrink-0" aria-hidden="true" />
        <span>Timezone: {timezoneLabel}</span>
      </p>
    </div>
  );
}
