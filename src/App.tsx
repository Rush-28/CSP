import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Menu,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRACTICALS } from './data/practicals';
import { ActiveRoute } from './types/practical';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { PracticalView } from './components/PracticalView';
import { AllPracticalsView } from './components/AllPracticalsView';
import { ProgressTrackerView } from './components/ProgressTrackerView';

const COMPLETED_STORAGE_KEY = 'cloud_journal_completed_ids_v1';
const BOOKMARK_STORAGE_KEY = 'cloud_journal_bookmarked_ids_v1';

function readStoredIds(key: string): number[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 11);
  } catch {
    return [];
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>({ type: 'home' });
  const [completedIds, setCompletedIds] = useState<number[]>(() =>
    readStoredIds(COMPLETED_STORAGE_KEY)
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() =>
    readStoredIds(BOOKMARK_STORAGE_KEY)
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState<{
    id: number;
    message: string;
    variant: 'success' | 'error';
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        COMPLETED_STORAGE_KEY,
        JSON.stringify(completedIds)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        BOOKMARK_STORAGE_KEY,
        JSON.stringify(bookmarkedIds)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const notify = useCallback(
    (message: string, variant: 'success' | 'error' = 'success') => {
      const id = Date.now();
      setToast({ id, message, variant });
      window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 2600);
    },
    []
  );

  const handleNavigate = useCallback((route: ActiveRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleComplete = useCallback((id: number) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleToggleBookmark = useCallback((id: number) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleResetProgress = useCallback(() => {
    setCompletedIds([]);
  }, []);

  const activePractical =
    activeRoute.type === 'practical'
      ? PRACTICALS.find((p) => p.id === activeRoute.id) ?? PRACTICALS[0]
      : null;

  const routeKey =
    activeRoute.type === 'practical'
      ? `practical-${activeRoute.id}`
      : activeRoute.type;

  const currentPageLabel =
    activeRoute.type === 'home'
      ? 'Home'
      : activeRoute.type === 'all'
        ? 'All Practicals'
        : activeRoute.type === 'progress'
          ? 'Progress Tracker'
          : `Practical ${activeRoute.id}`;

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#1E293B]">
      <Sidebar
        practicals={PRACTICALS}
        activeRoute={activeRoute}
        completedIds={completedIds}
        isCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileDrawerOpen}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setIsMobileDrawerOpen(false)}
        onNavigate={handleNavigate}
      />

      <div
        className={`min-h-screen flex flex-col transition-[padding-left] duration-200 ease-out ${
          isSidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[264px]'
        }`}
      >
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-20 h-14 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1 rounded-lg text-[#142B4F] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => handleNavigate({ type: 'home' })}
              className="font-display font-semibold text-sm sm:text-base text-[#142B4F] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cloud Computing Practical Journal
            </button>

            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline text-xs sm:text-sm text-slate-600 truncate">
              {currentPageLabel}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate({ type: 'progress' })}
              className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#2563EB] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              {completedIds.length}/{PRACTICALS.length} Completed
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeRoute.type === 'home' && (
                <HomeView
                  practicals={PRACTICALS}
                  completedIds={completedIds}
                  bookmarkedIds={bookmarkedIds}
                  onToggleComplete={handleToggleComplete}
                  onToggleBookmark={handleToggleBookmark}
                  onNavigate={handleNavigate}
                />
              )}

              {activeRoute.type === 'practical' && activePractical && (
                <PracticalView
                  practical={activePractical}
                  totalPracticals={PRACTICALS.length}
                  isCompleted={completedIds.includes(activePractical.id)}
                  isBookmarked={bookmarkedIds.includes(activePractical.id)}
                  onToggleComplete={handleToggleComplete}
                  onToggleBookmark={handleToggleBookmark}
                  onNavigate={handleNavigate}
                  onNotify={notify}
                />
              )}

              {activeRoute.type === 'all' && (
                <AllPracticalsView
                  practicals={PRACTICALS}
                  completedIds={completedIds}
                  onToggleComplete={handleToggleComplete}
                  onNavigate={handleNavigate}
                  onNotify={notify}
                />
              )}

              {activeRoute.type === 'progress' && (
                <ProgressTrackerView
                  practicals={PRACTICALS}
                  completedIds={completedIds}
                  bookmarkedIds={bookmarkedIds}
                  onToggleComplete={handleToggleComplete}
                  onToggleBookmark={handleToggleBookmark}
                  onResetProgress={handleResetProgress}
                  onNavigate={handleNavigate}
                  onNotify={notify}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-slate-200 bg-white px-4 sm:px-8 py-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 no-print">
          <span>Cloud Computing Practical Journal · 11 Practicals</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate({ type: 'home' })}
              className="hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ type: 'all' })}
              className="hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              All Practicals
            </button>
            <button
              type="button"
              onClick={() => handleNavigate({ type: 'progress' })}
              className="hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              Progress Tracker
            </button>
          </div>
        </footer>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#142B4F] text-white text-xs font-medium shadow-lg hover:bg-[#2563EB] transition-colors cursor-pointer no-print"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Top</span>
        </button>
      )}

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            role="status"
            aria-live="polite"
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium no-print ${
              toast.variant === 'error'
                ? 'bg-rose-700 text-white'
                : 'bg-[#142B4F] text-white border border-white/10'
            }`}
          >
            {toast.variant === 'error' ? (
              <XCircle className="w-4 h-4 text-rose-200 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
