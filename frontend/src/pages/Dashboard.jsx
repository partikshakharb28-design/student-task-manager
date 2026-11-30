import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'

const TASKS = [
  { id: 1, title: 'Debug peer leader election partition edge-cases', course: 'CS 301', priority: 'Urgent', time: '1.5 hrs left', status: 'inprogress' },
  { id: 2, title: 'Derive symmetric matrix diagonalization step in PSet', course: 'MATH 215', priority: 'High', time: '45 mins left', status: 'inprogress' },
  { id: 3, title: 'Read Nature Biotech 2024 editorial on somatic gene editing', course: 'BIO 110', priority: 'Medium', time: '1.0 hr left', status: 'pending' },
  { id: 4, title: 'Submit peer code review comments on PR #42', course: 'CS 301', priority: 'Medium', time: '30 mins left', status: 'pending' },
  { id: 5, title: 'Review Chapter 7 slides for Distributed RPC calls', course: 'CS 301', priority: 'Done', time: 'Logged 1h 15m', status: 'completed', done: true },
]

const PRIORITY_STYLES = {
  Urgent: 'bg-[#93000a]/40 text-[#ffb4ab]',
  High: 'bg-orange-500/15 text-orange-400',
  Medium: 'bg-amber-500/15 text-amber-300',
  Done: 'bg-emerald-500/15 text-emerald-400',
}

const COURSE_STYLES = {
  'CS 301': 'bg-[#7c3aed]/20 text-[#d2bbff]',
  'MATH 215': 'bg-[#3131c0]/30 text-[#c0c1ff]',
  'BIO 110': 'bg-[#7645e0]/30 text-[#d0bcff]',
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState(TASKS)
  const [filter, setFilter] = useState('all')

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? 'completed' : 'inprogress' } : t))
  }

  const filters = ['all', 'pending', 'inprogress', 'completed']
  const filtered = tasks.filter(t => filter === 'all' || t.status === filter)
  const remaining = tasks.filter(t => !t.done).length

  return (
    <AppShell>
      {/* Welcome Hero */}
      <section className="relative w-full rounded-2xl bg-[#171b26] p-[1.5rem] mb-[1.5rem] overflow-hidden shadow-xl mt-[1.5rem]">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#7c3aed]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-48 -bottom-24 w-80 h-80 bg-[#3131c0]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-[1rem]">
          <div className="flex flex-col gap-1 max-w-2xl">
            <div className="flex items-center gap-[0.25rem]">
              <span className="px-[0.5rem] py-0.5 rounded-full bg-[#d2bbff]/10 text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold tracking-wider uppercase">Active Sprint</span>
              <span className="text-[#958da1] text-[0.8125rem]">•</span>
              <span className="text-[#ccc3d8] font-[Manrope] text-[0.8125rem]">Week 8 of 15</span>
            </div>
            <h1 className="font-[Plus_Jakarta_Sans] text-[2.25rem] font-bold text-[#dfe2f1] tracking-tight mt-1">Welcome back, Partiksha! 👋</h1>
            <p className="font-[Manrope] text-[0.9375rem] text-[#ccc3d8]">
              You have <span className="text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold">3 deadlines</span> approaching this week. Fall Semester 2025 • Computer Science
            </p>
          </div>
          <div className="flex items-center gap-[0.5rem] flex-wrap self-start md:self-auto">
            <div className="flex items-center gap-3 px-[1rem] py-[0.5rem] rounded-xl bg-[#1c1f2a]/80 backdrop-blur-md shadow-inner">
              <div className="relative flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="absolute w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-75" />
              </div>
              <div className="flex flex-col">
                <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Sync Status</span>
                <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Canvas LMS Live</span>
              </div>
            </div>
            <button className="flex items-center gap-2 px-[1rem] py-[0.5rem] rounded-xl bg-[#7c3aed] hover:bg-[#7645e0] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold shadow-[0_0_20px_rgba(124,58,237,0.35)] transition-all">
              <span className="material-symbols-outlined text-lg">bolt</span>
              <span>Start Focus Timer</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem] mb-[1.5rem]">
        {/* Stat 1 */}
        <div className="relative rounded-2xl bg-[#1c1f2a] p-[1rem] shadow-md hover:shadow-xl transition-all flex flex-col justify-between group overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#d2bbff]/10 rounded-full blur-xl group-hover:scale-125 transition-transform" />
          <div className="flex items-center justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Total Active Tasks</span>
            <div className="w-8 h-8 rounded-lg bg-[#262a35] flex items-center justify-center text-[#d2bbff]">
              <span className="material-symbols-outlined text-lg">format_list_bulleted</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[3rem] font-bold text-[#dfe2f1] leading-none">14</span>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d2bbff]/15 text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
              <span className="material-symbols-outlined text-sm">trending_up</span><span>+2 vs last wk</span>
            </div>
          </div>
          <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8] mt-2">Distributed across 4 enrolled modules</p>
        </div>
        {/* Stat 2 */}
        <div className="relative rounded-2xl bg-[#1c1f2a] p-[1rem] shadow-md hover:shadow-xl transition-all flex flex-col justify-between group overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#ffb4ab]/15 rounded-full blur-xl group-hover:scale-125 transition-transform" />
          <div className="flex items-center justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Due Today / 24h</span>
            <div className="w-8 h-8 rounded-lg bg-[#93000a]/40 flex items-center justify-center text-[#ffb4ab]">
              <span className="material-symbols-outlined text-lg">alarm</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[3rem] font-bold text-[#ffb4ab] leading-none">2</span>
            <span className="px-2 py-0.5 rounded-full bg-[#93000a]/60 text-[#ffdad6] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold tracking-wide">Urgent Action</span>
          </div>
          <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8] mt-2">Lab 3 (4h) & Math PSet (Tomorrow)</p>
        </div>
        {/* Stat 3 */}
        <div className="relative rounded-2xl bg-[#1c1f2a] p-[1rem] shadow-md hover:shadow-xl transition-all flex flex-col justify-between group overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:scale-125 transition-transform" />
          <div className="flex items-center justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Completed This Term</span>
            <div className="w-8 h-8 rounded-lg bg-[#262a35] flex items-center justify-center text-emerald-400">
              <span className="material-symbols-outlined text-lg">verified</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-[Plus_Jakarta_Sans] text-[3rem] font-bold text-[#dfe2f1] leading-none">28</span>
              <span className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8] mt-1">tasks finalized</span>
            </div>
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                <path className="text-[#313540]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5" />
                <path className="text-[#7c3aed]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="82, 100" strokeLinecap="round" strokeWidth="3.5" />
              </svg>
              <span className="absolute font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d2bbff]">82%</span>
            </div>
          </div>
          <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8] mt-2">High on-time submission rate</p>
        </div>
        {/* Stat 4 */}
        <div className="relative rounded-2xl bg-[#1c1f2a] p-[1rem] shadow-md hover:shadow-xl transition-all flex flex-col justify-between group overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#d0bcff]/10 rounded-full blur-xl group-hover:scale-125 transition-transform" />
          <div className="flex items-center justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Study Hours Logged</span>
            <div className="w-8 h-8 rounded-lg bg-[#262a35] flex items-center justify-center text-[#d0bcff]">
              <span className="material-symbols-outlined text-lg">timelapse</span>
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-[Plus_Jakarta_Sans] text-[3rem] font-bold text-[#dfe2f1] leading-none">18.5</span>
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d0bcff] bg-[#7645e0]/30 px-2 py-0.5 rounded-full">Goal: 24h</span>
          </div>
          <div className="mt-3 flex items-end gap-1.5 h-6 w-full">
            {[40, 60, 30, 85, 100, 50, 15].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t ${i === 4 ? 'bg-[#d2bbff] shadow-[0_0_8px_rgba(210,187,255,0.4)]' : i === 3 ? 'bg-[#d2bbff]/70' : 'bg-[#313540]'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </section>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1.5rem] items-start">
        {/* Left 8 cols */}
        <div className="lg:col-span-8 flex flex-col gap-[1.5rem]">
          {/* Imminent Deadlines */}
          <div className="rounded-2xl bg-[#1c1f2a] p-[1.5rem] shadow-lg relative overflow-hidden">
            <div className="flex items-center justify-between mb-[1rem]">
              <div className="flex items-center gap-[0.5rem]">
                <span className="material-symbols-outlined text-[#d2bbff] text-xl">timelapse</span>
                <h2 className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1]">Imminent Deadlines</h2>
              </div>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Prioritized by urgency</span>
            </div>
            <div className="flex flex-col gap-[0.5rem]">
              {[
                { course: 'CS 301', title: 'Distributed Systems Lab 3: Raft Consensus', sub: 'Automated tests pass rate: 18/24 passing', due: 'Due in 4h 12m', pct: 75, dueColor: '#93000a', badgeBg: 'bg-[#7c3aed]', barColor: 'bg-[#7c3aed]', textColor: 'text-[#d2bbff]' },
                { course: 'MATH 215', title: 'Linear Algebra Problem Set 5: Eigenvalues & SVD', sub: 'Problems 1-8 written proofs; LaTeX submission', due: 'Tomorrow, 11:59 PM', pct: 40, dueColor: null, badgeBg: 'bg-[#3131c0]', barColor: 'bg-[#3131c0]', textColor: 'text-[#c0c1ff]' },
                { course: 'BIO 110', title: 'Genetics Research Summary: CRISPR-Cas9 Ethics', sub: 'Annotated bibliography & 1,200 word position draft', due: 'Due in 3 days', pct: 20, dueColor: null, badgeBg: 'bg-[#7645e0]', barColor: 'bg-[#7645e0]', textColor: 'text-[#d0bcff]' },
              ].map(({ course, title, sub, due, pct, dueColor, badgeBg, barColor, textColor }) => (
                <div key={title} className="p-[1rem] rounded-xl bg-[#262a35] hover:bg-[#353944] transition-all shadow-[0_0_20px_rgba(124,58,237,0.12)]"
                  onClick={() => navigate('/tasks/1')} style={{ cursor: 'pointer' }}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-start sm:items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-lg ${badgeBg} text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold tracking-wide`}>{course}</span>
                      <div>
                        <h3 className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">{title}</h3>
                        <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">{sub}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <span className={`px-2.5 py-1 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold flex items-center gap-1 ${dueColor ? 'bg-[#93000a] text-[#ffb4ab]' : 'bg-amber-500/15 text-amber-300'}`}>
                        {dueColor && <span className="material-symbols-outlined text-xs">hourglass_top</span>}{due}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-[#0a0e18] overflow-hidden">
                      <div className={`h-full ${barColor} rounded-full`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={`font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold ${textColor}`}>{pct}% Complete</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Focus Tasks */}
          <div className="rounded-2xl bg-[#1c1f2a] p-[1.5rem] shadow-lg flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[0.5rem] mb-[1rem]">
              <div className="flex items-center gap-[0.5rem]">
                <span className="material-symbols-outlined text-[#d2bbff] text-xl">check_box</span>
                <h2 className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1]">Today's Focus Tasks</h2>
                <span className="text-xs bg-[#262a35] text-[#d2bbff] px-2 py-0.5 rounded-full font-bold">{remaining} left</span>
              </div>
              <div className="flex items-center gap-1 bg-[#0a0e18] p-1 rounded-xl">
                {filters.map(f => (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`px-3 py-1 rounded-lg font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold transition-all capitalize ${filter === f ? 'bg-[#7c3aed] text-[#ede0ff] shadow-sm' : 'text-[#958da1] hover:text-[#dfe2f1]'}`}>
                    {f === 'inprogress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {filtered.map(task => (
                <div key={task.id} className={`flex items-center justify-between p-[1rem] rounded-xl transition-all group ${task.done ? 'bg-[#171b26]/50 hover:bg-[#262a35]' : 'bg-[#171b26] hover:bg-[#262a35]'}`}>
                  <div className="flex items-center gap-3.5 min-w-0">
                    <input checked={task.done} onChange={() => toggleTask(task.id)} className="h-5 w-5 rounded cursor-pointer accent-[#7c3aed] bg-[#313540]" type="checkbox" />
                    <div className="flex flex-col min-w-0">
                      <span className={`font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold truncate transition-all ${task.done ? 'line-through opacity-60 text-[#dfe2f1]' : 'text-[#dfe2f1]'}`}>{task.title}</span>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`px-2 py-0.5 rounded font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold ${COURSE_STYLES[task.course] || 'bg-[#262a35] text-[#dfe2f1]'}`}>{task.course}</span>
                        <span className={`px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold ${PRIORITY_STYLES[task.priority]}`}>{task.priority}</span>
                        <span className="font-[Manrope] text-[0.8125rem] text-[#958da1] flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">schedule</span> {task.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                    {task.done
                      ? <span className="material-symbols-outlined text-emerald-400 text-lg">check_circle</span>
                      : <button className="p-1.5 rounded-lg hover:bg-[#313540] text-[#958da1] hover:text-[#dfe2f1]">
                          <span className="material-symbols-outlined text-lg">play_circle</span>
                        </button>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 cols */}
        <div className="lg:col-span-4 flex flex-col gap-[1.5rem]">
          {/* Course Workload */}
          <div className="rounded-2xl bg-[#1c1f2a] p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[0.5rem]">
                <span className="material-symbols-outlined text-[#d2bbff] text-xl">pie_chart</span>
                <h2 className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1]">Course Workload</h2>
              </div>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">14 Total</span>
            </div>
            <div className="flex flex-col gap-[1rem]">
              {[
                { label: 'CS 301: Distributed Systems', pct: 36, color: '#7c3aed', tasks: '5 tasks' },
                { label: 'MATH 215: Linear Algebra', pct: 28, color: '#3131c0', tasks: '4 tasks' },
                { label: 'BIO 110: Molecular Genetics', pct: 21, color: '#7645e0', tasks: '3 tasks' },
                { label: 'ENG 102: Tech Communication', pct: 15, color: '#958da1', tasks: '2 tasks' },
              ].map(({ label, pct, color, tasks }) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                    <span className="text-[#dfe2f1] font-semibold flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} /> {label}
                    </span>
                    <span className="text-[#958da1]">{tasks} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#0a0e18] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-[0.5rem] rounded-xl bg-[#171b26] flex items-center justify-between mt-1">
              <span className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">Recommended focus</span>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d2bbff]">CS 301 High Weight</span>
            </div>
          </div>

          {/* Study Streak */}
          <div className="rounded-2xl bg-[#1c1f2a] p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[0.5rem]">
                <span className="material-symbols-outlined text-amber-400 text-xl">local_fire_department</span>
                <h2 className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1]">Study Streak</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
                </span>
                <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-bold text-amber-400">6-Day Streak</span>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
              {[['M', '3h', 'bg-[#7c3aed]', 'text-[#ede0ff]'], ['T', '4h', 'bg-[#7c3aed]', 'text-[#ede0ff]'], ['W', '2h', 'bg-[#7645e0]', 'text-[#ece1ff]'], ['T', '3.5h', 'bg-[#7c3aed]', 'text-[#ede0ff]'], ['F', '4.5h', 'bg-[#7c3aed]', 'text-[#ede0ff]'], ['S', '1.5h', 'bg-[#d2bbff]', 'text-[#3f008e]'], ['S', '--', 'bg-[#313540] border border-dashed border-[#313540]', 'text-[#958da1]']].map(([day, hrs, bg, tc]) => (
                <div key={day + hrs} className="flex flex-col items-center gap-1.5">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">{day}</span>
                  <div className={`w-full aspect-square rounded-lg ${bg} flex items-center justify-center ${tc} font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold shadow-sm`}>{hrs}</div>
                </div>
              ))}
            </div>
            <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">
              Complete 1 study block tomorrow to secure your weekly <strong className="text-[#dfe2f1]">Consistency Badge</strong>.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl bg-[#1c1f2a] p-[1.5rem] shadow-lg flex flex-col gap-[0.5rem]">
            <h2 className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1]">Academic Quick Actions</h2>
            <div className="flex flex-col gap-2 mt-2">
              {[
                { icon: 'event_available', color: '#d2bbff', bg: 'bg-[#7c3aed]/20 group-hover:bg-[#7c3aed] group-hover:text-[#ede0ff]', title: 'Schedule Study Block', sub: 'Add Pomodoro session' },
                { icon: 'cloud_upload', color: '#c0c1ff', bg: 'bg-[#3131c0]/20 group-hover:bg-[#3131c0] group-hover:text-[#b0b2ff]', title: 'Upload Syllabus', sub: 'Auto-extract dates via AI' },
                { icon: 'calendar_month', color: '#d0bcff', bg: 'bg-[#7645e0]/20 group-hover:bg-[#7645e0] group-hover:text-[#ece1ff]', title: 'Export Schedule', sub: 'Sync with iCal / Google Cal' },
              ].map(({ icon, color, bg, title, sub }) => (
                <button key={title} className="w-full flex items-center justify-between p-[1rem] rounded-xl bg-[#171b26] hover:bg-[#262a35] transition-all text-left group">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center transition-colors`} style={{ color }}>
                      <span className="material-symbols-outlined text-xl">{icon}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">{title}</span>
                      <span className="font-[Manrope] text-[0.8125rem] text-[#958da1]">{sub}</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[#958da1] group-hover:translate-x-1 group-hover:text-[#dfe2f1] transition-all">chevron_right</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
