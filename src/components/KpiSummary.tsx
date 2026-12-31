import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import {
  CHAIN_SUMMARY,
  ILLUSTRATIVE_LOCATIONS,
  type ProgressStage,
} from '../data/trainingData';

export type QuickFilterTarget = 'all' | 'completed' | 'never_opened' | 'incomplete';

interface KpiSummaryProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  onSelectFilter: (target: QuickFilterTarget) => void;
  onFilterByStage: (stage: ProgressStage) => void;
  onPlanQ3FollowUp: () => void;
}

export function KpiSummary({
  selectedLocation,
  onLocationChange,
  onSelectFilter,
  onFilterByStage,
  onPlanQ3FollowUp,
}: KpiSummaryProps) {
  const isFilteredLocation = selectedLocation !== ILLUSTRATIVE_LOCATIONS[0];

  const miniCohorts = [
    {
      stage: 'completed' as ProgressStage,
      label: 'Completed',
      count: CHAIN_SUMMARY.completed,
      note: '40% on time',
      status: 'Ready',
      statusColor: 'text-[#009A44] dark:text-[#00D460]',
    },
    {
      stage: 'opened_no_quiz' as ProgressStage,
      label: 'No Quiz',
      count: CHAIN_SUMMARY.openedNoQuiz,
      note: '5% opened',
      status: 'In Progress',
      statusColor: 'text-[#D97706]',
    },
    {
      stage: 'never_opened' as ProgressStage,
      label: 'Unstarted',
      count: CHAIN_SUMMARY.neverOpened,
      note: '20% total',
      status: 'Not Opened',
      statusColor: 'text-[#DC2626] dark:text-red-400',
    },
  ];

  return (
    <>
      {/* Column 1: Total Employees Hero Card */}
      <div className="flex flex-col justify-between rounded-[24px] border border-[#DDE5DF] bg-white p-5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[13px] font-medium text-[#5C7065] dark:text-emerald-100/65">
                Total Employees
              </p>
              <p className="mt-1 font-display text-[36px] font-bold leading-none tracking-tight tabular-nums text-[#062B1A] dark:text-white">
                {CHAIN_SUMMARY.totalEmployees.toLocaleString()}
              </p>
            </div>

            {/* Compact location selector pill */}
            <div className="relative flex items-center shrink-0">
              <MapPin
                className="pointer-events-none absolute left-2.5 h-3 w-3 text-[#5C7065]"
                aria-hidden="true"
              />
              <select
                aria-label="Select restaurant location"
                value={selectedLocation}
                onChange={(e) => onLocationChange(e.target.value)}
                className="h-8 max-w-[148px] appearance-none truncate rounded-full border border-[#DDE5DF] bg-[#F2F6F3] pl-7 pr-6 text-[11.5px] font-medium text-[#062B1A] hover:border-[#B6C8BC] focus:border-[#00B651] focus:outline-none dark:border-white/10 dark:bg-[#1B2A22] dark:text-emerald-50"
              >
                {ILLUSTRATIVE_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === ILLUSTRATIVE_LOCATIONS[0] ? 'All 40 Stores' : loc.replace(' (Sample)', '')}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2 h-3 w-3 text-[#5C7065]"
                aria-hidden="true"
              />
            </div>
          </div>

          <p className="mt-2 text-[12px] text-[#5C7065] dark:text-emerald-100/65">
            <span className="font-semibold text-[#009A44] tabular-nums dark:text-[#00D460]">
              40% completed
            </span>
            <span className="mx-1.5 text-[#CBD6CE] dark:text-white/20">·</span>
            <span>40 restaurants (chain-wide)</span>
          </p>
          {isFilteredLocation && (
            <p className="mt-1 text-[11px] font-medium text-[#009A44] dark:text-[#00D460]">
              KPI totals remain chain-wide; filter updates sample roster.
            </p>
          )}

          {/* Dual rounded pill CTAs */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onPlanQ3FollowUp}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#062B1A] px-4 text-[12.5px] font-medium text-white transition-colors hover:bg-[#0D422A] whitespace-nowrap dark:bg-[#00B651] dark:text-[#041D11] dark:hover:bg-[#00C95A]"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Follow Up</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectFilter('incomplete')}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#EDF3EF] px-4 text-[12.5px] font-medium text-[#062B1A] transition-colors hover:bg-[#DFEAE2] whitespace-nowrap dark:bg-[#1D2D24] dark:text-emerald-50 dark:hover:bg-[#263B2F]"
            >
              <span>View Roster</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mini Cohort Strip */}
        <div className="mt-5 rounded-[18px] bg-[#F4F7F5] p-3 dark:bg-[#0D1611]">
          <div className="mb-2 flex items-center justify-between text-[11.5px]">
            <span className="font-semibold text-[#062B1A] dark:text-emerald-50">
              Status Split
            </span>
            <span className="text-[#5C7065] dark:text-emerald-100/60">Exact chain totals</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {miniCohorts.map((tile) => (
              <button
                key={tile.stage}
                type="button"
                onClick={() => onFilterByStage(tile.stage)}
                className="rounded-[12px] border border-[#E2EAE4] bg-white p-2.5 text-left transition-colors hover:border-[#B6C8BC] dark:border-white/10 dark:bg-[#16231C] dark:hover:border-white/25"
              >
                <p className="truncate text-[11px] font-medium text-[#5C7065] dark:text-emerald-100/65">
                  {tile.label}
                </p>
                <p className="mt-1 font-display text-[16px] font-bold tabular-nums text-[#062B1A] dark:text-white">
                  {tile.count}
                </p>
                <p className="text-[10.5px] text-[#5C7065] tabular-nums dark:text-emerald-100/55">
                  {tile.note}
                </p>
                <p className={`mt-1 text-[10.5px] font-semibold ${tile.statusColor}`}>
                  {tile.status}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Column 2: 2×2 KPI Bento Quad (Hero Emerald Card for Completed + Semantic Cards) */}
      <div className="grid grid-cols-2 gap-3.5 rounded-[24px] border border-[#DDE5DF] bg-white p-4 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]">
        {/* Hero Brand Emerald Card: Completed (480 / 40%) */}
        <button
          type="button"
          onClick={() => onSelectFilter('completed')}
          className="card-emerald-gradient flex flex-col justify-between rounded-[20px] p-4 text-left text-white transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[12.5px] font-medium text-white/95">Completed</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/22">
              <CheckCircle2 className="h-4 w-4 text-white" strokeWidth={2.1} />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-[32px] font-bold leading-none tracking-tight tabular-nums">
              {CHAIN_SUMMARY.completed}
            </p>
            <p className="mt-2 text-[11.5px] font-medium text-white/95">
              40% completion rate
            </p>
          </div>
        </button>

        {/* Stopped at Q3 — High-contrast Deep Forest card with clear alert subtext */}
        <button
          type="button"
          onClick={() => onFilterByStage('stopped_q3')}
          className="card-forest-gradient flex flex-col justify-between rounded-[20px] p-4 text-left text-white transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[12.5px] font-medium text-emerald-50/90">Stopped at Q3</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
              <HelpCircle className="h-4 w-4 text-[#FCA5A5]" strokeWidth={2} />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-[32px] font-bold leading-none tracking-tight tabular-nums">
              {CHAIN_SUMMARY.stoppedAtQ3}
            </p>
            <p className="mt-2 text-[11.5px] font-medium text-[#FCA5A5]">
              Largest drop-off · 27.5%
            </p>
          </div>
        </button>

        {/* Not Opened */}
        <button
          type="button"
          onClick={() => onSelectFilter('never_opened')}
          className="flex flex-col justify-between rounded-[20px] bg-[#F4F7F5] p-4 text-left transition-colors hover:bg-[#E8EFEA] dark:bg-[#1A2820] dark:hover:bg-[#22342A]"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[12.5px] font-medium text-[#3D5247] dark:text-emerald-100/80">
              Not Opened
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#DC2626] shadow-xs dark:bg-[#111B15] dark:text-red-400">
              <AlertCircle className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-[32px] font-bold leading-none tracking-tight tabular-nums text-[#062B1A] dark:text-white">
              {CHAIN_SUMMARY.neverOpened}
            </p>
            <p className="mt-2 text-[11.5px] font-medium text-[#DC2626] tabular-nums dark:text-red-400">
              20% never opened
            </p>
          </div>
        </button>

        {/* Incomplete Training */}
        <button
          type="button"
          onClick={() => onSelectFilter('incomplete')}
          className="flex flex-col justify-between rounded-[20px] bg-[#F4F7F5] p-4 text-left transition-colors hover:bg-[#E8EFEA] dark:bg-[#1A2820] dark:hover:bg-[#22342A]"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[12.5px] font-medium text-[#3D5247] dark:text-emerald-100/80">
              Incomplete
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#D97706] shadow-xs dark:bg-[#111B15]">
              <Clock className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>
          <div className="mt-6">
            <p className="font-display text-[32px] font-bold leading-none tracking-tight tabular-nums text-[#062B1A] dark:text-white">
              {CHAIN_SUMMARY.incompleteTotal}
            </p>
            <p className="mt-2 text-[11.5px] font-medium text-[#D97706] tabular-nums">
              60% need attention
            </p>
          </div>
        </button>
      </div>
    </>
  );
}
