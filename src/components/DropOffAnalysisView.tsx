import { ArrowLeft } from 'lucide-react';
import { CHAIN_COHORT_BREAKDOWN, CHAIN_SUMMARY, type ProgressStage } from '../data/trainingData';

interface DropOffAnalysisViewProps {
  onBackToDashboard: () => void;
  onFilterByStage: (stage: ProgressStage) => void;
}

export function DropOffAnalysisView({
  onBackToDashboard,
  onFilterByStage,
}: DropOffAnalysisViewProps) {
  const maxCount = Math.max(...CHAIN_COHORT_BREAKDOWN.map((c) => c.count));

  return (
    <div className="space-y-5">
      <div>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#062B1A] shadow-xs hover:bg-[#EDF3EF] dark:bg-[#131E18] dark:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to overview</span>
        </button>
        <h1 className="font-display text-[28px] font-bold tracking-tight text-[#062B1A] dark:text-white">
          Drop-off Analysis &amp; Priority Brief
        </h1>
        <p className="mt-1 max-w-2xl text-[13.5px] text-[#5C7065] dark:text-emerald-100/65">
          Chain-wide assignment data (40 restaurants, 1,200 employees) explaining why improving
          Question 3 remains Priority #1 before broader automation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-forest-gradient rounded-[24px] p-6 text-white">
          <p className="text-[12.5px] font-medium text-[#FCA5A5]">Stopped at Question 3</p>
          <p className="mt-2 font-display text-[38px] font-bold leading-none tabular-nums">330</p>
          <p className="mt-2 text-[12.5px] text-emerald-50/85">
            27.5% of all 1,200 employees exited on one quiz item
          </p>
        </div>
        <div className="rounded-[24px] border border-[#DDE5DF] bg-white p-6 dark:border-white/10 dark:bg-[#131E18]">
          <p className="text-[12.5px] font-medium text-[#5C7065] dark:text-emerald-100/65">
            Share of Incomplete Staff
          </p>
          <p className="mt-2 font-display text-[38px] font-bold leading-none tabular-nums text-[#062B1A] dark:text-white">
            45.8%
          </p>
          <p className="mt-2 text-[12.5px] text-[#5C7065] dark:text-emerald-100/65">
            330 of 720 incomplete employees stopped at Q3
          </p>
        </div>
        <div className="card-emerald-gradient rounded-[24px] p-6 text-white">
          <p className="text-[12.5px] font-medium text-white/95">Share of Quiz Drop-offs</p>
          <p className="mt-2 font-display text-[38px] font-bold leading-none tabular-nums">
            78.6%
          </p>
          <p className="mt-2 text-[12.5px] text-white/90">
            330 of 420 employees who started the quiz
          </p>
        </div>
      </div>

      <section className="rounded-[24px] border border-[#DDE5DF] bg-white p-6 dark:border-white/10 dark:bg-[#131E18]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-[17px] font-semibold text-[#062B1A] dark:text-white">
            Exact Cohort Comparison
          </h2>
          <span className="text-[12px] text-[#5C7065] dark:text-emerald-100/65">
            Mutually exclusive totals summing to 1,200
          </span>
        </div>

        <div className="mt-5 space-y-3.5">
          {CHAIN_COHORT_BREAKDOWN.map((cohort) => {
            const barWidth = (cohort.count / maxCount) * 100;
            const barFill =
              cohort.id === 'stopped_q3'
                ? '#DC2626'
                : cohort.id === 'completed'
                ? '#00B651'
                : cohort.id === 'never_opened'
                ? '#062B1A'
                : cohort.id === 'opened_no_quiz'
                ? '#D97706'
                : '#5C7065';

            return (
              <div
                key={cohort.id}
                className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[230px_1fr_160px]"
              >
                <p
                  className={`text-[13px] ${
                    cohort.id === 'stopped_q3'
                      ? 'font-semibold text-[#DC2626] dark:text-red-400'
                      : 'font-medium text-[#062B1A] dark:text-emerald-50'
                  }`}
                >
                  {cohort.label}
                </p>

                <div className="hatch-light h-5 w-full overflow-hidden rounded-full bg-[#E6ECE8] dark:bg-[#1B2A22]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${barWidth}%`, backgroundColor: barFill }}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="font-mono text-[12.5px] font-medium tabular-nums text-[#062B1A] dark:text-white">
                    {cohort.count} ({cohort.percent.toFixed(1)}%)
                  </span>
                  <button
                    type="button"
                    onClick={() => onFilterByStage(cohort.id)}
                    className="rounded-full bg-[#EDF3EF] px-2.5 py-1 text-[11px] font-medium text-[#062B1A] hover:bg-[#DFEAE2] dark:bg-[#1D2D24] dark:text-white"
                  >
                    Filter
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 border-t border-[#EDF2EE] pt-3 text-[12px] text-[#5C7065] dark:border-white/10 dark:text-emerald-100/65">
          Reconciliation: {CHAIN_SUMMARY.completed} + {CHAIN_SUMMARY.neverOpened} +{' '}
          {CHAIN_SUMMARY.openedNoQuiz} + {CHAIN_SUMMARY.stoppedAtQ3} +{' '}
          {CHAIN_SUMMARY.stoppedOtherQuestions} = {CHAIN_SUMMARY.totalEmployees.toLocaleString()}{' '}
          employees.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            tag: 'Priority 1',
            title: 'Fix Question 3 first',
            body: 'Audit wording, answer options, and mobile rendering before nudging staff back into the same blocker. Addresses 330 employees at the root.',
            accent: 'text-[#DC2626] dark:text-red-400',
          },
          {
            tag: 'Priority 2',
            title: 'Manager visibility',
            body: 'Give restaurant managers instant completion status and a clear action queue to support food safety inspection readiness.',
            accent: 'text-[#009A44] dark:text-[#00D460]',
          },
          {
            tag: 'Priority 3 · Proposed',
            title: 'Automated reminders',
            body: 'Introduce scheduled alerts and opt-in SMS/push reminders ahead of annual deadlines once the Question 3 drop-off is resolved.',
            accent: 'text-[#5C7065] dark:text-emerald-100/60',
          },
        ].map((step) => (
          <div
            key={step.tag}
            className="rounded-[24px] border border-[#DDE5DF] bg-white p-5 dark:border-white/10 dark:bg-[#131E18]"
          >
            <p className={`text-[11.5px] font-semibold ${step.accent}`}>{step.tag}</p>
            <h3 className="mt-1.5 font-display text-[15.5px] font-bold text-[#062B1A] dark:text-white">
              {step.title}
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5C7065] dark:text-emerald-100/65">
              {step.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
