import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy } from 'lucide-react';
import {
  calculateAddSubtract,
  calculateBusinessDaysAdd,
  calculateCountdown,
  calculateDaysBetween,
  formatLongDateUTC,
  getTodayUTCISO,
  shiftISODays,
} from '../lib/dateMath';

export type CalculatorMode = 'between' | 'add' | 'business' | 'countdown';

const MODES: { id: CalculatorMode; label: string }[] = [
  { id: 'between', label: 'Days Between' },
  { id: 'add', label: 'Add / Subtract' },
  { id: 'business', label: 'Business Days' },
  { id: 'countdown', label: 'Countdown' },
];

function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(n);
}

function getNextNewYearISO(): string {
  const today = getTodayUTCISO();
  const year = Number(today.slice(0, 4)) + 1;
  return `${String(year).padStart(4, '0')}-01-01`;
}

function parseNonNegativeInt(value: string): number {
  const cleaned = Number.parseInt(value, 10);
  if (Number.isNaN(cleaned) || cleaned < 0) return 0;
  return Math.min(cleaned, 100000);
}

export function DateCalculatorTool({
  activeMode,
  onModeChange,
}: {
  activeMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}) {
  const todayISO = useMemo(() => getTodayUTCISO(), []);

  // Mode 1: Days Between Dates
  const [startDate, setStartDate] = useState<string>(todayISO);
  const [endDate, setEndDate] = useState<string>(() => shiftISODays(todayISO, 30));
  const [includeEnd, setIncludeEnd] = useState<boolean>(false);

  // Mode 2: Add / Subtract Date
  const [baseDate, setBaseDate] = useState<string>(todayISO);
  const [direction, setDirection] = useState<'add' | 'subtract'>('add');
  const [yearsInput, setYearsInput] = useState<string>('0');
  const [monthsInput, setMonthsInput] = useState<string>('0');
  const [weeksInput, setWeeksInput] = useState<string>('0');
  const [daysInput, setDaysInput] = useState<string>('30');

  // Mode 3: Business Days Add
  const [bizBaseDate, setBizBaseDate] = useState<string>(todayISO);
  const [bizDirection, setBizDirection] = useState<'add' | 'subtract'>('add');
  const [bizCountInput, setBizCountInput] = useState<string>('10');

  // Mode 4: Live Countdown
  const [countdownTarget, setCountdownTarget] = useState<string>(() => shiftISODays(todayISO, 30));
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  // Copy feedback
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (activeMode !== 'countdown') return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeMode]);

  useEffect(() => {
    setCopied(false);
  }, [activeMode]);

  const betweenResult = useMemo(
    () => calculateDaysBetween(startDate, endDate, includeEnd),
    [startDate, endDate, includeEnd]
  );

  const addResult = useMemo(
    () =>
      calculateAddSubtract(
        baseDate,
        direction,
        parseNonNegativeInt(yearsInput),
        parseNonNegativeInt(monthsInput),
        parseNonNegativeInt(weeksInput),
        parseNonNegativeInt(daysInput)
      ),
    [baseDate, direction, yearsInput, monthsInput, weeksInput, daysInput]
  );

  const bizResult = useMemo(
    () => calculateBusinessDaysAdd(bizBaseDate, bizDirection, parseNonNegativeInt(bizCountInput)),
    [bizBaseDate, bizDirection, bizCountInput]
  );

  const countdownResult = useMemo(
    () => calculateCountdown(countdownTarget, nowMs),
    [countdownTarget, nowMs]
  );

  const copySummary = async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', 'true');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const getCopyText = (): string => {
    if (activeMode === 'between' && betweenResult) {
      return `${betweenResult.startISO} to ${betweenResult.endISO} (${
        betweenResult.includeEnd ? 'end date included' : 'end date excluded'
      }): ${formatNumber(betweenResult.totalDays)} calendar days | ${betweenResult.weeks} weeks, ${
        betweenResult.remainingDays
      } days | ${betweenResult.years}y ${betweenResult.months}m ${betweenResult.days}d | ${formatNumber(
        betweenResult.businessDays
      )} business days | ${formatNumber(betweenResult.hours)} hours | ${formatNumber(
        betweenResult.minutes
      )} minutes`;
    }
    if (activeMode === 'add' && addResult) {
      const verb = addResult.direction === 'add' ? 'plus' : 'minus';
      return `${addResult.baseISO} ${verb} ${parseNonNegativeInt(yearsInput)}y ${parseNonNegativeInt(
        monthsInput
      )}m ${parseNonNegativeInt(weeksInput)}w ${parseNonNegativeInt(daysInput)}d = ${
        addResult.resultISO
      } (${formatLongDateUTC(addResult.resultISO)})`;
    }
    if (activeMode === 'business' && bizResult) {
      const verb = bizResult.direction === 'add' ? '+' : '−';
      return `${bizResult.baseISO} ${verb}${bizResult.businessDaysMoved} business days = ${
        bizResult.resultISO
      } (${formatLongDateUTC(bizResult.resultISO)}) | ${bizResult.calendarDaysSpanned} calendar days, ${
        bizResult.weekendDaysSkipped
      } weekend days skipped`;
    }
    if (activeMode === 'countdown' && countdownResult) {
      if (countdownResult.isToday) {
        return `Countdown to ${countdownResult.targetISO}: Today (UTC)`;
      }
      const status = countdownResult.isPast ? 'since' : 'until';
      return `${formatNumber(countdownResult.days)}d ${String(countdownResult.hours).padStart(
        2,
        '0'
      )}h ${String(countdownResult.minutes).padStart(2, '0')}m ${String(
        countdownResult.seconds
      ).padStart(2, '0')}s ${status} ${countdownResult.targetISO} (${countdownResult.targetWeekday}, UTC)`;
    }
    return '';
  };

  return (
    <section
      id="calculator"
      aria-label="Date Calculator Tool"
      className="scroll-mt-20 rounded-lg border border-slate-200 bg-white"
    >
      {/* Mode Tab Bar */}
      <div
        role="tablist"
        aria-label="Calculator modes"
        className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50/70 p-2"
      >
        {MODES.map((mode) => {
          const selected = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${mode.id}`}
              id={`tab-${mode.id}`}
              onClick={() => onModeChange(mode.id)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                selected
                  ? 'bg-white text-[#1E3A8A] shadow-xs ring-1 ring-slate-200'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Calculator Body: 2-Column split on desktop (Inputs | Live Result) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="p-5 sm:p-7 lg:col-span-6 lg:border-r lg:border-slate-200">
          {activeMode === 'between' && (
            <div role="tabpanel" id="panel-between" aria-labelledby="tab-between" className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="start-date" className="block text-sm font-medium text-slate-800">
                    Start date
                  </label>
                  <input
                    id="start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                  />
                </div>
                <div>
                  <label htmlFor="end-date" className="block text-sm font-medium text-slate-800">
                    End date
                  </label>
                  <input
                    id="end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                  />
                </div>
              </div>

              {/* Quick actions & presets */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-slate-500">Presets:</span>
                <button
                  type="button"
                  onClick={() => setStartDate(todayISO)}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  Start Today
                </button>
                <button
                  type="button"
                  onClick={() => setEndDate(shiftISODays(startDate || todayISO, 30))}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  +30 days
                </button>
                <button
                  type="button"
                  onClick={() => setEndDate(shiftISODays(startDate || todayISO, 90))}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  +90 days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const prevStart = startDate;
                    setStartDate(endDate);
                    setEndDate(prevStart);
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                  Swap
                </button>
              </div>

              {/* Include / exclude end date toggle */}
              <div className="border-t border-slate-200 pt-4">
                <label
                  htmlFor="include-end-toggle"
                  className="flex min-h-[44px] cursor-pointer items-start gap-3"
                >
                  <input
                    id="include-end-toggle"
                    type="checkbox"
                    checked={includeEnd}
                    onChange={(e) => setIncludeEnd(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] accent-[#1E3A8A] focus:ring-[#1E3A8A]"
                  />
                  <span>
                    <span className="block text-sm font-medium text-slate-900">
                      Include end date in count (+1 day)
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                      Off measures elapsed 24-hour intervals (Jan 1 to Jan 31 = 30 days). On counts
                      both boundary dates (31 days).
                    </span>
                  </span>
                </label>
              </div>
            </div>
          )}

          {activeMode === 'add' && (
            <div role="tabpanel" id="panel-add" aria-labelledby="tab-add" className="space-y-5">
              <div>
                <label htmlFor="base-date" className="block text-sm font-medium text-slate-800">
                  Starting date
                </label>
                <input
                  id="base-date"
                  type="date"
                  value={baseDate}
                  onChange={(e) => setBaseDate(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-slate-500">Presets:</span>
                <button
                  type="button"
                  onClick={() => setBaseDate(todayISO)}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDirection('add');
                    setYearsInput('0');
                    setMonthsInput('0');
                    setWeeksInput('0');
                    setDaysInput('30');
                  }}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  +30 days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDirection('add');
                    setYearsInput('0');
                    setMonthsInput('0');
                    setWeeksInput('0');
                    setDaysInput('90');
                  }}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  +90 days
                </button>
              </div>

              {/* Operation direction */}
              <div>
                <span className="block text-sm font-medium text-slate-800">Operation</span>
                <div className="mt-1.5 inline-flex rounded-md border border-slate-200 bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setDirection('add')}
                    className={`min-h-[36px] whitespace-nowrap rounded px-4 py-1.5 text-sm font-medium transition-colors ${
                      direction === 'add'
                        ? 'bg-white text-[#1E3A8A] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Add (+)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDirection('subtract')}
                    className={`min-h-[36px] whitespace-nowrap rounded px-4 py-1.5 text-sm font-medium transition-colors ${
                      direction === 'subtract'
                        ? 'bg-white text-[#1E3A8A] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Subtract (−)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { id: 'add-years', label: 'Years', value: yearsInput, setter: setYearsInput },
                  { id: 'add-months', label: 'Months', value: monthsInput, setter: setMonthsInput },
                  { id: 'add-weeks', label: 'Weeks', value: weeksInput, setter: setWeeksInput },
                  { id: 'add-days', label: 'Days', value: daysInput, setter: setDaysInput },
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block text-xs font-medium text-slate-700">
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type="number"
                      min={0}
                      max={100000}
                      inputMode="numeric"
                      value={field.value}
                      onChange={(e) => field.setter(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeMode === 'business' && (
            <div role="tabpanel" id="panel-business" aria-labelledby="tab-business" className="space-y-5">
              <div>
                <label htmlFor="biz-base-date" className="block text-sm font-medium text-slate-800">
                  Starting date
                </label>
                <input
                  id="biz-base-date"
                  type="date"
                  value={bizBaseDate}
                  onChange={(e) => setBizBaseDate(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-sm font-medium text-slate-800">Direction</span>
                  <div className="mt-1.5 inline-flex w-full rounded-md border border-slate-200 bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setBizDirection('add')}
                      className={`min-h-[36px] flex-1 whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                        bizDirection === 'add'
                          ? 'bg-white text-[#1E3A8A] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Add (+)
                    </button>
                    <button
                      type="button"
                      onClick={() => setBizDirection('subtract')}
                      className={`min-h-[36px] flex-1 whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                        bizDirection === 'subtract'
                          ? 'bg-white text-[#1E3A8A] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Subtract (−)
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="biz-count" className="block text-sm font-medium text-slate-800">
                    Business days (Mon–Fri)
                  </label>
                  <input
                    id="biz-count"
                    type="number"
                    min={0}
                    max={100000}
                    inputMode="numeric"
                    value={bizCountInput}
                    onChange={(e) => setBizCountInput(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-slate-500">Presets:</span>
                <button
                  type="button"
                  onClick={() => setBizBaseDate(todayISO)}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Today
                </button>
                {[5, 10, 20, 30, 90].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setBizCountInput(String(d))}
                    className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {d} days
                  </button>
                ))}
              </div>

              <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                Skips Saturdays and Sundays automatically. National and company holidays vary by
                region and should be deducted manually if required for legal deadlines.
              </p>
            </div>
          )}

          {activeMode === 'countdown' && (
            <div role="tabpanel" id="panel-countdown" aria-labelledby="tab-countdown" className="space-y-5">
              <div>
                <label htmlFor="countdown-target" className="block text-sm font-medium text-slate-800">
                  Target date (00:00 UTC)
                </label>
                <input
                  id="countdown-target"
                  type="date"
                  value={countdownTarget}
                  onChange={(e) => setCountdownTarget(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums transition-colors focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-slate-500">Presets:</span>
                <button
                  type="button"
                  onClick={() => setCountdownTarget(todayISO)}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setCountdownTarget(shiftISODays(todayISO, 30))}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  +30 days
                </button>
                <button
                  type="button"
                  onClick={() => setCountdownTarget(shiftISODays(todayISO, 90))}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  +90 days
                </button>
                <button
                  type="button"
                  onClick={() => setCountdownTarget(getNextNewYearISO())}
                  className="min-h-[34px] whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Next Jan 1
                </button>
              </div>

              <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                Updates live every second against 00:00:00 UTC on your chosen target date, avoiding
                timezone drift when sharing milestones across distributed teams.
              </p>
            </div>
          )}
        </div>

        {/* Right: Live Result */}
        <div
          aria-live="polite"
          className="flex flex-col justify-between bg-slate-50/60 p-5 sm:p-7 lg:col-span-6"
        >
          {activeMode === 'between' && (
            betweenResult ? (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {betweenResult.includeEnd ? 'Inclusive span' : 'Elapsed interval'} · UTC
                    </p>
                    <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
                      {formatNumber(betweenResult.totalDays)}{' '}
                      <span className="font-sans text-xl font-normal text-slate-600 sm:text-2xl">
                        {betweenResult.totalDays === 1 ? 'day' : 'days'}
                      </span>
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                      {betweenResult.startWeekday},{' '}
                      <span className="font-mono text-slate-800">{betweenResult.startISO}</span> to{' '}
                      {betweenResult.endWeekday},{' '}
                      <span className="font-mono text-slate-800">{betweenResult.endISO}</span>
                      {betweenResult.isReversed ? ' · reversed range' : ''}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-200 pt-5">
                  <div>
                    <dt className="text-xs text-slate-500">Weeks + days</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatNumber(betweenResult.weeks)}w {betweenResult.remainingDays}d
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Years, months, days</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {betweenResult.years}y {betweenResult.months}m {betweenResult.days}d
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Business days (Mon–Fri)</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-[#1E3A8A] tabular-nums">
                      {formatNumber(betweenResult.businessDays)}
                      <span className="ml-2 font-sans text-xs font-normal text-slate-500">
                        ({formatNumber(betweenResult.weekendDays)} weekend)
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Hours / minutes</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatNumber(betweenResult.hours)}{' '}
                      <span className="font-sans text-xs font-normal text-slate-500">hrs</span>
                      <span className="block text-xs font-normal text-slate-500">
                        {formatNumber(betweenResult.minutes)} min
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="text-sm text-slate-600">Select valid start and end dates to calculate.</p>
            )
          )}

          {activeMode === 'add' && (
            addResult ? (
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Resulting date · {addResult.direction === 'add' ? 'Added' : 'Subtracted'} · UTC
                </p>
                <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
                  {addResult.resultISO}
                </p>
                <p className="mt-2 text-base font-medium text-[#1E3A8A]">
                  {formatLongDateUTC(addResult.resultISO)}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-200 pt-5">
                  <div>
                    <dt className="text-xs text-slate-500">Day of week</dt>
                    <dd className="mt-1 text-base font-semibold text-slate-900">{addResult.weekday}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Total calendar shift</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatNumber(addResult.totalCalendarDays)}{' '}
                      <span className="font-sans text-xs font-normal text-slate-500">days</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Starting date</dt>
                    <dd className="mt-1 font-mono text-sm text-slate-700 tabular-nums">
                      {addResult.baseISO}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Leap year status</dt>
                    <dd className="mt-1 text-sm text-slate-700">
                      {addResult.isLeapYearResult ? 'Leap year (366 days)' : 'Common year (365 days)'}
                    </dd>
                  </div>
                </dl>

                {addResult.clampedMonthEnd && (
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    Month-end adjustment applied: day clamped to the last valid date of the target
                    month.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Enter a valid starting date to calculate.</p>
            )
          )}

          {activeMode === 'business' && (
            bizResult ? (
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Target business date · Mon–Fri only · UTC
                </p>
                <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
                  {bizResult.resultISO}
                </p>
                <p className="mt-2 text-base font-medium text-[#1E3A8A]">
                  {formatLongDateUTC(bizResult.resultISO)}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-200 pt-5">
                  <div>
                    <dt className="text-xs text-slate-500">Business days moved</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {bizResult.direction === 'add' ? '+' : '−'}
                      {formatNumber(bizResult.businessDaysMoved)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Calendar days spanned</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatNumber(bizResult.calendarDaysSpanned)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Weekend days skipped</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {formatNumber(bizResult.weekendDaysSkipped)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Landing weekday</dt>
                    <dd className="mt-1 text-base font-semibold text-slate-900">{bizResult.weekday}</dd>
                  </div>
                </dl>

                {bizResult.startedOnWeekend && (
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    Starting date falls on a weekend, so counting began from the next business day
                    in the selected direction.
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Enter a valid starting date to calculate.</p>
            )
          )}

          {activeMode === 'countdown' && (
            countdownResult ? (
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {countdownResult.isToday
                    ? 'Target date is today (UTC)'
                    : countdownResult.isPast
                    ? 'Elapsed since target (00:00 UTC)'
                    : 'Live time remaining (to 00:00 UTC)'}
                </p>

                <div className="mt-3 grid grid-cols-4 gap-3">
                  {[
                    { value: formatNumber(countdownResult.days), label: 'Days' },
                    { value: String(countdownResult.hours).padStart(2, '0'), label: 'Hours' },
                    { value: String(countdownResult.minutes).padStart(2, '0'), label: 'Minutes' },
                    { value: String(countdownResult.seconds).padStart(2, '0'), label: 'Seconds' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="border-b-2 border-[#1E3A8A]/20 pb-2"
                    >
                      <span className="block font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-4xl">
                        {unit.value}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">{unit.label}</span>
                    </div>
                  ))}
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-slate-200 pt-4 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Target date</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">
                      {countdownResult.targetWeekday}, {countdownResult.targetISO}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Equivalent weeks</dt>
                    <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                      {formatNumber(countdownResult.weeks)}w {countdownResult.remainingDays}d
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="text-sm text-slate-600">Select a valid target date to start countdown.</p>
            )
          )}

          {/* Bottom result action row */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <span className="text-xs text-slate-500">
              Timezone-safe UTC arithmetic · No server calls
            </span>
            <button
              type="button"
              onClick={() => copySummary(getCopyText())}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#172554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Result
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
