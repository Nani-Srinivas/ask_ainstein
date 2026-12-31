import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CHAIN_SUMMARY, type ProgressStage } from '../data/trainingData';

interface TrainingProgressSectionProps {
  activeStageFilter: ProgressStage | 'all';
  onFilterByStage: (stage: ProgressStage) => void;
  onOpenAnalysis: () => void;
}

interface BarColumn {
  id: string;
  label: string;
  sublabel: string;
  total: number;
  stage: ProgressStage;
  accentValue: number;
  darkValue: number;
  isCompleted?: boolean;
}

export function TrainingProgressSection({
  activeStageFilter,
  onFilterByStage,
  onOpenAnalysis,
}: TrainingProgressSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const maxVal = 500;

  const columns: BarColumn[] = [
    {
      id: 'completed',
      label: 'Done',
      sublabel: 'Completed on time',
      total: CHAIN_SUMMARY.completed,
      stage: 'completed',
      accentValue: CHAIN_SUMMARY.completed,
      darkValue: 0,
      isCompleted: true,
    },
    {
      id: 'not_opened',
      label: 'Unopened',
      sublabel: 'Never opened course',
      total: CHAIN_SUMMARY.neverOpened,
      stage: 'never_opened',
      accentValue: 0,
      darkValue: CHAIN_SUMMARY.neverOpened,
    },
    {
      id: 'no_quiz',
      label: 'No Quiz',
      sublabel: "Opened, didn't start quiz",
      total: CHAIN_SUMMARY.openedNoQuiz,
      stage: 'opened_no_quiz',
      accentValue: 0,
      darkValue: CHAIN_SUMMARY.openedNoQuiz,
    },
    {
      id: 'quiz_incomplete',
      label: 'Quiz started, not completed',
      sublabel: '330 Q3 · 90 other Qs',
      total: CHAIN_SUMMARY.quizStartedIncomplete,
      stage: 'stopped_q3',
      accentValue: CHAIN_SUMMARY.stoppedAtQ3,
      darkValue: CHAIN_SUMMARY.stoppedOtherQuestions,
    },
  ];

  const activeCol = columns.find((c) => c.id === hoveredId) ?? columns[3];

  return (
    <section
      aria-labelledby="progress-heading"
      className="flex h-full flex-col justify-between rounded-[24px] border border-[#DDE5DF] bg-white p-5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            id="progress-heading"
            className="font-display text-[17px] font-semibold tracking-tight text-[#062B1A] dark:text-white"
          >
            Training Progress
          </h2>
          <p className="mt-0.5 text-[12px] text-[#5C7065] dark:text-emerald-100/65">
            Exact chain-wide split across 1,200 employees
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenAnalysis}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DDE5DF] bg-[#F4F7F5] text-[#062B1A] transition-colors hover:bg-[#E4ECE6] dark:border-white/10 dark:bg-[#1C2A22] dark:text-white"
          title="Open Question 3 drop-off brief"
          aria-label="Open Question 3 drop-off brief"
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Inner framed chart box */}
      <div className="mt-4 flex flex-1 flex-col justify-between rounded-[18px] bg-[#F4F7F5] p-4 dark:bg-[#0D1611]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
          <span className="font-semibold text-[#062B1A] dark:text-emerald-50">
            {activeCol.sublabel} ·{' '}
            <span className="font-mono tabular-nums">{activeCol.total}</span>
          </span>
          <div className="flex items-center gap-3 text-[11px] text-[#5C7065] dark:text-emerald-100/65">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#00B651]" aria-hidden="true" />
              Done
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#DC2626]" aria-hidden="true" />
              Q3
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#062B1A] dark:bg-emerald-200" aria-hidden="true" />
              Other
            </span>
          </div>
        </div>

        {/* SVG Striped Stacked Bar Chart */}
        <div className="mt-3 flex-1">
          <svg
            viewBox="0 0 380 185"
            className="h-[178px] w-full overflow-visible"
            role="img"
            aria-label="Training progress bar chart: Completed 480, Never Opened 240, No Quiz 60, Quiz Started Incomplete 420 (330 at Question 3 and 90 at other questions)."
          >
            <defs>
              <pattern
                id="emerald-hatch"
                width="8"
                height="8"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <rect width="8" height="8" fill="#00B651" />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="8"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="3.2"
                />
              </pattern>
              <pattern
                id="q3-hatch"
                width="8"
                height="8"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <rect width="8" height="8" fill="#DC2626" />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="8"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="3.2"
                />
              </pattern>
            </defs>

            {/* Y-axis horizontal gridlines */}
            {[0, 100, 200, 300, 400, 500].map((tick) => {
              const y = 148 - (tick / maxVal) * 126;
              return (
                <g key={tick}>
                  <line
                    x1="34"
                    x2="372"
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    className="text-[#D4DFD7] dark:text-white/10"
                    strokeDasharray={tick === 0 ? undefined : '2 4'}
                    strokeWidth="1"
                  />
                  <text
                    x="26"
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#5C7065] font-mono text-[10px] tabular-nums dark:fill-emerald-100/60"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Bars */}
            {columns.map((col, idx) => {
              const x = 60 + idx * 78;
              const barW = 42;
              const baseLine = 148;
              const darkH = (col.darkValue / maxVal) * 126;
              const accentH = (col.accentValue / maxVal) * 126;
              const gap = darkH > 0 && accentH > 0 ? 5 : 0;
              const darkY = baseLine - darkH;
              const accentY = darkY - gap - accentH;
              const isSelected = activeStageFilter === col.stage || hoveredId === col.id;
              const topY = accentH > 0 ? accentY : darkY;

              return (
                <g
                  key={col.id}
                  onMouseEnter={() => setHoveredId(col.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onFilterByStage(col.stage)}
                  className="cursor-pointer"
                >
                  <rect x={x - 10} y={10} width={barW + 20} height={165} fill="transparent" />

                  {col.darkValue > 0 && (
                    <rect
                      x={x}
                      y={darkY}
                      width={barW}
                      height={Math.max(darkH, 6)}
                      rx="8"
                      className="fill-[#062B1A] transition-opacity dark:fill-emerald-200"
                      opacity={hoveredId && hoveredId !== col.id ? 0.55 : 1}
                    />
                  )}

                  {col.accentValue > 0 && (
                    <rect
                      x={x}
                      y={accentY}
                      width={barW}
                      height={Math.max(accentH, 8)}
                      rx="8"
                      fill={col.isCompleted ? 'url(#emerald-hatch)' : 'url(#q3-hatch)'}
                      opacity={hoveredId && hoveredId !== col.id ? 0.65 : 1}
                    />
                  )}

                  <text
                    x={x + barW / 2}
                    y={Math.max(topY - 7, 14)}
                    textAnchor="middle"
                    className={`font-display text-[11px] font-bold tabular-nums ${
                      col.id === 'quiz_incomplete'
                        ? 'fill-[#DC2626] dark:fill-red-400'
                        : col.isCompleted
                        ? 'fill-[#009A44] dark:fill-[#00D460]'
                        : 'fill-[#062B1A] dark:fill-white'
                    }`}
                  >
                    {col.total}
                  </text>

                  <text
                    x={x + barW / 2}
                    y={169}
                    textAnchor="middle"
                    className={`text-[11px] font-medium ${
                      isSelected
                        ? 'fill-[#062B1A] font-semibold dark:fill-white'
                        : 'fill-[#5C7065] dark:fill-emerald-100/65'
                    }`}
                  >
                    {col.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Highlight note for Question 3 */}
        <button
          type="button"
          onClick={() => onFilterByStage('stopped_q3')}
          className="mt-2 flex items-center justify-between gap-2 rounded-full bg-white px-3.5 py-2 text-left text-[11.5px] transition-colors hover:bg-[#FEF2F2] dark:bg-[#131E18] dark:hover:bg-[#1C2A22]"
        >
          <span className="truncate font-medium text-[#062B1A] dark:text-emerald-50">
            <strong className="text-[#DC2626] dark:text-red-400">330 stopped at Q3</strong>
            <span className="mx-1.5 text-[#CBD6CE] dark:text-white/20">·</span>
            <span>78.6% of quiz drop-offs</span>
          </span>
          <span className="shrink-0 font-semibold text-[#009A44] dark:text-[#00D460]">Filter</span>
        </button>
      </div>
    </section>
  );
}
