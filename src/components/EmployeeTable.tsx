import { useEffect, useState, type RefObject } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import type {
  EmployeeRecord,
  EmployeeRole,
  ProgressStage,
  TrainingStatus,
} from '../data/trainingData';

export type StatusFilterValue = 'all' | 'needs_attention' | TrainingStatus;
export type SortField = 'status' | 'name' | 'role' | 'progress' | 'activity';
export type SortDirection = 'asc' | 'desc';

interface EmployeeTableProps {
  employees: EmployeeRecord[];
  totalSampleCount: number;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: StatusFilterValue;
  onStatusFilterChange: (val: StatusFilterValue) => void;
  roleFilter: 'all' | EmployeeRole;
  onRoleFilterChange: (val: 'all' | EmployeeRole) => void;
  stageFilter: ProgressStage | 'all';
  onClearStageFilter: () => void;
  selectedLocation: string;
  onClearLocationFilter: () => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSortChange: (field: SortField) => void;
  onResetFilters: () => void;
  onViewDetails: (employee: EmployeeRecord) => void;
  onFollowUp: (employee: EmployeeRecord) => void;
  onExportCsv: () => void;
  followedUpMap: Record<string, string>;
}

const STAGE_LABELS: Record<ProgressStage, string> = {
  completed: 'Completed on time',
  stopped_q3: 'Stopped at Question 3',
  stopped_other: 'Stopped at other questions',
  opened_no_quiz: "Opened, didn't start quiz",
  never_opened: 'Never opened course',
};

const STATUS_TABS: { id: StatusFilterValue; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'needs_attention', label: 'Needs Attention' },
  { id: 'Not Started', label: 'Not Started' },
  { id: 'In Progress', label: 'In Progress' },
  { id: 'Completed', label: 'Completed' },
];

const PAGE_SIZE = 8;

export function EmployeeTable({
  employees,
  totalSampleCount,
  searchInputRef,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  roleFilter,
  onRoleFilterChange,
  stageFilter,
  onClearStageFilter,
  selectedLocation,
  onClearLocationFilter,
  sortField,
  sortDirection,
  onSortChange,
  onResetFilters,
  onViewDetails,
  onFollowUp,
  onExportCsv,
  followedUpMap,
}: EmployeeTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, roleFilter, stageFilter, selectedLocation, sortField, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(employees.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleEmployees = showAll
    ? employees
    : employees.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const isFilteredLocation = selectedLocation !== 'All 40 Restaurants (Chain-wide)';
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'all' ||
    roleFilter !== 'all' ||
    stageFilter !== 'all' ||
    isFilteredLocation;

  const allVisibleSelected =
    visibleEmployees.length > 0 && visibleEmployees.every((e) => selectedIds.includes(e.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleEmployees.some((e) => e.id === id)));
    } else {
      const next = new Set([...selectedIds, ...visibleEmployees.map((e) => e.id)]);
      setSelectedIds(Array.from(next));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderRoleIcon = (role: EmployeeRole) => {
    if (role === 'Cook') {
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EF] text-[#009A44] dark:bg-[#00B651]/15 dark:text-[#00D460]">
          <ChefHat className="h-4 w-4" strokeWidth={1.9} />
        </span>
      );
    }
    if (role === 'Server') {
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8] dark:bg-blue-500/15 dark:text-blue-400">
          <Utensils className="h-4 w-4" strokeWidth={1.9} />
        </span>
      );
    }
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F2F6F3] text-[#062B1A] dark:bg-emerald-100/10 dark:text-emerald-200">
        <Sparkles className="h-4 w-4" strokeWidth={1.9} />
      </span>
    );
  };

  const renderStatus = (status: TrainingStatus) => {
    if (status === 'Completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#009A44] whitespace-nowrap dark:text-[#00D460]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Completed</span>
        </span>
      );
    }
    if (status === 'In Progress') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#D97706] whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>In Progress</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#DC2626] whitespace-nowrap dark:text-red-400">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Not Started</span>
      </span>
    );
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-[#8A9D92]" aria-hidden="true" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-[#00B651]" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-[#00B651]" aria-hidden="true" />
    );
  };

  const followedUpCount = Object.keys(followedUpMap).length;
  const firstSelectedIncomplete = employees.find(
    (e) => selectedIds.includes(e.id) && e.status !== 'Completed'
  );

  return (
    <section
      id="employee-roster"
      aria-labelledby="roster-heading"
      className="rounded-[24px] border border-[#DDE5DF] bg-white p-5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="roster-heading"
            className="font-display text-[17px] font-semibold tracking-tight text-[#062B1A] dark:text-white"
          >
            Employee Roster
          </h2>
          <p className="mt-0.5 text-[12px] text-[#5C7065] dark:text-emerald-100/65">
            Illustrative sample data · {totalSampleCount} representative records mirroring
            chain-wide assignment ratios
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-[250px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C7065]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name or employee ID..."
              aria-label="Search employees by name or ID"
              className="h-9 w-full rounded-full border border-[#DDE5DF] bg-[#F4F7F5] pl-9 pr-3 text-[12.5px] text-[#062B1A] placeholder:text-[#5C7065] focus:border-[#00B651] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#1B2A22] dark:text-white dark:placeholder:text-emerald-100/50"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-medium transition-colors whitespace-nowrap ${
              showFilters
                ? 'border-[#062B1A] bg-[#062B1A] text-white dark:border-[#00B651] dark:bg-[#00B651] dark:text-[#041D11]'
                : 'border-[#DDE5DF] bg-white text-[#062B1A] hover:bg-[#EDF3EF] dark:border-white/10 dark:bg-[#1B2A22] dark:text-white'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filter</span>
          </button>

          <button
            type="button"
            onClick={onExportCsv}
            title="Export filtered sample CSV"
            aria-label="Export filtered sample CSV"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DDE5DF] bg-white px-3.5 text-[12.5px] font-medium text-[#062B1A] transition-colors hover:bg-[#EDF3EF] whitespace-nowrap dark:border-white/10 dark:bg-[#1B2A22] dark:text-emerald-50 dark:hover:bg-[#24372C]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters toolbar */}
      {showFilters && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
          <div
            role="group"
            aria-label="Filter by training status"
            className="flex flex-wrap items-center gap-1 rounded-full bg-[#EDF3EF] p-1 dark:bg-[#0D1611]"
          >
            {STATUS_TABS.map((item) => {
              const active = statusFilter === item.id && stageFilter === 'all';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onStatusFilterChange(item.id)}
                  className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#062B1A] text-white dark:bg-[#00B651] dark:text-[#041D11]'
                      : 'text-[#3D5247] hover:text-[#062B1A] dark:text-emerald-100/65 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by role"
              value={roleFilter}
              onChange={(e) => onRoleFilterChange(e.target.value as 'all' | EmployeeRole)}
              className="h-8 rounded-full border border-[#DDE5DF] bg-white px-3 text-[12px] font-medium text-[#062B1A] focus:border-[#00B651] focus:outline-none dark:border-white/10 dark:bg-[#1B2A22] dark:text-emerald-50"
            >
              <option value="all">All Roles</option>
              <option value="Cook">Cook</option>
              <option value="Server">Server</option>
              <option value="Cleaner">Cleaner</option>
            </select>

            <select
              aria-label="Sort employees"
              value={sortField}
              onChange={(e) => onSortChange(e.target.value as SortField)}
              className="h-8 rounded-full border border-[#DDE5DF] bg-white px-3 text-[12px] font-medium text-[#062B1A] focus:border-[#00B651] focus:outline-none dark:border-white/10 dark:bg-[#1B2A22] dark:text-emerald-50"
            >
              <option value="status">Sort: Completion Status</option>
              <option value="progress">Sort: Progress %</option>
              <option value="name">Sort: Employee Name</option>
              <option value="role">Sort: Role</option>
              <option value="activity">Sort: Last Activity</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium text-[#009A44] hover:bg-[#EAF7EF] dark:text-[#00D460] dark:hover:bg-[#00B651]/15"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Active filter chips / selection bar */}
      {(stageFilter !== 'all' || isFilteredLocation || selectedIds.length > 0) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-2">
            {stageFilter !== 'all' && (
              <button
                type="button"
                onClick={onClearStageFilter}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#062B1A] px-3 py-1 text-[11.5px] font-medium text-white dark:bg-[#00B651] dark:text-[#041D11]"
              >
                <span>{STAGE_LABELS[stageFilter]}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {isFilteredLocation && (
              <button
                type="button"
                onClick={onClearLocationFilter}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3EF] px-3 py-1 text-[11.5px] font-medium text-[#062B1A] dark:bg-[#1B2A22] dark:text-emerald-100"
              >
                <span>
                  {selectedLocation === 'My Restaurant — Harbor Street #04 (Demo)'
                    ? 'My Restaurant'
                    : selectedLocation.replace(' (Sample)', '')}
                </span>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#3D5247] tabular-nums dark:text-emerald-100/80">
                {selectedIds.length} selected
              </span>
              {firstSelectedIncomplete && (
                <button
                  type="button"
                  onClick={() => onFollowUp(firstSelectedIncomplete)}
                  className="rounded-full bg-[#00B651] px-3 py-1 text-[11.5px] font-semibold text-[#041D11] hover:bg-[#00C95A]"
                >
                  Follow Up
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-[11.5px] text-[#5C7065] hover:underline dark:text-emerald-100/60"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      )}

      {/* Full-width spacious table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#F4F7F5] text-[12px] font-medium text-[#5C7065] dark:bg-[#0D1611] dark:text-emerald-100/65">
              <th scope="col" className="w-10 rounded-l-xl py-3 pl-3.5 pr-2">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={allVisibleSelected}
                  aria-label="Select visible employees"
                  onClick={toggleSelectAll}
                  className={`flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border transition-colors ${
                    allVisibleSelected
                      ? 'border-[#062B1A] bg-[#062B1A] text-white dark:border-[#00B651] dark:bg-[#00B651] dark:text-[#041D11]'
                      : 'border-[#C2D0C7] bg-white dark:border-emerald-100/25 dark:bg-transparent'
                  }`}
                >
                  {allVisibleSelected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                </button>
              </th>
              <th scope="col" className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('name')}
                  className="inline-flex items-center gap-1 hover:text-[#062B1A] whitespace-nowrap dark:hover:text-white"
                >
                  <span>Employee</span>
                  {renderSortIcon('name')}
                </button>
              </th>
              <th scope="col" className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('role')}
                  className="inline-flex items-center gap-1 hover:text-[#062B1A] whitespace-nowrap dark:hover:text-white"
                >
                  <span>Role</span>
                  {renderSortIcon('role')}
                </button>
              </th>
              <th scope="col" className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('status')}
                  className="inline-flex items-center gap-1 hover:text-[#062B1A] whitespace-nowrap dark:hover:text-white"
                >
                  <span>Status</span>
                  {renderSortIcon('status')}
                </button>
              </th>
              <th scope="col" className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('progress')}
                  className="inline-flex items-center gap-1 hover:text-[#062B1A] whitespace-nowrap dark:hover:text-white"
                >
                  <span>Progress</span>
                  {renderSortIcon('progress')}
                </button>
              </th>
              <th scope="col" className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onSortChange('activity')}
                  className="inline-flex items-center gap-1 hover:text-[#062B1A] whitespace-nowrap dark:hover:text-white"
                >
                  <span>Last Activity</span>
                  {renderSortIcon('activity')}
                </button>
              </th>
              <th scope="col" className="rounded-r-xl py-3 pl-4 pr-4 text-right whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDF2EE] text-[13px] dark:divide-white/8">
            {visibleEmployees.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center">
                  <p className="font-display text-[15px] font-semibold text-[#062B1A] dark:text-white">
                    No matching sample records
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#5C7065] dark:text-emerald-100/65">
                    Clear your search or adjust status, role, and location filters.
                  </p>
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#062B1A] px-4 py-2 text-[12.5px] font-medium text-white hover:bg-[#0D422A] dark:bg-[#00B651] dark:text-[#041D11]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset filters</span>
                  </button>
                </td>
              </tr>
            ) : (
              visibleEmployees.map((emp) => {
                const isSelected = selectedIds.includes(emp.id);
                const loggedAt = followedUpMap[emp.id];
                const barColor =
                  emp.status === 'Completed'
                    ? '#00B651'
                    : emp.stage === 'stopped_q3'
                    ? '#DC2626'
                    : emp.status === 'Not Started'
                    ? '#CBD6CE'
                    : '#D97706';

                return (
                  <tr
                    key={emp.id}
                    className={`transition-colors hover:bg-[#F7FAF8] dark:hover:bg-white/[0.03] ${
                      isSelected ? 'bg-[#EAF7EF]/70 dark:bg-[#00B651]/10' : ''
                    }`}
                  >
                    <td className="py-3.5 pl-3.5 pr-2">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isSelected}
                        aria-label={`Select ${emp.name}`}
                        onClick={() => toggleRow(emp.id)}
                        className={`flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border transition-colors ${
                          isSelected
                            ? 'border-[#062B1A] bg-[#062B1A] text-white dark:border-[#00B651] dark:bg-[#00B651] dark:text-[#041D11]'
                            : 'border-[#C2D0C7] bg-white dark:border-emerald-100/25 dark:bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                      </button>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {renderRoleIcon(emp.role)}
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onViewDetails(emp)}
                            className="block truncate font-semibold text-[#062B1A] hover:text-[#009A44] dark:text-white dark:hover:text-[#00D460]"
                          >
                            {emp.name}
                          </button>
                          <p className="text-[11.5px] text-[#5C7065] dark:text-emerald-100/55">
                            <span className="font-mono tabular-nums">{emp.id}</span>
                            <span className="mx-1.5 text-[#CBD6CE] dark:text-white/20">·</span>
                            <span>{emp.location.replace(' (Sample)', '')}</span>
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-[#3D5247] whitespace-nowrap dark:text-emerald-100/80">
                      {emp.role}
                    </td>

                    <td className="px-4 py-3.5">{renderStatus(emp.status)}</td>

                    <td className="px-4 py-3.5">
                      <div className="min-w-[180px] max-w-[230px]">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span
                            className={`truncate ${
                              emp.stage === 'stopped_q3'
                                ? 'font-semibold text-[#DC2626] dark:text-red-400'
                                : 'text-[#3D5247] dark:text-emerald-100/80'
                            }`}
                          >
                            {emp.progressLabel}
                          </span>
                          <span className="font-mono text-[11px] tabular-nums text-[#5C7065] dark:text-emerald-100/60">
                            {emp.progressPercent}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E6ECE8] dark:bg-[#1E2E25]">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${emp.progressPercent}%`, backgroundColor: barColor }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <p className="text-[12.5px] text-[#3D5247] tabular-nums dark:text-emerald-100/80">
                        {emp.lastActivity.split(' · ')[0]}
                      </p>
                      <p className="text-[11px] text-[#5C7065] dark:text-emerald-100/55">
                        {emp.device}
                      </p>
                    </td>

                    <td className="py-3.5 pl-4 pr-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewDetails(emp)}
                          className="rounded-full px-3 py-1.5 text-[12px] font-medium text-[#3D5247] transition-colors hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/80 dark:hover:bg-white/10 dark:hover:text-white"
                        >
                          View Details
                        </button>
                        {emp.status !== 'Completed' ? (
                          loggedAt ? (
                            <button
                              type="button"
                              onClick={() => onFollowUp(emp)}
                              title={`Logged: ${loggedAt}`}
                              className="rounded-full bg-[#EAF7EF] px-3 py-1.5 text-[11.5px] font-semibold text-[#009A44] hover:bg-[#D5F0DF] dark:bg-[#00B651]/20 dark:text-[#00D460]"
                            >
                              Followed Up
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onFollowUp(emp)}
                              className="rounded-full bg-[#062B1A] px-3 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#0D422A] dark:bg-[#00B651] dark:text-[#041D11] dark:hover:bg-[#00C95A]"
                            >
                              Follow Up
                            </button>
                          )
                        ) : (
                          <span className="inline-block w-[78px] pr-1 text-right text-[11.5px] text-[#8A9D92]">
                            Verified
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination & summary footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF2EE] pt-3.5 text-[12px] text-[#5C7065] dark:border-white/8 dark:text-emerald-100/65">
        <span>
          Showing{' '}
          <strong className="tabular-nums text-[#062B1A] dark:text-white">
            {visibleEmployees.length}
          </strong>{' '}
          of{' '}
          <strong className="tabular-nums text-[#062B1A] dark:text-white">
            {employees.length}
          </strong>{' '}
          filtered ({totalSampleCount} illustrative sample records)
          {followedUpCount > 0 && (
            <>
              <span className="mx-1.5">·</span>
              <span className="font-semibold text-[#009A44] tabular-nums dark:text-[#00D460]">
                {followedUpCount} follow-up{followedUpCount === 1 ? '' : 's'} logged
              </span>
            </>
          )}
        </span>

        {employees.length > PAGE_SIZE && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full px-3 py-1 text-[11.5px] font-medium text-[#062B1A] hover:bg-[#EDF3EF] dark:text-emerald-100 dark:hover:bg-white/10"
            >
              {showAll ? 'Paginate (8 / page)' : `Show all (${employees.length})`}
            </button>

            {!showAll && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE5DF] text-[#062B1A] hover:bg-[#EDF3EF] disabled:opacity-40 dark:border-white/10 dark:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="px-2 font-mono text-[11.5px] tabular-nums text-[#062B1A] dark:text-white">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE5DF] text-[#062B1A] hover:bg-[#EDF3EF] disabled:opacity-40 dark:border-white/10 dark:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
