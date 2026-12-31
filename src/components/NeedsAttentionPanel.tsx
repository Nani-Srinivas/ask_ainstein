import { AlertTriangle, ArrowUpRight, BookOpen, HelpCircle, MessageSquare } from 'lucide-react';
import { CHAIN_SUMMARY, type ProgressStage } from '../data/trainingData';

interface NeedsAttentionPanelProps {
  onFilterByStage: (stage: ProgressStage) => void;
  onPlanCohortFollowUp: (stage: ProgressStage) => void;
}

export function NeedsAttentionPanel({
  onFilterByStage,
  onPlanCohortFollowUp,
}: NeedsAttentionPanelProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
      {/* Left: Overall Completion Striped Track Card */}
      <section
        aria-label="Overall completion rate"
        className="flex flex-col justify-between rounded-[24px] border border-[#DDE5DF] bg-white p-5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] lg:col-span-4 dark:border-white/10 dark:bg-[#131E18]"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[16px] font-semibold text-[#062B1A] dark:text-white">
              Overall Completion
            </h2>
            <span className="font-mono text-[13px] font-semibold tabular-nums text-[#009A44] dark:text-[#00D460]">
              40.0%
            </span>
          </div>
          <p className="mt-1 text-[12px] text-[#5C7065] dark:text-emerald-100/65">
            Annual food safety course · 40 restaurants
          </p>

          <div className="hatch-light mt-5 h-4 w-full overflow-hidden rounded-full bg-[#E6ECE8] dark:bg-[#1B2A22]">
            <div
              className="card-emerald-gradient h-full rounded-full"
              style={{ width: `${CHAIN_SUMMARY.completionRate}%` }}
              role="progressbar"
              aria-valuenow={CHAIN_SUMMARY.completed}
              aria-valuemin={0}
              aria-valuemax={CHAIN_SUMMARY.totalEmployees}
              aria-label="480 of 1,200 employees completed food safety training"
            />
          </div>

          <div className="mt-3 flex items-baseline justify-between gap-2 text-[12.5px] tabular-nums">
            <p className="text-[#3D5247] dark:text-emerald-100/80">
              <strong className="font-semibold text-[#062B1A] dark:text-white">480</strong>{' '}
              completed of 1,200
            </p>
            <p className="text-[#5C7065] dark:text-emerald-100/60">720 remaining</p>
          </div>
        </div>

        <p className="mt-4 border-t border-[#EDF2EE] pt-3 text-[11.5px] leading-relaxed text-[#5C7065] dark:border-white/10 dark:text-emerald-100/60">
          Automated reminders are not yet built — follow-ups draft a manual message as a{' '}
          <span className="font-medium text-[#062B1A] dark:text-emerald-100">
            proposed future feature
          </span>
          .
        </p>
      </section>

      {/* Right: Needs Attention Horizontal 3-Cohort Grid (zero dead vertical whitespace) */}
      <section
        id="needs-attention"
        aria-labelledby="attention-heading"
        className="flex flex-col justify-between rounded-[24px] border border-[#DDE5DF] bg-white p-5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] lg:col-span-8 dark:border-white/10 dark:bg-[#131E18]"
      >
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="attention-heading"
              className="font-display text-[16px] font-semibold text-[#062B1A] dark:text-white"
            >
              Needs Attention
            </h2>
            <p className="text-[12px] text-[#5C7065] dark:text-emerald-100/65">
              630 of the 720 incomplete employees sit in these three priority groups
            </p>
          </div>
          <span className="font-mono text-[12px] font-medium tabular-nums text-[#DC2626] dark:text-red-400">
            720 total incomplete
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Card 1: Question 3 (Deep Forest Green hero card) */}
          <div className="card-forest-gradient flex flex-col justify-between rounded-[20px] p-4 text-white">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FCA5A5]">
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Priority #1 · Drop-off</span>
                </span>
                <button
                  type="button"
                  onClick={() => onFilterByStage('stopped_q3')}
                  aria-label="Filter roster to Question 3 drop-offs"
                  className="text-emerald-100/75 transition-colors hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-[12.5px] font-medium text-emerald-50/90">
                Stopped at Question 3
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-[28px] font-bold leading-none tabular-nums">
                  {CHAIN_SUMMARY.stoppedAtQ3}
                </span>
                <span className="text-[11px] text-emerald-100/70">45.8% of incomplete</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPlanCohortFollowUp('stopped_q3')}
                className="inline-flex items-center gap-1 rounded-full bg-[#00B651] px-3 py-1.5 text-[11.5px] font-semibold text-[#041D11] transition-colors hover:bg-[#00C95A] whitespace-nowrap"
              >
                <MessageSquare className="h-3 w-3" aria-hidden="true" />
                <span>Follow Up</span>
              </button>
              <button
                type="button"
                onClick={() => onFilterByStage('stopped_q3')}
                className="text-[11.5px] font-medium text-emerald-50/85 hover:text-white hover:underline whitespace-nowrap"
              >
                View list
              </button>
            </div>
          </div>

          {/* Card 2: Never Opened */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#E6ECE8] bg-[#F4F7F5] p-4 dark:border-white/10 dark:bg-[#1A2820]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#DC2626] dark:text-red-400">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Not Started</span>
                </span>
                <button
                  type="button"
                  onClick={() => onFilterByStage('never_opened')}
                  aria-label="Filter roster to employees who never opened the course"
                  className="text-[#5C7065] transition-colors hover:text-[#062B1A] dark:text-emerald-100/60 dark:hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-[12.5px] font-medium text-[#062B1A] dark:text-emerald-50">
                Never opened course
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-[28px] font-bold leading-none tabular-nums text-[#062B1A] dark:text-white">
                  {CHAIN_SUMMARY.neverOpened}
                </span>
                <span className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">
                  20.0% of chain
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPlanCohortFollowUp('never_opened')}
                className="inline-flex items-center gap-1 rounded-full bg-[#062B1A] px-3 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#0D422A] whitespace-nowrap dark:bg-[#00B651] dark:text-[#041D11]"
              >
                <MessageSquare className="h-3 w-3" aria-hidden="true" />
                <span>Follow Up</span>
              </button>
              <button
                type="button"
                onClick={() => onFilterByStage('never_opened')}
                className="text-[11.5px] font-medium text-[#3D5247] hover:text-[#062B1A] hover:underline whitespace-nowrap dark:text-emerald-100/80 dark:hover:text-white"
              >
                View list
              </button>
            </div>
          </div>

          {/* Card 3: Opened, No Quiz */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#E6ECE8] bg-[#F4F7F5] p-4 dark:border-white/10 dark:bg-[#1A2820]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D97706]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>In Progress</span>
                </span>
                <button
                  type="button"
                  onClick={() => onFilterByStage('opened_no_quiz')}
                  aria-label="Filter roster to employees who opened without starting quiz"
                  className="text-[#5C7065] transition-colors hover:text-[#062B1A] dark:text-emerald-100/60 dark:hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-[12.5px] font-medium text-[#062B1A] dark:text-emerald-50">
                Opened, quiz not started
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-[28px] font-bold leading-none tabular-nums text-[#062B1A] dark:text-white">
                  {CHAIN_SUMMARY.openedNoQuiz}
                </span>
                <span className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">
                  5.0% of chain
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPlanCohortFollowUp('opened_no_quiz')}
                className="inline-flex items-center gap-1 rounded-full bg-[#062B1A] px-3 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#0D422A] whitespace-nowrap dark:bg-[#00B651] dark:text-[#041D11]"
              >
                <MessageSquare className="h-3 w-3" aria-hidden="true" />
                <span>Follow Up</span>
              </button>
              <button
                type="button"
                onClick={() => onFilterByStage('opened_no_quiz')}
                className="text-[11.5px] font-medium text-[#3D5247] hover:text-[#062B1A] hover:underline whitespace-nowrap dark:text-emerald-100/80 dark:hover:text-white"
              >
                View list
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
