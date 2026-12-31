import { useState } from 'react';
import { Info, Menu, RotateCcw, Search } from 'lucide-react';
import type { NavSection } from './Sidebar';

interface HeaderProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenMobileMenu: () => void;
  onFocusSearch: () => void;
  onResetFilters: () => void;
}

const LOGO_URL = '/assets/aistudio/logo-wordmark-dark_9cff4c76.png';
const AVATAR_URL = '/src/assets/images/manager_avatar_1798692800063.png';

const NAV_TABS: { id: NavSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'roster', label: 'Employees' },
  { id: 'attention', label: 'Needs Attention' },
  { id: 'analysis', label: 'Drop-off Analysis' },
];

export function Header({
  activeSection,
  onSelectSection,
  onOpenMobileMenu,
  onFocusSearch,
  onResetFilters,
}: HeaderProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-[#F2F5F3]/92 px-4 py-3.5 backdrop-blur-md lg:px-7 dark:bg-[#0B120E]/92">
      {/* Zone 1: Client Logo (ASK AINSTEIN) */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE5DF] bg-white text-[#062B1A] lg:hidden dark:border-white/10 dark:bg-[#131E18] dark:text-white"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <button
          type="button"
          onClick={() => onSelectSection('overview')}
          aria-label="Ask Ainstein — Food Safety Training Home"
          className="flex items-center rounded-full transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 dark:bg-white dark:px-3 dark:py-1.5"
        >
          <img
            src={LOGO_URL}
            alt="Ask Ainstein"
            className="h-5 w-auto object-contain sm:h-[22px]"
          />
        </button>
      </div>

      {/* Zone 2: Floating pill navigation bar */}
      <nav
        aria-label="Primary navigation"
        className="hidden items-center gap-1 rounded-full border border-[#DDE5DF] bg-white p-1.5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] md:flex dark:border-white/10 dark:bg-[#131E18]"
      >
        {NAV_TABS.map((tab) => {
          const active = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectSection(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#062B1A] text-white dark:bg-[#00B651] dark:text-[#041D11]'
                  : 'text-[#3D5247] hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/75 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Quick circular icons + Profile pill */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="hidden items-center gap-1 rounded-full border border-[#DDE5DF] bg-white p-1 shadow-[0_1px_2px_rgba(6,43,26,0.04)] sm:flex dark:border-white/10 dark:bg-[#131E18]">
          <button
            type="button"
            onClick={onFocusSearch}
            title="Search employees"
            aria-label="Search employees"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#3D5247] transition-colors hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/75 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Search className="h-4 w-4" strokeWidth={1.9} />
          </button>
          <button
            type="button"
            onClick={onResetFilters}
            title="Reset all filters"
            aria-label="Reset all filters"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#3D5247] transition-colors hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/75 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.9} />
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('analysis')}
            title="View Question 3 drop-off brief"
            aria-label="View Question 3 drop-off brief"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#3D5247] transition-colors hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/75 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Info className="h-4 w-4" strokeWidth={1.9} />
          </button>
        </div>

        <div className="flex items-center gap-2.5 rounded-full border border-[#DDE5DF] bg-white py-1 pl-1.5 pr-4 shadow-[0_1px_2px_rgba(6,43,26,0.04)] whitespace-nowrap shrink-0 dark:border-white/10 dark:bg-[#131E18]">
          {!imgFailed ? (
            <img
              src={AVATAR_URL}
              alt="Srinivas Errollu"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-8 w-8 rounded-full object-cover object-top"
            />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#062B1A] text-[11px] font-semibold text-white">
              SJ
            </span>
          )}
          <div className="hidden leading-tight sm:block">
            <p className="text-[12.5px] font-semibold text-[#062B1A] dark:text-white">
              Srinivas Errollu
            </p>
            <p className="text-[11px] text-[#5C7065] dark:text-emerald-100/60">
              Restaurant Manager
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
