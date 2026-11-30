import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', icon: 'space_dashboard', path: '/dashboard' },
  { label: 'Task List', icon: 'checklist', path: '/tasks' },
  { label: 'Courses & Tags', icon: 'school', path: '/courses' },
  { label: 'Calendar / Deadlines', icon: 'calendar_clock', path: '/calendar' },
]

const prefItems = [
  { label: 'Settings', icon: 'settings', path: '/settings' },
]

export default function Sidebar({ mobileOpen, onClose }) {
  const activeClass =
    'flex items-center gap-[1rem] px-[1rem] py-[0.5rem] rounded-lg transition-colors bg-[#7c3aed] text-[#ede0ff] shadow-[0_0_16px_rgba(124,58,237,0.25)] font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold'
  const inactiveClass =
    'flex items-center gap-[1rem] px-[1rem] py-[0.5rem] rounded-lg text-[#ccc3d8] hover:bg-[#262a35] hover:text-[#dfe2f1] transition-colors font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold'

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/60 z-30 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed left-0 top-16 bottom-0 w-64 bg-[#171b26]/95 backdrop-blur-xl z-40 flex flex-col justify-between p-[1.5rem] transition-transform duration-200 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-[2.5rem]">
          {/* Academic Core */}
          <div className="flex flex-col gap-[0.25rem]">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-wider text-[#958da1] px-[1rem] mb-[0.25rem]">
              Academic Core
            </span>
            <nav className="flex flex-col gap-1">
              {navItems.map(({ label, icon, path }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={onClose}
                  className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                >
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
          {/* Preferences */}
          <div className="flex flex-col gap-[0.25rem]">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-wider text-[#958da1] px-[1rem] mb-[0.25rem]">
              Preferences
            </span>
            <nav className="flex flex-col gap-1">
              {prefItems.map(({ label, icon, path }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={onClose}
                  className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                >
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        {/* Term Sprint badge */}
        <div className="p-[1rem] rounded-xl bg-[#1c1f2a] flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Term Sprint</span>
            <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#d2bbff]">Week 8 of 15</span>
          </div>
          <span className="material-symbols-outlined text-[#d2bbff] text-xl">bolt</span>
        </div>
      </aside>
    </>
  )
}
