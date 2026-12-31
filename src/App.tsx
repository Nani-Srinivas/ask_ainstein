import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  ILLUSTRATIVE_LOCATIONS,
  SAMPLE_EMPLOYEES,
  type EmployeeRecord,
  type EmployeeRole,
  type ProgressStage,
} from './data/trainingData';
import { Sidebar, type NavSection } from './components/Sidebar';
import { Header } from './components/Header';
import { KpiSummary, type QuickFilterTarget } from './components/KpiSummary';
import { TrainingProgressSection } from './components/TrainingProgressSection';
import { NeedsAttentionPanel } from './components/NeedsAttentionPanel';
import {
  EmployeeTable,
  type SortDirection,
  type SortField,
  type StatusFilterValue,
} from './components/EmployeeTable';
import { EmployeeDetailDrawer } from './components/EmployeeDetailDrawer';
import { FollowUpModal, type FollowUpTarget } from './components/FollowUpModal';
import { DropOffAnalysisView } from './components/DropOffAnalysisView';

const STATUS_SORT_RANK: Record<EmployeeRecord['status'], number> = {
  'Not Started': 0,
  'In Progress': 1,
  Completed: 2,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Filters & sorting
  const [selectedLocation, setSelectedLocation] = useState<string>(
    'My Restaurant — Harbor Street #04 (Demo)'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>('all');
  const [roleFilter, setRoleFilter] = useState<'all' | EmployeeRole>('all');
  const [stageFilter, setStageFilter] = useState<ProgressStage | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('status');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Prototype interactive state
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeRecord | null>(null);
  const [followUpTarget, setFollowUpTarget] = useState<FollowUpTarget | null>(null);
  const [followedUpMap, setFollowedUpMap] = useState<Record<string, string>>({});
  const [employeeNotes, setEmployeeNotes] = useState<Record<string, string>>(() =>
    Object.fromEntries(SAMPLE_EMPLOYEES.map((e) => [e.id, e.defaultNote]))
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const scrollToElement = (id: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    if (section === 'overview' || section === 'analysis') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'roster') {
      scrollToElement('employee-roster');
    } else if (section === 'attention') {
      scrollToElement('needs-attention');
    }
  };

  const handleFocusSearch = () => {
    if (activeSection === 'analysis') setActiveSection('overview');
    window.setTimeout(() => {
      scrollToElement('employee-roster');
      searchInputRef.current?.focus();
    }, 60);
  };

  const handleKpiFilter = (target: QuickFilterTarget) => {
    setStageFilter('all');
    if (target === 'all') {
      setStatusFilter('all');
    } else if (target === 'completed') {
      setStatusFilter('Completed');
    } else if (target === 'never_opened') {
      setStatusFilter('Not Started');
      setStageFilter('never_opened');
    } else {
      setStatusFilter('needs_attention');
    }
    scrollToElement('employee-roster');
  };

  const handleFilterByStage = (stage: ProgressStage) => {
    setActiveSection('overview');
    setStageFilter(stage);
    if (stage === 'completed') {
      setStatusFilter('Completed');
    } else if (stage === 'never_opened') {
      setStatusFilter('Not Started');
    } else {
      setStatusFilter('In Progress');
    }
    scrollToElement('employee-roster');
  };

  const handleStatusFilterChange = (val: StatusFilterValue) => {
    setStageFilter('all');
    setStatusFilter(val);
  };

  const handleSortChange = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'activity' || field === 'progress' ? 'desc' : 'asc');
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setRoleFilter('all');
    setStageFilter('all');
    setSelectedLocation('My Restaurant — Harbor Street #04 (Demo)');
    setSortField('status');
    setSortDirection('asc');
    showToast('Filters reset to default view.');
  };

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const isAllLocations = selectedLocation === ILLUSTRATIVE_LOCATIONS[0];
    const locationFilter =
      selectedLocation === 'My Restaurant — Harbor Street #04 (Demo)'
        ? 'Harbor Street #04 (Sample)'
        : selectedLocation;

    const matches = SAMPLE_EMPLOYEES.filter((emp) => {
      if (!isAllLocations && emp.location !== locationFilter) return false;
      if (roleFilter !== 'all' && emp.role !== roleFilter) return false;

      if (stageFilter !== 'all') {
        if (emp.stage !== stageFilter) return false;
      } else if (statusFilter === 'needs_attention') {
        if (emp.status === 'Completed') return false;
      } else if (statusFilter !== 'all' && emp.status !== statusFilter) {
        return false;
      }

      if (query) {
        const hay = `${emp.name} ${emp.id} ${emp.role} ${emp.location} ${emp.progressLabel}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const dir = sortDirection === 'asc' ? 1 : -1;
    return [...matches].sort((a, b) => {
      if (sortField === 'status') {
        const diff = STATUS_SORT_RANK[a.status] - STATUS_SORT_RANK[b.status];
        if (diff !== 0) return diff * dir;
        return a.progressPercent - b.progressPercent;
      }
      if (sortField === 'name') return a.name.localeCompare(b.name) * dir;
      if (sortField === 'role') return a.role.localeCompare(b.role) * dir;
      if (sortField === 'progress') return (a.progressPercent - b.progressPercent) * dir;
      return (a.lastActivityTimestamp - b.lastActivityTimestamp) * dir;
    });
  }, [
    searchQuery,
    selectedLocation,
    roleFilter,
    stageFilter,
    statusFilter,
    sortField,
    sortDirection,
  ]);

  const handleExportCsv = () => {
    const header = [
      'Employee ID',
      'Name (Illustrative)',
      'Role',
      'Location (Illustrative)',
      'Status',
      'Progress',
      'Percent Complete',
      'Last Activity (Illustrative)',
      'Follow-up Logged',
    ];
    const rows = filteredEmployees.map((emp) => [
      emp.id,
      emp.name,
      emp.role,
      emp.location,
      emp.status,
      emp.progressLabel,
      `${emp.progressPercent}%`,
      emp.lastActivity,
      followedUpMap[emp.id] ? `Yes (${followedUpMap[emp.id]})` : 'No',
    ]);
    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ask-ainstein-food-safety-sample-roster.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredEmployees.length} illustrative sample records.`);
  };

  const handleConfirmFollowUp = (target: FollowUpTarget, method: string) => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    if (target.type === 'employee' && target.employee) {
      setFollowedUpMap((prev) => ({
        ...prev,
        [target.employee!.id]: `${method} · ${timestamp}`,
      }));
      showToast(`Follow-up logged for ${target.employee.name} (${method}).`);
    } else if (target.cohortStage) {
      const label =
        target.cohortStage === 'stopped_q3'
          ? 'Question 3 cohort (330)'
          : target.cohortStage === 'never_opened'
          ? 'Not opened cohort (240)'
          : 'No quiz started cohort (60)';
      showToast(`Draft saved for ${label} · ${method}.`);
    }

    setFollowUpTarget(null);
  };

  return (
    <div className="min-h-screen bg-[#F2F5F3] text-[#062B1A] transition-colors dark:bg-[#0B120E] dark:text-white">
      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onFocusSearch={handleFocusSearch}
        onResetFilters={handleResetFilters}
      />

      <div className="mx-auto flex w-full max-w-[1440px] gap-5 px-4 pb-8 pt-2 lg:px-7">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          darkMode={darkMode}
          onToggleDarkMode={setDarkMode}
          onExportCsv={handleExportCsv}
        />

        <main className="min-w-0 flex-1">
          {activeSection === 'analysis' ? (
            <DropOffAnalysisView
              onBackToDashboard={() => setActiveSection('overview')}
              onFilterByStage={handleFilterByStage}
            />
          ) : (
            <div className="space-y-5">
              {/* Hero Greeting Header */}
              <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
                <div>
                  <h1 className="font-display text-[28px] font-bold leading-tight tracking-tight text-[#062B1A] sm:text-[32px] dark:text-white">
                    Good morning, Srinivas
                  </h1>
                  <p className="mt-1 text-[13.5px] text-[#5C7065] dark:text-emerald-100/65">
                    Stay on top of annual food safety training, see who needs help, and decide what
                    to do next.
                  </p>
                </div>
                <p className="text-[12px] text-[#5C7065] dark:text-emerald-100/65">
                  Annual Food Safety Training
                  <span className="mx-1.5 text-[#CBD6CE] dark:text-white/20">·</span>
                  Chain-wide assignment data (40 restaurants)
                </p>
              </div>

              {/* Row 1: Top 3-Column Bento Grid */}
              <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(285px,1fr)_minmax(310px,1.08fr)_minmax(320px,1.12fr)]">
                <KpiSummary
                  onSelectFilter={handleKpiFilter}
                  onFilterByStage={handleFilterByStage}
                  onPlanQ3FollowUp={() =>
                    setFollowUpTarget({ type: 'cohort', cohortStage: 'stopped_q3' })
                  }
                />
                <TrainingProgressSection
                  activeStageFilter={stageFilter}
                  onFilterByStage={handleFilterByStage}
                  onOpenAnalysis={() => {
                    setActiveSection('analysis');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>

              {/* Row 2: Overall Completion + Needs Attention (dedicated horizontal row — zero whitespace stretch!) */}
              <NeedsAttentionPanel
                onFilterByStage={handleFilterByStage}
                onPlanCohortFollowUp={(stage) =>
                  setFollowUpTarget({ type: 'cohort', cohortStage: stage })
                }
              />

              {/* Row 3: Full-Width Employee Roster Table */}
              <EmployeeTable
                employees={filteredEmployees}
                totalSampleCount={SAMPLE_EMPLOYEES.length}
                searchInputRef={searchInputRef}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={statusFilter}
                onStatusFilterChange={handleStatusFilterChange}
                roleFilter={roleFilter}
                onRoleFilterChange={setRoleFilter}
                stageFilter={stageFilter}
                onClearStageFilter={() => setStageFilter('all')}
                selectedLocation={selectedLocation}
                onClearLocationFilter={() =>
                  setSelectedLocation(ILLUSTRATIVE_LOCATIONS[0])
                }
                sortField={sortField}
                sortDirection={sortDirection}
                onSortChange={handleSortChange}
                onResetFilters={handleResetFilters}
                onViewDetails={setSelectedEmployee}
                onFollowUp={(emp) =>
                  setFollowUpTarget({ type: 'employee', employee: emp })
                }
                onExportCsv={handleExportCsv}
                followedUpMap={followedUpMap}
              />

              {/* Quiet honest footer */}
              <footer className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-[11.5px] text-[#5C7065] dark:text-emerald-100/60">
                <span>
                  Ask Ainstein · Food Safety Training Manager Prototype · Priority #1 remains
                  improving Question 3
                </span>
                <span>
                  Aggregate KPIs use exact assignment totals · Employee rows and stores are
                  illustrative sample data
                </span>
              </footer>
            </div>
          )}
        </main>
      </div>

      <EmployeeDetailDrawer
        employee={selectedEmployee}
        note={selectedEmployee ? employeeNotes[selectedEmployee.id] ?? '' : ''}
        onSaveNote={(id, text) => {
          setEmployeeNotes((prev) => ({ ...prev, [id]: text }));
          showToast('Manager note saved for this session.');
        }}
        onClose={() => setSelectedEmployee(null)}
        onFollowUp={(emp) => setFollowUpTarget({ type: 'employee', employee: emp })}
        followedUpAt={selectedEmployee ? followedUpMap[selectedEmployee.id] : undefined}
      />

      <FollowUpModal
        target={followUpTarget}
        onClose={() => setFollowUpTarget(null)}
        onConfirm={handleConfirmFollowUp}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[60] flex max-w-[400px] items-center gap-2.5 rounded-full bg-[#062B1A] px-5 py-3 text-[12.5px] font-medium text-white shadow-xl dark:bg-[#00B651] dark:text-[#041D11]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D460] dark:text-[#041D11]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="ml-1 rounded-full p-0.5 text-white/70 hover:text-white dark:text-[#041D11]/70 dark:hover:text-[#041D11]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
