import {
  Activity,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Home,
  Layers,
  X,
} from 'lucide-react';
import { ActiveRoute, Practical } from '../types/practical';

interface SidebarProps {
  practicals: Practical[];
  activeRoute: ActiveRoute;
  completedIds: number[];
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

export function Sidebar({
  practicals,
  activeRoute,
  completedIds,
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onNavigate,
}: SidebarProps) {
  const handleSelect = (route: ActiveRoute) => {
    onNavigate(route);
    onCloseMobile();
  };

  const renderNavContent = (mobile: boolean) => {
    const collapsed = !mobile && isCollapsed;

    return (
      <div className="flex flex-col h-full bg-[#142B4F] text-slate-100">
        {/* Brand header */}
        <div
          className={`flex items-center ${
            collapsed ? 'justify-center px-3' : 'justify-between px-4'
          } h-16 border-b border-white/10 shrink-0`}
        >
          {!collapsed && (
            <button
              type="button"
              onClick={() => handleSelect({ type: 'home' })}
              className="flex items-center gap-2.5 text-left cursor-pointer min-w-0 focus-visible:outline-2 focus-visible:outline-[#06B6D4] rounded-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center shrink-0">
                <Cloud className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-semibold text-sm text-white truncate">
                Cloud Journal
              </span>
            </button>
          )}

          {collapsed && (
            <button
              type="button"
              onClick={() => handleSelect({ type: 'home' })}
              aria-label="Cloud Computing Practical Journal Home"
              className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center cursor-pointer"
            >
              <Cloud className="w-4 h-4 text-white" />
            </button>
          )}

          {mobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            !collapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        {/* Expand toggle when collapsed */}
        {collapsed && (
          <div className="flex justify-center py-2 border-b border-white/10">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav aria-label="Practical Journal Navigation" className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleSelect({ type: 'home' })}
            title={collapsed ? 'Home' : undefined}
            className={`w-full flex items-center ${
              collapsed ? 'justify-center px-2' : 'gap-3 px-3'
            } py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              activeRoute.type === 'home'
                ? 'bg-[#2563EB] text-white'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate">Home</span>}
          </button>

          <div className={`pt-2 pb-1 ${collapsed ? 'text-center' : 'px-3'}`}>
            {collapsed ? (
              <div className="h-px bg-white/10 mx-1" />
            ) : (
              <span className="text-xs font-medium text-slate-400">Practicals</span>
            )}
          </div>

          {practicals.map((p) => {
            const isActive = activeRoute.type === 'practical' && activeRoute.id === p.id;
            const isDone = completedIds.includes(p.id);

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect({ type: 'practical', id: p.id })}
                title={collapsed ? `Practical ${p.id}: ${p.title}` : p.title}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between gap-2 px-3'
                } py-2 rounded-lg text-sm transition-colors cursor-pointer min-h-[40px] ${
                  isActive
                    ? 'bg-[#2563EB] text-white font-semibold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 w-6 text-center rounded py-0.5 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white/10 text-cyan-200'
                    }`}
                  >
                    {String(p.id).padStart(2, '0')}
                  </span>
                  {!collapsed && <span className="truncate">Practical {p.id}</span>}
                </span>
                {!collapsed && isDone && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-[#06B6D4]'
                    }`}
                    aria-label="Completed"
                  />
                )}
              </button>
            );
          })}

          <div className={`pt-2 pb-1 ${collapsed ? 'text-center' : 'px-3'}`}>
            {collapsed ? (
              <div className="h-px bg-white/10 mx-1" />
            ) : (
              <span className="text-xs font-medium text-slate-400">Overview</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelect({ type: 'all' })}
            title={collapsed ? 'All Practicals' : undefined}
            className={`w-full flex items-center ${
              collapsed ? 'justify-center px-2' : 'gap-3 px-3'
            } py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              activeRoute.type === 'all'
                ? 'bg-[#2563EB] text-white'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate">All Practicals</span>}
          </button>

          <button
            type="button"
            onClick={() => handleSelect({ type: 'progress' })}
            title={collapsed ? 'Progress Tracker' : undefined}
            className={`w-full flex items-center ${
              collapsed ? 'justify-center px-2' : 'gap-3 px-3'
            } py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer min-h-[40px] ${
              activeRoute.type === 'progress'
                ? 'bg-[#2563EB] text-white'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate">Progress Tracker</span>}
          </button>
        </nav>

        {/* Bottom Summary */}
        {!collapsed && (
          <div className="p-4 border-t border-white/10 text-xs text-slate-300 shrink-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>Completed</span>
              </span>
              <span className="font-mono tabular-nums text-white font-medium">
                {completedIds.length} / {practicals.length}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#06B6D4] transition-all duration-300"
                style={{
                  width: `${Math.round((completedIds.length / practicals.length) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Desktop Fixed Collapsible Sidebar */}
      <aside
        className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-[width] duration-200 ease-out no-print ${
          isCollapsed ? 'w-[72px]' : 'w-[264px]'
        }`}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Slide-Out Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-200 no-print ${
          isMobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-slate-950/50 backdrop-blur-[1px]"
          onClick={onCloseMobile}
        />
        <aside
          className={`relative w-[280px] max-w-[85vw] h-full shadow-xl transition-transform duration-200 ease-out ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {renderNavContent(true)}
        </aside>
      </div>
    </>
  );
}
