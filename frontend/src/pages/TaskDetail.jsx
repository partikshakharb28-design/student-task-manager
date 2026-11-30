import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'

const INITIAL_SUBTASKS = [
  { id: 1, label: 'Part 1A: Setup Raft state struct and timer loops', meta: 'Completed yesterday', done: true },
  { id: 2, label: 'Part 1B: Implement RequestVote RPC and candidate elections', meta: 'Completed yesterday', done: true },
  { id: 3, label: 'Part 2A: Implement AppendEntries RPC and heartbeat ticker', meta: 'Completed today, 9:15 AM', done: true },
  { id: 4, label: 'Part 2B: Run election safety tests (20 runs passed)', meta: 'Completed today, 11:30 AM', done: true },
  { id: 5, label: 'Part 3: Test network partition recovery & leader re-election', meta: 'Failing on partition healing condition', activeSprint: true, done: false },
]

const PROF_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAvcoHbUdKT6JVY0j1-t4_YjOhiYoZ5mAWtkP8AliYPW8U0rJX5F8E4qtniY6L_B8_NI5Hmu0DL7zmIMWungymnujoFELu1S2kTPsZB1EYwvKn7DtX72okDk9CIa1dZ3cQoG0PH4d4JNf4WGAjsQDKS9PJM6sJWBrkN7PIqsLulTEeE7754gVinSKB7YcZxOYxtxJZqXbL659adAVsZcf3GwhNL5056SUMZITqWMYo'
const PEER_1_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA_91YKVBgdiGsbdOZDZU2P3AZZposvaBFjVxTApg7a8wEJXLQhzzKGBDUOTknOWoyznN24PKbhFBOb_cUVqQiGU8hfGYvdN850Msx8ha5l8R0Iv7ljYVUlg-3ePvFDMKTt8BJlclU6JZV5AF8BCADerpPxpD5UOTsw3B7xiu-jWd-h42n-Nq3Kx3xWPLl-kaRflOEdKjNOad50Xp5py3B8KFRCfbJkda8K6InH7EY'
const PEER_2_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBZ_O5lPfDY34az2GfZoczEDlYo5bTWhabUG7MtJYXSqqPNiJGZdNifbnA1ZjqS0iF-VwNXp7v6YNNxg2JsOSySZOvl3hQnhtVlcovcYPhehcAdneY3ZdQI2g8xEwgJAdBp-kHgkp5_vFsdGMaVTMnKFvDv_HZe0FBpnZDnVocpAD09XHD2XER6O9d8TSRE0ChA84FNc8A32UuThCZi3MioWOTxk5eIfLwFpxx9mT4'

export default function TaskDetail() {
  const navigate = useNavigate()
  const [isDone, setIsDone] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 27 * 60 + 7)
  const [subtasks, setSubtasks] = useState(INITIAL_SUBTASKS)
  const [addingSubtask, setAddingSubtask] = useState(false)
  const [newSubtask, setNewSubtask] = useState('')
  const [pomodoroSec, setPomodoroSec] = useState(25 * 60)
  const [pomodoroRunning, setPomodoroRunning] = useState(false)
  const [pomodoroStartedOnce, setPomodoroStartedOnce] = useState(false)
  const [pinged, setPinged] = useState(false)

  // Live deadline countdown
  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  // Pomodoro timer
  useEffect(() => {
    if (!pomodoroRunning) return
    const id = setInterval(() => {
      setPomodoroSec((s) => {
        if (s <= 1) {
          setPomodoroRunning(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [pomodoroRunning])

  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0')
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')
  const s = String(secondsLeft % 60).padStart(2, '0')

  const pomMin = String(Math.floor(pomodoroSec / 60)).padStart(2, '0')
  const pomSec = String(pomodoroSec % 60).padStart(2, '0')

  const completedCount = subtasks.filter((st) => st.done).length
  const pct = subtasks.length ? Math.round((completedCount / subtasks.length) * 100) : 0

  function toggleSubtask(id) {
    setSubtasks((prev) => prev.map((st) => (st.id === id ? { ...st, done: !st.done } : st)))
  }

  function handleAddSubtask(e) {
    e.preventDefault()
    const trimmed = newSubtask.trim()
    if (!trimmed) return
    setSubtasks((prev) => [...prev, { id: Date.now(), label: trimmed, meta: 'Added just now', done: false }])
    setNewSubtask('')
    setAddingSubtask(false)
  }

  function handlePomodoroClick() {
    if (pomodoroSec === 0) {
      setPomodoroSec(25 * 60)
    }
    setPomodoroStartedOnce(true)
    setPomodoroRunning((r) => !r)
  }

  const pomodoroBadge =
    pomodoroSec === 0
      ? 'Done'
      : pomodoroRunning
      ? 'Active Sprint'
      : pomodoroStartedOnce
      ? 'Paused'
      : 'Ready'

  const pomodoroBtnText =
    pomodoroSec === 0
      ? 'Completed (Take 5m)'
      : pomodoroRunning
      ? 'Pause Focus Block'
      : pomodoroStartedOnce
      ? 'Resume Focus Block'
      : 'Start 25m Focus Block'

  return (
    <AppShell>
      <div className="flex flex-col w-full pb-[2rem] pt-[1rem]">
        {/* Breadcrumbs & Meta Nav */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-[0.5rem] mb-[0.5rem] text-[#ccc3d8] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold">
          <div className="flex items-center gap-[0.25rem]">
            <Link className="hover:text-[#d2bbff] transition-colors flex items-center gap-1" to="/tasks">
              <span className="material-symbols-outlined text-base">checklist</span>
              <span>Tasks</span>
            </Link>
            <span className="text-[#958da1] select-none">/</span>
            <span className="text-[#ccc3d8] hover:text-[#dfe2f1] transition-colors cursor-pointer">CS 301</span>
            <span className="text-[#958da1] select-none">/</span>
            <span className="text-[#d2bbff] font-semibold">Lab 3: Raft Consensus</span>
          </div>
          <div className="flex items-center gap-[0.5rem] text-[#958da1] font-mono text-[0.8125rem]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              SYNCED CANVAS LMS
            </span>
            <span>•</span>
            <span>ASSIGNMENT_ID #8942-DS</span>
          </div>
        </div>

        {/* Main Title Bar Banner */}
        <div className="relative bg-[#1c1f2a] rounded-xl p-[1.5rem] mb-[1.5rem] shadow-xl overflow-hidden">
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-[#7c3aed]/10 blur-3xl pointer-events-none" />
          <div className="relative flex flex-col xl:flex-row xl:items-start justify-between gap-[1.5rem]">
            <div className="flex-1 flex flex-col gap-[1rem]">
              <div className="flex flex-wrap items-center gap-[0.25rem]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3131c0]/40 text-[#b0b2ff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d2bbff] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d2bbff]" />
                  </span>
                  {isDone ? 'Completed' : 'In Progress'}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#93000a]/40 text-[#ffb4ab] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                  <span className="material-symbols-outlined text-xs">local_fire_department</span>
                  Urgent Priority
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#262a35] text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                  <span className="material-symbols-outlined text-xs">hub</span>
                  CS 301 — Distributed Systems
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0a0e18] text-[#ccc3d8] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                  <span className="material-symbols-outlined text-xs text-[#d2bbff]">analytics</span>
                  Grade Weight: 20%
                </span>
              </div>
              <h1 className="font-[Plus_Jakarta_Sans] text-[2.25rem] font-bold text-[#dfe2f1] tracking-tight leading-tight">
                Lab 3: Raft Consensus Algorithm Implementation
              </h1>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-[0.25rem] self-start shrink-0">
              <button
                onClick={() => setIsDone((d) => !d)}
                className={`flex items-center gap-[0.25rem] px-[1rem] py-[0.25rem] rounded-lg transition-all font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold shadow-sm ${
                  isDone
                    ? 'bg-emerald-500 text-[#3f008e]'
                    : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-lg leading-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
                <span>{isDone ? 'Completed!' : 'Mark Completed'}</span>
              </button>
              <button
                onClick={() => navigate('/tasks/new')}
                className="flex items-center gap-[0.25rem] px-[1rem] py-[0.25rem] rounded-lg bg-[#262a35] hover:bg-[#353944] text-[#dfe2f1] transition-colors font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold shadow-sm"
                type="button"
              >
                <span className="material-symbols-outlined text-lg leading-none">edit</span>
                <span>Edit Task</span>
              </button>
              <button
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#262a35] hover:bg-[#353944] text-[#ccc3d8] hover:text-[#dfe2f1] transition-colors shadow-sm"
                title="Share with Study Group"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">group_add</span>
              </button>
              <button
                onClick={() => navigate('/tasks')}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#262a35] hover:bg-[#93000a]/50 text-[#ffb4ab] hover:text-[#ffdad6] transition-colors shadow-sm"
                title="Delete Task"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">delete</span>
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1.5rem] items-start">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-[1.5rem]">
            {/* 1. Countdown Widget */}
            <div className="relative bg-[#171b26] rounded-xl p-[1.5rem] shadow-lg overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-[1.5rem]">
              <div className="flex flex-col gap-[0.25rem]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#ffb4ab] text-xl animate-pulse">timer</span>
                  <span className="font-[Plus_Jakarta_Sans] text-[0.75rem] uppercase tracking-wider text-[#ffb4ab] font-bold">
                    Hard Submission Deadline
                  </span>
                </div>
                <div className="flex items-baseline gap-[0.5rem]">
                  <div className="font-mono text-[3rem] font-bold tracking-tight text-[#dfe2f1]">
                    {h}
                    <span className="text-[#d2bbff]">:</span>
                    {m}
                    <span className="text-[#d2bbff]">:</span>
                    {s}
                  </div>
                  <span className="text-[#ccc3d8] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">remains</span>
                </div>
                <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">Due today at 5:00 PM EST (Nov 14, 2024)</p>
              </div>
              <div className="md:max-w-xs flex flex-col gap-[0.25rem] bg-[#0a0e18] p-[1rem] rounded-lg">
                <div className="flex items-center gap-1.5 text-[#ffb4ab] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                  <span className="material-symbols-outlined text-base">warning</span>
                  <span>Policy Advisory</span>
                </div>
                <p className="font-[Manrope] text-[0.8125rem] text-[#958da1] leading-snug">
                  Late submissions penalized <strong className="text-[#dfe2f1]">10% per 24 hours</strong>. Auto-grader locks permanently after 48h.
                </p>
              </div>
            </div>

            {/* 2. Task Overview & Rubric Notes */}
            <div className="bg-[#171b26] rounded-xl p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.25rem]">
                  <span className="material-symbols-outlined text-[#d2bbff] text-xl">description</span>
                  <h2 className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">Task Overview & Rubric Notes</h2>
                </div>
                <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">
                  Stanford Raft Spec v4
                </span>
              </div>
              <div className="bg-[#1c1f2a] p-[1rem] rounded-lg text-[#ccc3d8] font-[Manrope] text-[0.9375rem] leading-relaxed flex flex-col gap-[0.5rem]">
                <p>
                  Implement a complete leader election and log replication consensus engine conforming to the original Ongaro & Ousterhout Raft paper specification. The module must reliably maintain state across arbitrary asynchronous network drops.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[0.5rem] mt-[0.25rem]">
                  {[
                    ['Test Suite A', 'Leader Failover < 500ms'],
                    ['Test Suite B', 'Split-brain Prevention'],
                    ['Test Suite C', 'Log Compaction Snapshot'],
                  ].map(([suite, desc]) => (
                    <div key={suite} className="bg-[#262a35]/60 p-[0.25rem] px-[0.5rem] rounded text-left">
                      <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d2bbff] block">{suite}</span>
                      <span className="font-[Manrope] text-[0.8125rem] text-[#dfe2f1]">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-[1rem] p-[1rem] rounded-lg bg-[#262a35]">
                <span className="material-symbols-outlined text-[#d0bcff] text-2xl shrink-0 mt-0.5">terminal</span>
                <div className="flex flex-col gap-[0.25rem]">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Submission Protocol</span>
                  <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">
                    Submit zipped repository via university <strong className="text-[#d2bbff] font-semibold">Gradescope (Autograder v2)</strong> by 5:00 PM. Confirm that{' '}
                    <code className="font-mono text-[0.8125rem] text-[#ede0ff] bg-[#7c3aed]/30 px-1 py-0.5 rounded">
                      go test -race -run 3A/3B
                    </code>{' '}
                    passes cleanly without race conditions.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Subtasks & Milestones */}
            <div className="bg-[#171b26] rounded-xl p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[0.25rem]">
                <div className="flex items-center gap-[0.25rem]">
                  <span className="material-symbols-outlined text-[#d2bbff] text-xl">fact_check</span>
                  <h2 className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">Subtasks & Milestones</h2>
                </div>
                <div className="flex items-center gap-[0.5rem]">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">
                    {completedCount} of {subtasks.length} completed
                  </span>
                  <span className="font-mono text-[0.8125rem] px-2 py-0.5 rounded bg-[#7c3aed] text-[#ede0ff] font-bold">
                    {pct}%
                  </span>
                </div>
              </div>

              <div className="w-full bg-[#313540] h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#d2bbff] to-[#7c3aed] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="flex flex-col gap-[0.25rem] mt-[0.25rem]">
                {subtasks.map((st) => (
                  <label
                    key={st.id}
                    className={`group flex items-start gap-[1rem] p-[0.5rem] rounded-lg hover:bg-[#1c1f2a] transition-colors cursor-pointer select-none ${
                      !st.done && st.activeSprint ? 'bg-[#1c1f2a]/60' : ''
                    }`}
                  >
                    <input
                      checked={st.done}
                      onChange={() => toggleSubtask(st.id)}
                      className="mt-1 w-4 h-4 rounded bg-[#313540] accent-[#7c3aed] cursor-pointer"
                      type="checkbox"
                    />
                    <div className="flex-1 flex flex-col">
                      <span
                        className={`font-[Manrope] text-[0.9375rem] ${
                          st.done ? 'text-[#958da1] line-through' : 'text-[#dfe2f1] font-medium'
                        }`}
                      >
                        {st.label}
                      </span>
                      {st.activeSprint && !st.done ? (
                        <div className="flex items-center gap-[0.25rem] mt-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-[#7c3aed]/20 text-[#d2bbff] font-semibold">
                            Active Sprint
                          </span>
                          <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">{st.meta}</span>
                        </div>
                      ) : (
                        <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-emerald-400">
                          {st.done ? st.meta : 'Pending'}
                        </span>
                      )}
                    </div>
                    <span className="material-symbols-outlined text-[#958da1] group-hover:text-[#dfe2f1] text-lg">drag_indicator</span>
                  </label>
                ))}
              </div>

              {addingSubtask ? (
                <form onSubmit={handleAddSubtask} className="flex items-center gap-2 mt-1">
                  <input
                    autoFocus
                    value={newSubtask}
                    onChange={(e) => setNewSubtask(e.target.value)}
                    placeholder="Enter custom milestone..."
                    className="flex-1 px-3 py-2 rounded-lg bg-[#0a0e18] text-[#dfe2f1] placeholder:text-[#958da1] font-[Manrope] text-[0.8125rem] focus:outline-none focus:ring-1 focus:ring-[#d2bbff]"
                  />
                  <button type="submit" className="px-3 py-2 rounded-lg bg-[#7c3aed] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold">
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddingSubtask(false)}
                    className="px-3 py-2 rounded-lg bg-[#262a35] text-[#ccc3d8] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold"
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingSubtask(true)}
                  className="flex items-center gap-[0.25rem] text-[#d2bbff] hover:text-[#e9ddff] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold transition-colors mt-[0.25rem] self-start"
                >
                  <span className="material-symbols-outlined text-base">add</span>
                  <span>Add Custom Subtask</span>
                </button>
              )}
            </div>

            {/* 4. Attached Resources */}
            <div className="bg-[#171b26] rounded-xl p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.25rem]">
                  <span className="material-symbols-outlined text-[#d2bbff] text-xl">folder_shared</span>
                  <h2 className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">
                    Attached Resources & Course Materials
                  </h2>
                </div>
                <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">3 items attached</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-[0.5rem]">
                {[
                  { icon: 'picture_as_pdf', iconColor: 'text-[#ffb4ab]', title: 'Raft Extended Paper', sub: 'PDF • 18 Pages • Ongaro' },
                  { icon: 'code_blocks', iconColor: 'text-[#d0bcff]', title: 'Course Git Starter Repo', sub: 'github.com/cs301/lab3' },
                  { icon: 'video_camera_front', iconColor: 'text-[#c0c1ff]', title: 'Office Hours Zoom Link', sub: 'TAs: Lin & Vance' },
                ].map((r) => (
                  <a
                    key={r.title}
                    className="group p-[1rem] rounded-lg bg-[#1c1f2a] hover:bg-[#262a35] transition-all flex flex-col justify-between gap-[0.5rem]"
                    href="#resource"
                    onClick={(e) => e.preventDefault()}
                  >
                    <div className="flex items-start justify-between">
                      <span className={`material-symbols-outlined text-2xl ${r.iconColor}`}>{r.icon}</span>
                      <span className="material-symbols-outlined text-[#958da1] group-hover:text-[#dfe2f1] text-lg">open_in_new</span>
                    </div>
                    <div>
                      <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] group-hover:text-[#d2bbff] transition-colors block line-clamp-1">
                        {r.title}
                      </span>
                      <span className="font-[Manrope] text-[0.8125rem] text-[#958da1]">{r.sub}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-[1.5rem]">
            {/* 1. Academic Details Card */}
            <div className="bg-[#171b26] rounded-xl p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
              <div className="flex items-center gap-[0.25rem]">
                <span className="material-symbols-outlined text-[#d2bbff] text-xl">school</span>
                <h2 className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">Academic Details</h2>
              </div>

              <div className="flex items-center gap-[1rem] p-[0.5rem] rounded-lg bg-[#1c1f2a]">
                <img className="w-12 h-12 rounded-full object-cover" alt="Prof. David K. Miller" src={PROF_AVATAR} />
                <div className="flex flex-col min-w-0">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] truncate">Prof. David K. Miller</span>
                  <span className="font-[Manrope] text-[0.8125rem] text-[#958da1] truncate">Systems Architecture Group</span>
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d2bbff] mt-0.5">OH: Tuesdays 2:00 - 4:00 PM</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-[0.5rem]">
                <div className="bg-[#1c1f2a] p-[0.5rem] rounded-lg flex flex-col">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Estimated Time</span>
                  <span className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1] mt-1">12.0h</span>
                  <span className="font-[Manrope] text-[0.8125rem] text-[#958da1] mt-0.5">Budgeted</span>
                </div>
                <div className="bg-[#1c1f2a] p-[0.5rem] rounded-lg flex flex-col">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider">Time Logged</span>
                  <span className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#d2bbff] mt-1">9.5h</span>
                  <span className="font-[Manrope] text-[0.8125rem] text-emerald-400 mt-0.5">79% invested</span>
                </div>
              </div>

              {/* Pomodoro / Focus Timer */}
              <div className="p-[1rem] rounded-xl bg-gradient-to-br from-[#1c1f2a] via-[#1c1f2a] to-[#262a35] flex flex-col gap-[0.5rem] shadow-md">
                <div className="flex items-center justify-between">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold text-[#ccc3d8] flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base text-[#d2bbff]">timelapse</span>
                    Deep Focus Session
                  </span>
                  <span
                    className={`font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold px-2 py-0.5 rounded ${
                      pomodoroRunning ? 'bg-[#7c3aed] text-[#ede0ff]' : 'bg-[#0a0e18] text-[#958da1]'
                    }`}
                  >
                    {pomodoroBadge}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[3rem] font-bold tracking-tight text-[#dfe2f1] leading-none py-1">
                    {pomMin}:{pomSec}
                  </span>
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Sprint Block</span>
                </div>
                <button
                  onClick={handlePomodoroClick}
                  className="w-full flex items-center justify-center gap-[0.25rem] py-[0.25rem] px-[1rem] rounded-lg bg-[#7c3aed] text-[#ede0ff] hover:bg-[#7645e0] transition-all font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold shadow-[0_0_16px_rgba(124,58,237,0.35)]"
                  type="button"
                >
                  <span className="material-symbols-outlined text-base">{pomodoroRunning ? 'pause' : 'play_arrow'}</span>
                  <span>{pomodoroBtnText}</span>
                </button>
              </div>
            </div>

            {/* 2. Activity & Audit Trail */}
            <div className="bg-[#171b26] rounded-xl p-[1.5rem] shadow-lg flex flex-col gap-[1rem]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[0.25rem]">
                  <span className="material-symbols-outlined text-[#d2bbff] text-xl">history</span>
                  <h2 className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">Activity & Audit Trail</h2>
                </div>
                <span className="material-symbols-outlined text-[#958da1] text-lg cursor-pointer hover:text-[#dfe2f1]">refresh</span>
              </div>

              <div className="relative flex flex-col gap-[1rem] pl-4">
                <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-[#313540]" />
                {[
                  { dot: 'bg-emerald-400', title: 'Subtask Part 2B checked off', meta: 'Today, 11:30 AM • Local Workstation', muted: false },
                  { dot: 'bg-[#d2bbff]', title: "Status moved to 'In Progress'", meta: 'Yesterday, 4:15 PM • Partiksha Lin', muted: false },
                  { dot: 'bg-[#313540]', title: 'Task imported from Canvas LMS', meta: '4 days ago, Oct 10 • Automatic Webhook', muted: false },
                  { dot: 'bg-[#313540]', title: 'Syllabus item created', meta: 'Sep 01 • Registrar Sync', muted: true },
                ].map((item) => (
                  <div key={item.title} className="relative flex items-start gap-[0.5rem]">
                    <div className={`w-3.5 h-3.5 rounded-full ${item.dot} -ml-[7px] mt-1 ring-4 ring-[#171b26] shrink-0`} />
                    <div className="flex flex-col min-w-0">
                      <span className={`font-[Manrope] text-[0.9375rem] leading-tight ${item.muted ? 'text-[#958da1]' : 'text-[#dfe2f1] font-medium'}`}>
                        {item.title}
                      </span>
                      <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] mt-0.5">{item.meta}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="w-full text-center py-[0.25rem] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] hover:text-[#dfe2f1] transition-colors mt-[0.25rem]"
                type="button"
              >
                View full git & submission log
              </button>
            </div>

            {/* 3. Peer Study Buddies */}
            <div className="bg-[#171b26] rounded-xl p-[1rem] shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-[0.5rem]">
                <div className="flex -space-x-2">
                  <img className="w-7 h-7 rounded-full object-cover ring-2 ring-[#171b26]" alt="Alex Chen" src={PEER_1_AVATAR} />
                  <img className="w-7 h-7 rounded-full object-cover ring-2 ring-[#171b26]" alt="Sarah Miller" src={PEER_2_AVATAR} />
                </div>
                <div className="flex flex-col">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#dfe2f1]">Lab Study Pod</span>
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">2 peers also active</span>
                </div>
              </div>
              <button
                onClick={() => setPinged(true)}
                className="px-[0.5rem] py-1 rounded bg-[#262a35] hover:bg-[#353944] text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold transition-colors"
                type="button"
              >
                {pinged ? 'Pod Pinged ✓' : 'Ping Pod'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
