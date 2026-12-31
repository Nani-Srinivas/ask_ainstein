import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  MessageSquare,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { EmployeeRecord } from '../data/trainingData';

interface EmployeeDetailDrawerProps {
  employee: EmployeeRecord | null;
  note: string;
  onSaveNote: (employeeId: string, note: string) => void;
  onClose: () => void;
  onFollowUp: (employee: EmployeeRecord) => void;
  followedUpAt?: string;
}

export function EmployeeDetailDrawer({
  employee,
  note,
  onSaveNote,
  onClose,
  onFollowUp,
  followedUpAt,
}: EmployeeDetailDrawerProps) {
  const [draftNote, setDraftNote] = useState(note);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setDraftNote(note);
    setSavedFeedback(false);
  }, [employee, note]);

  useEffect(() => {
    if (!employee) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [employee, onClose]);

  if (!employee) return null;

  const handleSave = () => {
    onSaveNote(employee.id, draftNote);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-employee-name"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full w-full max-w-[448px] flex-col overflow-hidden rounded-[24px] border border-[#DDE5DF] bg-white shadow-2xl dark:border-white/10 dark:bg-[#131E18]">
        <div className="flex items-start justify-between gap-4 border-b border-[#EDF2EE] px-6 py-5 dark:border-white/10">
          <div>
            <p className="text-[11.5px] font-medium text-[#5C7065] dark:text-emerald-100/60">
              Illustrative sample record · <span className="font-mono">{employee.id}</span>
            </p>
            <h2
              id="drawer-employee-name"
              className="mt-1 font-display text-[21px] font-bold tracking-tight text-[#062B1A] dark:text-white"
            >
              {employee.name}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#3D5247] dark:text-emerald-100/75">
              {employee.role} · {employee.location.replace(' (Sample)', '')} · {employee.shift}{' '}
              shift
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close employee details"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDF3EF] text-[#3D5247] hover:bg-[#DFEAE2] dark:bg-[#1D2D24] dark:text-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* Status summary */}
          <div className="flex items-center justify-between rounded-[18px] bg-[#F4F7F5] p-4 dark:bg-[#0D1611]">
            <div>
              <p className="text-[11.5px] text-[#5C7065] dark:text-emerald-100/60">
                Training status
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                {employee.status === 'Completed' && (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#009A44] dark:text-[#00D460]" />
                    <span className="text-[14px] font-semibold text-[#009A44] dark:text-[#00D460]">
                      Completed
                    </span>
                  </>
                )}
                {employee.status === 'In Progress' && (
                  <>
                    <Clock className="h-4 w-4 text-[#D97706]" />
                    <span className="text-[14px] font-semibold text-[#D97706]">In Progress</span>
                  </>
                )}
                {employee.status === 'Not Started' && (
                  <>
                    <AlertCircle className="h-4 w-4 text-[#DC2626] dark:text-red-400" />
                    <span className="text-[14px] font-semibold text-[#DC2626] dark:text-red-400">
                      Not Started
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-[11.5px] text-[#5C7065] dark:text-emerald-100/60">Progress</p>
              <p className="mt-0.5 font-display text-[24px] font-bold leading-none tabular-nums text-[#062B1A] dark:text-white">
                {employee.progressPercent}%
              </p>
            </div>
          </div>

          {/* Metadata */}
          <dl className="mt-4 grid grid-cols-2 gap-3.5 text-[12.5px]">
            <div className="rounded-[14px] border border-[#E2EAE4] p-3 dark:border-white/10">
              <dt className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">Last activity</dt>
              <dd className="mt-0.5 font-medium text-[#062B1A] tabular-nums dark:text-white">
                {employee.lastActivity.split(' · ')[0]}
              </dd>
            </div>
            <div className="rounded-[14px] border border-[#E2EAE4] p-3 dark:border-white/10">
              <dt className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">Device access</dt>
              <dd className="mt-0.5 font-medium text-[#062B1A] dark:text-white">
                {employee.device}
              </dd>
            </div>
            <div className="rounded-[14px] border border-[#E2EAE4] p-3 dark:border-white/10">
              <dt className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">Quiz attempts</dt>
              <dd className="mt-0.5 font-medium text-[#062B1A] tabular-nums dark:text-white">
                {employee.attempts}
              </dd>
            </div>
            <div className="rounded-[14px] border border-[#E2EAE4] p-3 dark:border-white/10">
              <dt className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">
                Inspection record
              </dt>
              <dd className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#062B1A] dark:text-white">
                <ShieldCheck
                  className={`h-3.5 w-3.5 ${
                    employee.inspectionReady ? 'text-[#00B651]' : 'text-[#8A9D92]'
                  }`}
                />
                <span>{employee.inspectionReady ? 'Ready' : 'Incomplete'}</span>
              </dd>
            </div>
          </dl>

          {employee.stage === 'stopped_q3' && (
            <div className="card-forest-gradient mt-4 rounded-[18px] p-4 text-[12.5px] leading-relaxed text-white">
              <p className="font-semibold text-[#FCA5A5]">
                Stopped at Question 3 · Chain drop-off point
              </p>
              <p className="mt-1 text-emerald-50/90">
                330 of 1,200 employees stopped here. When checking in, ask whether wording or mobile
                layout caused hesitation.
              </p>
            </div>
          )}

          {/* Milestones */}
          <div className="mt-5">
            <h3 className="font-display text-[13.5px] font-semibold text-[#062B1A] dark:text-white">
              Course Milestones
            </h3>
            <ol className="mt-3 space-y-3">
              {employee.steps.map((step, idx) => (
                <li key={`${step.label}-${idx}`} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0">
                    {step.state === 'done' && (
                      <CheckCircle2 className="h-4 w-4 text-[#009A44] dark:text-[#00D460]" />
                    )}
                    {step.state === 'stopped' && (
                      <AlertCircle className="h-4 w-4 text-[#DC2626] dark:text-red-400" />
                    )}
                    {step.state === 'pending' && (
                      <Circle className="h-4 w-4 text-[#C2D0C7] dark:text-white/20" />
                    )}
                  </span>
                  <div>
                    <p
                      className={`text-[13px] font-medium ${
                        step.state === 'stopped'
                          ? 'text-[#DC2626] dark:text-red-400'
                          : step.state === 'done'
                          ? 'text-[#062B1A] dark:text-white'
                          : 'text-[#8A9D92] dark:text-emerald-100/40'
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-[11.5px] text-[#5C7065] dark:text-emerald-100/60">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Notes */}
          <div className="mt-6 border-t border-[#EDF2EE] pt-4 dark:border-white/10">
            <div className="flex items-center justify-between">
              <label
                htmlFor="manager-note-input"
                className="font-display text-[13px] font-semibold text-[#062B1A] dark:text-white"
              >
                Manager Note
              </label>
              <span className="text-[11px] text-[#5C7065] dark:text-emerald-100/55">
                Session only
              </span>
            </div>
            <textarea
              id="manager-note-input"
              rows={3}
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              className="mt-2 w-full rounded-[14px] border border-[#DDE5DF] bg-[#F4F7F5] p-3 text-[12.5px] text-[#062B1A] focus:border-[#00B651] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#0D1611] dark:text-white"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[11.5px] font-medium text-[#009A44] dark:text-[#00D460]">
                {savedFeedback ? 'Saved for this session.' : ''}
              </span>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-full bg-[#EDF3EF] px-3.5 py-1.5 text-[12px] font-medium text-[#062B1A] hover:bg-[#DFEAE2] dark:bg-[#1D2D24] dark:text-white"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#EDF2EE] bg-[#F7FAF8] px-6 py-4 dark:border-white/10 dark:bg-[#0D1611]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#DDE5DF] bg-white px-4 py-2 text-[12.5px] font-medium text-[#062B1A] hover:bg-[#EDF3EF] dark:border-white/10 dark:bg-[#1B2A22] dark:text-white"
          >
            Close
          </button>

          {employee.status !== 'Completed' ? (
            <button
              type="button"
              onClick={() => onFollowUp(employee)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#062B1A] px-4 py-2 text-[12.5px] font-medium text-white hover:bg-[#0D422A] dark:bg-[#00B651] dark:text-[#041D11] dark:hover:bg-[#00C95A]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{followedUpAt ? 'Update Follow-Up' : 'Follow Up'}</span>
            </button>
          ) : (
            <span className="text-[12.5px] font-semibold text-[#009A44] dark:text-[#00D460]">
              Inspection ready
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
