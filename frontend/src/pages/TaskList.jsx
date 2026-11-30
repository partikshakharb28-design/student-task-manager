import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'

const TASKS = [
  { id: 1, course: 'CS 301', priority: 'Urgent', due: 'Today, 5:00 PM (4h left)', title: 'Distributed Systems Lab 3: Raft Consensus Algorithm', meta: 'GitHub Classroom Submission', weight: 'Weight: 15% Total Grade', subtasks: '4/5 subtasks', pct: 80, section: 'overdue', collaborators: ['ML', 'AK', '+1'] },
  { id: 2, course: 'MATH 215', priority: 'Urgent', due: 'Tonight, 11:59 PM', title: 'Linear Algebra Problem Set 5: Eigenvalues & SVD', meta: 'p-set-5-svd-matrices.pdf', weight: 'Prof. Vasquez Office Hours: 3-5 PM', subtasks: '2/4 subtasks', pct: 50, section: 'overdue', collaborators: [] },
  { id: 3, course: 'BIO 110', priority: 'Medium', due: 'Due Thursday, Oct 24', title: 'Bioinformatics DNA Sequence Alignment Code', meta: 'Needleman-Wunsch Implementation in Python', weight: 'Lab Module 4', subtasks: '0/3 subtasks', pct: 0, section: 'week', collaborators: [] },
  { id: 4, course: 'ENG 102', priority: 'Low', due: 'Due Friday, Oct 25', title: 'Technical Writing: Peer Review Memo', meta: 'Critique partner proposal drafts', weight: 'Rubric #2 Attached', subtasks: '1/2 subtasks', pct: 50, section: 'week', collaborators: [] },
  { id: 5, course: 'CS 301', priority: 'High', due: 'Due Saturday, Oct 26', title: 'CS 301 Midterm Prep: Distributed RPC Review', meta: 'Chapters 3-6 Lecture Slides & Practice Exam', weight: 'Room Baker Hall 104', subtasks: '1/4 subtasks', pct: 25, section: 'week', collaborators: [] },
]

const PRIORITY_BADGE = {
  Urgent: 'bg-[#ffb4ab]/15 text-[#ffb4ab]',
  High: 'bg-[#7c3aed]/40 text-[#d2bbff]',
  Medium: 'bg-[#7645e0]/30 text-[#d0bcff]',
  Low: 'bg-[#313540] text-[#958da1]',
}

const COURSE_BADGE = {
  'CS 301': 'bg-[#3131c0] text-[#b0b2ff]',
  'MATH 215': 'bg-[#313540] text-[#c0c1ff]',
  'BIO 110': 'bg-[#262a35] text-[#ccc3d8]',
  'ENG 102': 'bg-[#262a35] text-[#ccc3d8]',
}

export default function TaskList() {
  const navigate = useNavigate()
  const [view, setView] = useState('list')
  const [checked, setChecked] = useState({})

  const overdue = TASKS.filter(t => t.section === 'overdue')
  const week = TASKS.filter(t => t.section === 'week')

  function TaskRow({ task }) {
    return (
      <div className="group relative flex flex-col md:flex-row md:items-center justify-between gap-[1rem] p-[1rem] rounded-xl bg-[#171b26] hover:bg-[#1c1f2a] transition-all shadow-md">
        {task.section === 'overdue' && <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#ffb4ab] rounded-r-full" />}
        <div className="flex items-start md:items-center gap-[1rem] min-w-0 pl-[0.25rem]">
          <label className="relative flex items-center justify-center cursor-pointer mt-0.5 md:mt-0">
            <input className="peer sr-only" type="checkbox" checked={!!checked[task.id]} onChange={() => setChecked(p => ({ ...p, [task.id]: !p[task.id] }))} />
            <div className="w-5 h-5 rounded bg-[#313540] peer-checked:bg-[#d2bbff] transition-all flex items-center justify-center">
              <span className="material-symbols-outlined text-sm text-[#3f008e] opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
            </div>
          </label>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold ${COURSE_BADGE[task.course]}`}>{task.course}</span>
              <span className={`px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold ${PRIORITY_BADGE[task.priority]}`}>{task.priority}</span>
              <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md ${task.section === 'overdue' ? 'text-[#ffb4ab] bg-[#ffb4ab]/10' : 'text-[#ccc3d8]'}`}>
                <span className="material-symbols-outlined text-xs">{task.section === 'overdue' ? 'timer' : 'calendar_today'}</span>{task.due}
              </span>
            </div>
            <h2 onClick={() => navigate(`/tasks/${task.id}`)} className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1] hover:text-[#d2bbff] transition-colors cursor-pointer truncate">{task.title}</h2>
            <div className="flex items-center gap-[1rem] text-xs text-[#958da1] flex-wrap">
              <span className="flex items-center gap-1 font-[Manrope] text-[0.8125rem]">
                <span className="material-symbols-outlined text-sm text-[#d2bbff]">data_object</span>{task.meta}
              </span>
              <span>•</span>
              <span className="font-mono text-[0.8125rem]">{task.weight}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between md:justify-end gap-[1rem] w-full md:w-auto pt-2 md:pt-0">
          <div className="flex items-center gap-2 bg-[#262a35] px-[0.5rem] py-1 rounded-lg">
            <div className="w-16 h-1.5 rounded-full bg-[#0a0e18] overflow-hidden">
              <div className="h-full bg-[#d2bbff] rounded-full" style={{ width: `${task.pct}%` }} />
            </div>
            <span className="font-mono text-[0.8125rem] text-[#ccc3d8] font-medium">{task.subtasks}</span>
          </div>
          {task.collaborators.length > 0 && (
            <div className="flex items-center -space-x-2">
              {task.collaborators.map((c, i) => (
                <div key={i} className="w-7 h-7 rounded-full bg-[#313540] flex items-center justify-center text-[#d2bbff] text-xs font-bold ring-2 ring-[#171b26]">{c}</div>
              ))}
            </div>
          )}
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#958da1] hover:text-[#dfe2f1] hover:bg-[#262a35] transition-colors" type="button">
              <span className="material-symbols-outlined text-lg">edit_calendar</span>
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#958da1] hover:text-[#dfe2f1] hover:bg-[#262a35] transition-colors" type="button">
              <span className="material-symbols-outlined text-lg">more_vert</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <AppShell>
      {/* Command bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[1rem] py-[1.5rem]">
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-[0.5rem] mb-1">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-widest text-[#d2bbff] flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-[#d2bbff] animate-pulse" />Fall Semester 2024
            </span>
            <span className="text-[#958da1] text-xs">/</span>
            <span className="font-mono text-[0.8125rem] text-[#958da1]">TERM-W08</span>
          </div>
          <div className="flex items-baseline gap-[0.5rem] flex-wrap">
            <h1 className="font-[Plus_Jakarta_Sans] text-[2.25rem] font-bold text-[#dfe2f1] tracking-tight">Academic Tasks & Assignments</h1>
            <span className="font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold px-[0.5rem] py-0.5 rounded-full bg-[#262a35] text-[#d2bbff]">14 Active Tasks</span>
          </div>
        </div>
        <div className="flex items-center gap-[0.5rem] self-start lg:self-center">
          <div className="flex items-center bg-[#0a0e18] p-1 rounded-xl shadow-inner">
            {[['list', 'view_list', 'List View'], ['kanban', 'view_kanban', 'Kanban Board']].map(([v, icon, label]) => (
              <button key={v} onClick={() => setView(v)}
                className={`flex items-center gap-2 px-[1rem] py-1.5 rounded-lg font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold transition-all ${view === v ? 'bg-[#7c3aed] text-[#ede0ff] shadow-[0_0_12px_rgba(124,58,237,0.3)]' : 'text-[#958da1] hover:text-[#dfe2f1] hover:bg-[#262a35]'}`}
                type="button">
                <span className="material-symbols-outlined text-lg">{icon}</span><span>{label}</span>
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-[1rem] py-2 rounded-xl bg-[#262a35] hover:bg-[#353944] text-[#dfe2f1] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]" type="button">
            <span className="material-symbols-outlined text-lg text-[#d2bbff]">auto_awesome</span>
            <span className="hidden sm:inline">AI Breakdown</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-[0.5rem] mb-[1.5rem] p-[1rem] bg-[#171b26] rounded-xl shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-[0.5rem]">
          <div className="lg:col-span-4 relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-[#958da1] text-lg pointer-events-none">search</span>
            <input className="w-full pl-9 pr-3 py-2 bg-[#0a0e18] text-[#dfe2f1] placeholder:text-[#958da1] font-[Manrope] text-[0.8125rem] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-inner" placeholder="Search tasks, deliverables, or keywords..." type="text" />
          </div>
          {[
            { opts: ['All Statuses (39)', 'Pending (6)', 'In Progress (5)', 'Completed (28)'] },
            { opts: ['All Priorities', 'Urgent (> 24h)', 'High Priority', 'Medium', 'Low Priority'], icon: 'flag' },
            { opts: ['All Courses', 'CS 301: Distributed Systems', 'MATH 215: Linear Algebra', 'BIO 110: Bioinformatics', 'ENG 102: Technical Writing'], icon: 'school' },
          ].map(({ opts, icon }, i) => (
            <div key={i} className={`${i === 0 ? 'lg:col-span-3' : i === 1 ? 'lg:col-span-2' : 'lg:col-span-3'} relative`}>
              <select className="w-full appearance-none pl-3 pr-8 py-2 bg-[#0a0e18] text-[#dfe2f1] font-[Manrope] text-[0.8125rem] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-inner cursor-pointer">
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
              <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[#958da1] pointer-events-none text-base">{icon || 'expand_more'}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between flex-wrap gap-2 pt-[0.25rem] text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Quick Filters:</span>
            {['Has Subtasks (8)', 'Group Assignments (3)', 'Exams & Quizzes (2)'].map(f => (
              <button key={f} className="px-2.5 py-0.5 rounded-full bg-[#262a35] text-[#dfe2f1] hover:bg-[#353944] transition-colors" type="button">{f}</button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[#958da1] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">Sort by:</span>
            <select className="appearance-none bg-transparent pr-5 text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold cursor-pointer focus:outline-none">
              <option>Due Date (Earliest first)</option><option>Priority Tier</option><option>Course Identifier</option>
            </select>
          </div>
        </div>
      </div>

      {/* List View */}
      {view === 'list' && (
        <div className="flex flex-col gap-[1.5rem]">
          {/* Overdue section */}
          <section className="flex flex-col gap-[0.5rem]">
            <div className="flex items-center justify-between p-[0.5rem] px-[1rem] rounded-xl bg-[#93000a]/30 shadow-sm">
              <div className="flex items-center gap-[0.5rem]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffb4ab] ring-4 ring-[#ffb4ab]/20 animate-ping" />
                <span className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#ffb4ab] tracking-tight">Overdue & Due Today</span>
                <span className="px-2 py-0.5 rounded-full bg-[#ffb4ab]/20 text-[#ffb4ab] font-mono text-[0.8125rem] font-bold">2 Critical</span>
              </div>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#ffb4ab]/80 uppercase tracking-wider hidden sm:inline">Requires Immediate Focus</span>
            </div>
            {overdue.map(t => <TaskRow key={t.id} task={t} />)}
          </section>

          {/* This week section */}
          <section className="flex flex-col gap-[0.5rem] pt-[0.25rem]">
            <div className="flex items-center justify-between p-[0.5rem] px-[1rem] rounded-xl bg-[#171b26] shadow-sm">
              <div className="flex items-center gap-[0.5rem]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#d0bcff]" />
                <span className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1] tracking-tight">This Week</span>
                <span className="px-2 py-0.5 rounded-full bg-[#262a35] text-[#ccc3d8] font-mono text-[0.8125rem] font-bold">4 Tasks</span>
              </div>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider hidden sm:inline">Oct 21 – Oct 27</span>
            </div>
            {week.map(t => <TaskRow key={t.id} task={t} />)}
          </section>

          {/* Completed */}
          <section className="flex flex-col gap-[0.5rem] pt-[0.25rem]">
            <div className="flex items-center justify-between p-[0.5rem] px-[1rem] rounded-xl bg-[#0a0e18] shadow-sm opacity-80">
              <div className="flex items-center gap-[0.5rem]">
                <span className="material-symbols-outlined text-[#d2bbff] text-base">task_alt</span>
                <span className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#958da1] tracking-tight">Completed Recently</span>
                <span className="px-2 py-0.5 rounded-full bg-[#262a35] text-[#958da1] font-mono text-[0.8125rem]">28 Completed</span>
              </div>
              <button className="text-xs text-[#958da1] hover:text-[#d2bbff] flex items-center gap-1" type="button">
                <span>Show Archive</span><span className="material-symbols-outlined text-sm">unfold_more</span>
              </button>
            </div>
            <div className="group relative flex flex-col md:flex-row md:items-center justify-between gap-[1rem] p-[1rem] rounded-xl bg-[#0a0e18]/60 hover:bg-[#0a0e18] transition-all shadow-inner opacity-75">
              <div className="flex items-start md:items-center gap-[1rem] min-w-0">
                <div className="w-5 h-5 rounded bg-[#d2bbff]/20 flex items-center justify-center text-[#d2bbff] mt-0.5 md:mt-0">
                  <span className="material-symbols-outlined text-sm">check</span>
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold bg-[#262a35] text-[#958da1]">MATH 215</span>
                    <span className="flex items-center gap-1 text-xs text-[#958da1] font-medium">
                      <span className="material-symbols-outlined text-xs">done_all</span>Completed Yesterday at 4:15 PM
                    </span>
                  </div>
                  <h2 className="font-[Plus_Jakarta_Sans] text-[1.125rem] text-[#958da1] line-through font-medium tracking-tight truncate">Calculus Quiz 3: Multivariable Gradient Vectors</h2>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-[1rem] w-full md:w-auto">
                <span className="font-mono text-[0.8125rem] text-[#d2bbff] font-semibold">Grade: 96 / 100</span>
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#958da1] hover:text-[#dfe2f1] hover:bg-[#262a35] transition-colors" type="button">
                  <span className="material-symbols-outlined text-lg">undo</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Kanban View */}
      {view === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1rem]">
          {[
            { title: 'To Do', count: 6, color: '#958da1', tasks: [{ course: 'BIO 110', t: 'DNA Sequence Alignment Code', meta: 'Needleman-Wunsch algorithm setup', due: 'Due Oct 24', sub: '0/3' }, { course: 'ENG 102', t: 'Technical Writing: Peer Review', meta: '', due: 'Due Oct 25', sub: '1/2' }] },
            { title: 'In Progress', count: 5, color: '#d2bbff', tasks: [{ course: 'CS 301', t: 'Distributed Systems Lab 3', meta: '', due: 'Today, 5:00 PM', sub: '4/5', urgent: true }, { course: 'MATH 215', t: 'Eigenvalues & SVD Problem Set', meta: '', due: 'Tonight, 11:59 PM', sub: '2/4', urgent: true }] },
            { title: 'Done (Sprint)', count: 28, color: '#c0c1ff', tasks: [{ course: 'MATH 215', t: 'Calculus Quiz 3', meta: '', due: '', sub: '', score: 'Score: 96%' }] },
          ].map(({ title, count, color, tasks }) => (
            <div key={title} className="flex flex-col gap-[0.5rem] p-[1rem] bg-[#171b26] rounded-xl">
              <div className="flex items-center justify-between pb-[0.25rem]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">{title}</span>
                </div>
                <span className="font-mono text-[0.8125rem] text-[#958da1] bg-[#1c1f2a] px-2 py-0.5 rounded-md">{count}</span>
              </div>
              {tasks.map(({ course, t, meta, due, sub, urgent, score }) => (
                <div key={t} className={`p-[1rem] rounded-xl bg-[#1c1f2a] flex flex-col gap-2 shadow-sm ${urgent ? 'ring-1 ring-[#d2bbff]/30' : ''} ${score ? 'opacity-60' : ''}`}>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold bg-[#262a35] text-[#ccc3d8]">{course}</span>
                    {urgent && <span className="px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold bg-[#ffb4ab]/15 text-[#ffb4ab]">Urgent</span>}
                  </div>
                  <h3 className={`font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-sm ${score ? 'text-[#958da1] line-through' : 'text-[#dfe2f1]'}`}>{t}</h3>
                  {meta && <p className="font-[Manrope] text-[0.8125rem] text-[#958da1] text-xs line-clamp-2">{meta}</p>}
                  {score
                    ? <div className="flex items-center justify-between pt-1 text-xs text-[#d2bbff] font-semibold">
                        <span>{score}</span><span className="material-symbols-outlined text-sm">task_alt</span>
                      </div>
                    : <div className="flex items-center justify-between pt-2 text-xs text-[#958da1]">
                        <span className={urgent ? 'text-[#ffb4ab] font-medium' : ''}>{due}</span><span className="font-mono">{sub}</span>
                      </div>
                  }
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Floating batch action bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-10 z-40 flex items-center gap-[0.5rem] p-2 px-[1rem] rounded-2xl bg-[#262a35]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-2 pr-[0.5rem]">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#dfe2f1]">
            <input className="rounded bg-[#0a0e18] text-[#d2bbff] focus:ring-0" type="checkbox" />
            <span>Select All</span>
          </label>
          <span className="text-[#958da1] text-xs">|</span>
          <span className="font-mono text-[#d2bbff] text-xs">2 Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7c3aed] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold shadow-[0_0_12px_rgba(124,58,237,0.35)] hover:shadow-[0_0_18px_rgba(124,58,237,0.5)] transition-all" type="button">
            <span className="material-symbols-outlined text-base">check_circle</span><span>Mark Completed</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1f2a] hover:bg-[#353944] text-[#dfe2f1] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold transition-colors" type="button">
            <span className="material-symbols-outlined text-base text-[#d0bcff]">priority_high</span>
            <span className="hidden sm:inline">Priority</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1f2a] hover:bg-[#93000a] text-[#ffb4ab] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold transition-colors" type="button">
            <span className="material-symbols-outlined text-base">delete</span>
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>
    </AppShell>
  )
}
