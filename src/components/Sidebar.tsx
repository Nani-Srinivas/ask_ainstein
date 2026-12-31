import {
  LayoutGrid,
  Users,
  AlertTriangle,
  BarChart3,
  Sun,
  Moon,
  Download,
  HelpCircle,
  X,
} from 'lucide-react';

export type NavSection = 'overview' | 'roster' | 'attention' | 'analysis';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  darkMode: boolean;
  onToggleDarkMode: (isDark: boolean) => void;
  onExportCsv: () => void;
}

const LOGO_URL = '/assets/aistudio/logo-wordmark-dark_9cff4c76.png';

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'roster', label: 'Employees', icon: Users },
  { id: 'attention', label: 'Needs Attention', icon: AlertTriangle },
  { id: 'analysis', label: 'Drop-off Analysis', icon: BarChart3 },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  darkMode,
  onToggleDarkMode,
  onExportCsv,
}: SidebarProps) {
  return (
    <>
      {/* Desktop slim floating icon rail */}
      <aside
        aria-label="Quick tools"
        className="sticky top-[84px] hidden h-[calc(100vh-108px)] w-[60px] shrink-0 flex-col items-center justify-between py-1 lg:flex"
      >
        <div className="flex flex-col items-center gap-4">
          {/* Theme switch pill */}
          <div className="flex flex-col items-center gap-1 rounded-full border border-[#DDE5DF] bg-white p-1.5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]">
            <button
              type="button"
              onClick={() => onToggleDarkMode(false)}
              aria-label="Light mode"
              title="Light mode"
              aria-pressed={!darkMode}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                !darkMode
                  ? 'bg-[#EDF3EF] text-[#062B1A]'
                  : 'text-emerald-100/50 hover:text-white'
              }`}
            >
              <Sun className="h-4 w-4" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => onToggleDarkMode(true)}
              aria-label="Dark mode"
              title="Dark mode"
              aria-pressed={darkMode}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                darkMode
                  ? 'bg-[#1F3328] text-[#00D460]'
                  : 'text-[#5C7065] hover:text-[#062B1A]'
              }`}
            >
              <Moon className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>

          {/* Primary section icons pill */}
          <nav
            aria-label="Section rail"
            className="flex flex-col items-center gap-1.5 rounded-full border border-[#DDE5DF] bg-white p-1.5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  aria-label={item.label}
                  title={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#062B1A] text-white dark:bg-[#00B651] dark:text-[#041D11]'
                      : 'text-[#5C7065] hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/65 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                </button>
              );
            })}
            <button
              type="button"
              onClick={onExportCsv}
              aria-label="Export sample CSV"
              title="Export sample CSV"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#5C7065] transition-colors hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/65 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Download className="h-[18px] w-[18px]" strokeWidth={1.85} />
            </button>
          </nav>
        </div>

        {/* Bottom info/priority pill */}
        <div className="flex flex-col items-center gap-1 rounded-full border border-[#DDE5DF] bg-white p-1.5 shadow-[0_1px_2px_rgba(6,43,26,0.04)] dark:border-white/10 dark:bg-[#131E18]">
          <button
            type="button"
            onClick={() => onSelectSection('analysis')}
            aria-label="Product priority note: Question 3"
            title="Product priority note: Question 3"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5C7065] transition-colors hover:bg-[#EDF3EF] hover:text-[#062B1A] dark:text-emerald-100/65 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <HelpCircle className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </button>
        </div>
      </aside>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-[272px] max-w-[85vw] flex-col justify-between bg-white p-5 dark:bg-[#131E18]">
            <div>
              <div className="flex items-center justify-between pb-5">
                <div className="rounded-full dark:bg-white dark:px-3 dark:py-1.5">
                  <img
                    src={LOGO_URL}
                    alt="Ask Ainstein"
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation"
                  className="rounded-full p-2 text-[#5C7065] hover:bg-[#EDF3EF] dark:text-emerald-100/75 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectSection(item.id);
                        onCloseMobile();
                      }}
                      className={`flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-[13.5px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#062B1A] text-white dark:bg-[#00B651] dark:text-[#041D11]'
                          : 'text-[#3D5247] hover:bg-[#EDF3EF] dark:text-emerald-100/80 dark:hover:bg-white/10'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="space-y-3 border-t border-[#E5ECE7] pt-4 dark:border-white/10">
              <div className="flex items-center gap-2 rounded-full bg-[#EDF3EF] p-1 dark:bg-[#0B120E]">
                <button
                  type="button"
                  onClick={() => onToggleDarkMode(false)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-medium ${
                    !darkMode ? 'bg-white text-[#062B1A] shadow-xs' : 'text-emerald-100/60'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" /> Light
                </button>
                <button
                  type="button"
                  onClick={() => onToggleDarkMode(true)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-medium ${
                    darkMode ? 'bg-[#1F3328] text-[#00D460]' : 'text-[#5C7065]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" /> Dark
                </button>
              </div>
              <p className="text-[11.5px] leading-relaxed text-[#5C7065] dark:text-emerald-100/60">
                Question 3 remains Product Priority #1. Aggregate figures represent all 40
                restaurants.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
