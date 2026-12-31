import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { CHAIN_SUMMARY, type EmployeeRecord, type ProgressStage } from '../data/trainingData';

export interface FollowUpTarget {
  type: 'employee' | 'cohort';
  employee?: EmployeeRecord;
  cohortStage?: ProgressStage;
}

interface FollowUpModalProps {
  target: FollowUpTarget | null;
  onClose: () => void;
  onConfirm: (target: FollowUpTarget, method: string, message: string) => void;
}

function getDefaultMessage(target: FollowUpTarget): string {
  if (target.type === 'employee' && target.employee) {
    const first = target.employee.name.split(' ')[0];
    if (target.employee.stage === 'stopped_q3') {
      return `Hi ${first}, thanks for starting the annual food safety course. I noticed you paused at Question 3—let me know if anything was unclear on your phone and we can take 5 minutes on your next ${target.employee.shift.toLowerCase()} shift to finish it together.`;
    }
    if (target.employee.stage === 'never_opened') {
      return `Hi ${first}, a quick reminder that our annual food safety training is due soon. Please check that you can open the course on your phone before your next ${target.employee.shift.toLowerCase()} shift, and let me know if you need the login link resent.`;
    }
    if (target.employee.stage === 'opened_no_quiz') {
      return `Hi ${first}, I saw you opened the food safety course recently. Whenever you have 10 minutes on your next ${target.employee.shift.toLowerCase()} shift, please go ahead and complete the short quiz.`;
    }
    return `Hi ${first}, you're almost done with the annual food safety quiz! Please let me know when you have a few minutes on your next shift to finish.`;
  }

  if (target.cohortStage === 'stopped_q3') {
    return 'Hi team, many staff paused at Question 3 in the annual food safety quiz. If any wording or mobile screen step is unclear, please flag it during shift huddle—we will set aside 10 minutes on shift to help.';
  }
  if (target.cohortStage === 'never_opened') {
    return 'Hi team, quick reminder to open the annual food safety course on your phone before the deadline. Tell your shift manager if you need help signing in.';
  }
  return 'Hi team, thanks for opening the food safety course! Please complete the short quiz section this week so your record is ready for inspections.';
}

function getCohortTitle(stage?: ProgressStage): { label: string; count: number } {
  if (stage === 'stopped_q3') {
    return { label: 'Stopped at Question 3', count: CHAIN_SUMMARY.stoppedAtQ3 };
  }
  if (stage === 'never_opened') {
    return { label: 'Never opened the course', count: CHAIN_SUMMARY.neverOpened };
  }
  return { label: "Opened, didn't start quiz", count: CHAIN_SUMMARY.openedNoQuiz };
}

export function FollowUpModal({ target, onClose, onConfirm }: FollowUpModalProps) {
  const [method, setMethod] = useState<'in_person' | 'manual_sms' | 'proposed_auto'>('in_person');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!target) return;
    setMessage(getDefaultMessage(target));
    setMethod('in_person');
    setCopied(false);
  }, [target]);

  useEffect(() => {
    if (!target) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [target, onClose]);

  if (!target) return null;

  const cohortInfo = target.type === 'cohort' ? getCohortTitle(target.cohortStage) : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="followup-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[520px] overflow-hidden rounded-[24px] border border-[#DDE5DF] bg-white shadow-2xl dark:border-white/10 dark:bg-[#131E18]">
        <div className="flex items-start justify-between gap-4 border-b border-[#EDF2EE] px-6 py-4 dark:border-white/10">
          <div>
            <h2
              id="followup-modal-title"
              className="font-display text-[17px] font-bold text-[#062B1A] dark:text-white"
            >
              {target.type === 'employee'
                ? `Follow Up · ${target.employee?.name}`
                : `Plan Follow-Up · ${cohortInfo?.label}`}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#5C7065] dark:text-emerald-100/65">
              {target.type === 'employee'
                ? `${target.employee?.role} · ${target.employee?.id} · ${target.employee?.progressLabel}`
                : `${cohortInfo?.count} employees chain-wide (manual workflow preview)`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close follow-up dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDF3EF] text-[#3D5247] hover:bg-[#DFEAE2] dark:bg-[#1D2D24] dark:text-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <fieldset>
            <legend className="text-[12.5px] font-semibold text-[#062B1A] dark:text-white">
              Outreach approach
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'in_person' as const, label: 'Shift huddle', note: 'Available today' },
                { id: 'manual_sms' as const, label: 'Copy message', note: 'Manual send' },
                { id: 'proposed_auto' as const, label: 'Auto reminder', note: 'Proposed feature' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMethod(opt.id)}
                  className={`rounded-[16px] border px-3 py-2.5 text-left transition-colors ${
                    method === opt.id
                      ? 'border-[#062B1A] bg-[#062B1A] text-white dark:border-[#00B651] dark:bg-[#00B651] dark:text-[#041D11]'
                      : 'border-[#DDE5DF] bg-[#F4F7F5] text-[#062B1A] hover:bg-[#E6EFE9] dark:border-white/10 dark:bg-[#0D1611] dark:text-emerald-50'
                  }`}
                >
                  <p className="text-[12.5px] font-semibold">{opt.label}</p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      method === opt.id
                        ? 'text-white/80 dark:text-[#041D11]/75'
                        : 'text-[#5C7065] dark:text-emerald-100/60'
                    }`}
                  >
                    {opt.note}
                  </p>
                </button>
              ))}
            </div>
          </fieldset>

          {method === 'proposed_auto' && (
            <div className="rounded-[14px] bg-[#EAF7EF] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#062B1A] dark:bg-[#00B651]/15 dark:text-emerald-100">
              <strong className="font-semibold">Proposed future feature:</strong> Automated SMS or
              push reminders are not currently integrated. Logging saves this draft locally.
            </div>
          )}

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="followup-message"
                className="text-[12.5px] font-semibold text-[#062B1A] dark:text-white"
              >
                Talking points / message
              </label>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-full bg-[#EDF3EF] px-2.5 py-1 text-[11.5px] font-medium text-[#062B1A] hover:bg-[#DFEAE2] dark:bg-[#1D2D24] dark:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#00B651]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="followup-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full rounded-[16px] border border-[#DDE5DF] bg-[#F4F7F5] p-3 text-[13px] leading-relaxed text-[#062B1A] focus:border-[#00B651] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#0D1611] dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#EDF2EE] bg-[#F7FAF8] px-6 py-3.5 dark:border-white/10 dark:bg-[#0D1611]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#DDE5DF] bg-white px-4 py-2 text-[12.5px] font-medium text-[#062B1A] hover:bg-[#EDF3EF] dark:border-white/10 dark:bg-[#1B2A22] dark:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              const label =
                method === 'in_person'
                  ? 'Shift huddle check-in'
                  : method === 'manual_sms'
                  ? 'Manual message drafted'
                  : 'Proposed reminder drafted';
              onConfirm(target, label, message);
            }}
            className="rounded-full bg-[#062B1A] px-5 py-2 text-[12.5px] font-medium text-white hover:bg-[#0D422A] dark:bg-[#00B651] dark:text-[#041D11] dark:hover:bg-[#00C95A]"
          >
            {target.type === 'employee' ? 'Log Follow-Up' : 'Save Cohort Draft'}
          </button>
        </div>
      </div>
    </div>
  );
}
