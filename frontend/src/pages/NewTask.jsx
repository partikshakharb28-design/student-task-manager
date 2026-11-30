import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'

const COURSES = [
  { code: 'CS 301', name: 'Distributed Systems', dotColor: '#d2bbff', badgeBg: 'bg-[#7c3aed] text-[#ede0ff]' },
  { code: 'MATH 215', name: 'Linear Algebra & Vector Spaces', dotColor: '#c0c1ff', badgeBg: 'bg-[#3131c0] text-[#b0b2ff]' },
  { code: 'BIO 110', name: 'Molecular & Cellular Dynamics', dotColor: '#d0bcff', badgeBg: 'bg-[#7645e0] text-[#ece1ff]' },
]

const CATEGORIES = [
  { label: 'Assignment / Homework', icon: 'assignment' },
  { label: 'Exam / Quiz', icon: 'quiz' },
  { label: 'Lab Report', icon: 'science' },
  { label: 'Project Milestone', icon: 'flag' },
  { label: 'Reading', icon: 'menu_book' },
]

const PRIORITIES = [
  { label: 'Low', dotClass: 'bg-[#c0c1ff]' },
  { label: 'Medium', dotClass: 'bg-amber-400' },
  { label: 'High', dotClass: 'bg-orange-400' },
  { label: 'Urgent', dotClass: 'bg-[#ffb4ab] animate-ping', urgent: true },
]

const PRESETS = [
  { label: 'Tonight', date: 'Oct 24, 2025', time: '11:59 PM' },
  { label: 'Tomorrow', date: 'Oct 25, 2025', time: '11:59 PM' },
  { label: 'This Weekend', date: 'Oct 26, 2025', time: '8:00 PM' },
  { label: 'Next Week', date: 'Oct 28, 2025', time: '11:59 PM' },
]

const INITIAL_SUBTASKS = [
  { id: 1, text: 'Review lecture slides 8-12 on Raft protocol', done: true },
  { id: 2, text: 'Implement heartbeat timer and leader election', done: false },
  { id: 3, text: 'Pass all automated test cases in test_raft.go', done: false },
]

export default function NewTask() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0])
  const [courseOpen, setCourseOpen] = useState(true)
  const [category, setCategory] = useState('Assignment / Homework')
  const [dueDate, setDueDate] = useState('Oct 28, 2025')
  const [dueTime, setDueTime] = useState('11:59 PM')
  const [activePreset, setActivePreset] = useState('Next Week')
  const [priority, setPriority] = useState('Urgent')
  const [estHours, setEstHours] = useState('4.5')
  const [gradeWeight, setGradeWeight] = useState('15')
  const [subtasks, setSubtasks] = useState(INITIAL_SUBTASKS)
  const [newSubtaskText, setNewSubtaskText] = useState('')
  const [addingSubtask, setAddingSubtask] = useState(false)
  const [notes, setNotes] = useState(
    'Professor Miller stressed zero network partition latency assumptions. Submit as tar.gz containing raft.go and test logs.'
  )

  const doneCount = subtasks.filter((s) => s.done).length

  function toggleSubtask(id) {
    setSubtasks((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)))
  }

  function deleteSubtask(id) {
    setSubtasks((prev) => prev.filter((s) => s.id !== id))
  }

  function handleAddSubtask(e) {
    e.preventDefault()
    const trimmed = newSubtaskText.trim()
    if (!trimmed) return
    setSubtasks((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }])
    setNewSubtaskText('')
    setAddingSubtask(false)
  }

  function applyPreset(preset) {
    setActivePreset(preset.label)
    setDueDate(preset.date)
    setDueTime(preset.time)
  }

  function handleCreate() {
    navigate('/tasks')
  }

  return (
    <AppShell>
      <div className="flex flex-col w-full relative pb-16 pt-[1.5rem]">
        {/* Contextual Simulated Background Dashboard */}
        <div className="w-full grid grid-cols-12 gap-[1.5rem] opacity-20 pointer-events-none select-none filter blur-[2px]">
          <div className="col-span-12 lg:col-span-8 grid grid-cols-3 gap-[1.5rem]">
            <div className="p-[1.5rem] rounded-xl bg-[#171b26] shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-wider text-[#958da1]">Sprint Velocity</span>
                <span className="material-symbols-outlined text-[#d2bbff] text-xl">bolt</span>
              </div>
              <div className="mt-[1rem]">
                <span className="font-[Plus_Jakarta_Sans] text-[2.25rem] text-[#dfe2f1] font-bold">18/24</span>
                <span className="font-[Manrope] text-[0.8125rem] text-[#958da1] ml-2">Tasks Done</span>
              </div>
              <div className="w-full bg-[#313540] h-1.5 rounded-full mt-[1rem] overflow-hidden">
                <div className="bg-[#d2bbff] h-full w-3/4 rounded-full" />
              </div>
            </div>

            <div className="p-[1.5rem] rounded-xl bg-[#171b26] shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-wider text-[#958da1]">Study Target</span>
                <span className="material-symbols-outlined text-[#c0c1ff] text-xl">timer</span>
              </div>
              <div className="mt-[1rem]">
                <span className="font-[Plus_Jakarta_Sans] text-[2.25rem] text-[#dfe2f1] font-bold">32.4</span>
                <span className="font-[Manrope] text-[0.8125rem] text-[#958da1] ml-2">hrs logged</span>
              </div>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d2bbff]">+4.2 hrs from last sprint</span>
            </div>

            <div className="p-[1.5rem] rounded-xl bg-[#171b26] shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-wider text-[#958da1]">Deadlines</span>
                <span className="material-symbols-outlined text-[#ffb4ab] text-xl">warning</span>
              </div>
              <div className="mt-[1rem]">
                <span className="font-[Plus_Jakarta_Sans] text-[2.25rem] text-[#ffb4ab] font-bold">3 Due</span>
                <span className="font-[Manrope] text-[0.8125rem] text-[#958da1] ml-2">within 48h</span>
              </div>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Distributed Systems final priority</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 rounded-xl bg-[#171b26] p-[1.5rem] flex flex-col justify-between">
            <div className="flex items-center gap-[0.5rem]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d2bbff] animate-pulse" />
              <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Active Session: Neural NLP</span>
            </div>
            <div className="py-[1rem]">
              <p className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">
                Reviewing attention mechanisms and multi-head self-attention mathematical formulation.
              </p>
            </div>
            <div className="flex items-center justify-between text-[#958da1] font-mono text-[0.8125rem]">
              <span>01:42:19 ELAPSED</span>
              <span>CS 301</span>
            </div>
          </div>

          <div className="col-span-12 rounded-xl bg-[#171b26] p-[1.5rem] flex flex-col gap-[1rem]">
            <div className="flex items-center justify-between">
              <span className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1]">Immediate Workload</span>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Term 2025.2</span>
            </div>
            <div className="h-10 bg-[#1c1f2a] rounded-lg w-full" />
            <div className="h-10 bg-[#1c1f2a] rounded-lg w-full" />
            <div className="h-10 bg-[#1c1f2a] rounded-lg w-full" />
          </div>
        </div>

        {/* Focused Modal Backdrop & Dialog Container */}
        <div className="fixed inset-0 top-16 left-0 md:left-64 z-50 flex items-center justify-center p-[1.5rem] bg-[#0a0e18]/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-[#171b26]/95 backdrop-blur-2xl rounded-xl shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85),0_0_32px_rgba(124,58,237,0.18)] my-auto flex flex-col max-h-[calc(100vh-6rem)] overflow-hidden transition-all duration-300">
            {/* Top Accent Line */}
            <div className="w-full h-1 bg-gradient-to-r from-[#7c3aed] via-[#d2bbff] to-[#c0c1ff]" />

            {/* Modal Header */}
            <div className="px-[2.5rem] py-[1.5rem] flex items-center justify-between bg-[#171b26]">
              <div className="flex items-center gap-[1rem]">
                <div className="w-10 h-10 rounded-lg bg-[#262a35] flex items-center justify-center text-[#d2bbff] shadow-inner">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-[0.25rem]">
                    <h2 className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-semibold text-[#dfe2f1] tracking-tight">Create Academic Task</h2>
                    <span className="material-symbols-outlined text-[#d2bbff] text-base">add_circle</span>
                  </div>
                  <span className="font-[Manrope] text-[0.8125rem] text-[#958da1]">
                    Configure syllabus deliverables, estimation units, and milestones
                  </span>
                </div>
              </div>
              <button
                onClick={() => navigate('/tasks')}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#262a35] hover:bg-[#353944] text-[#ccc3d8] hover:text-[#dfe2f1] transition-colors cursor-pointer group"
                type="button"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined text-xl group-hover:rotate-90 transition-transform duration-200">close</span>
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="p-[2.5rem] overflow-y-auto flex flex-col gap-[1.5rem] bg-[#171b26]/50">
              {/* Field 1: Task Title */}
              <div className="flex flex-col gap-[0.25rem]">
                <div className="flex items-center justify-between">
                  <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] flex items-center gap-1.5" htmlFor="task-title">
                    <span>Task Title</span>
                    <span className="text-[#ffb4ab]">*</span>
                  </label>
                  <span className="font-mono text-[0.8125rem] text-[#958da1]">{title.length} / 120</span>
                </div>
                <div className="relative flex items-center w-full">
                  <input
                    id="task-title"
                    maxLength={120}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-[1rem] py-[0.5rem] bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] placeholder:text-[#958da1] focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-inner transition-shadow"
                    placeholder="e.g., Final Term Paper: Neural Network Architectures"
                    type="text"
                  />
                </div>
              </div>

              {/* Row: Course Selector & Category Pills */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-[1.5rem] items-start">
                {/* Course Selector */}
                <div className="md:col-span-5 flex flex-col gap-[0.25rem]">
                  <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Course / Academic Subject</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setCourseOpen((o) => !o)}
                      className="flex items-center justify-between w-full px-[1rem] py-[0.5rem] bg-[#0a0e18] rounded-lg cursor-pointer hover:bg-[#313540] transition-colors shadow-inner"
                    >
                      <div className="flex items-center gap-[0.5rem] min-w-0">
                        <span className={`px-2 py-0.5 rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold shrink-0 ${selectedCourse.badgeBg}`}>
                          {selectedCourse.code}
                        </span>
                        <span className="font-[Manrope] text-[0.9375rem] text-[#dfe2f1] truncate">{selectedCourse.name}</span>
                      </div>
                      <span className="material-symbols-outlined text-[#958da1] text-xl shrink-0">
                        {courseOpen ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>

                    {courseOpen && (
                      <div className="mt-1.5 p-1 rounded-lg bg-[#262a35] flex flex-col gap-0.5 shadow-lg">
                        {COURSES.map((c) => {
                          const isSelected = c.code === selectedCourse.code
                          return (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setSelectedCourse(c)
                                setCourseOpen(false)
                              }}
                              className={`px-[1rem] py-1.5 rounded flex items-center justify-between text-left font-[Manrope] text-[0.8125rem] cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#7c3aed]/20 text-[#dfe2f1]'
                                  : 'hover:bg-[#313540] text-[#ccc3d8] hover:text-[#dfe2f1]'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: c.dotColor }} />
                                <span className="font-medium shrink-0" style={{ color: c.dotColor }}>{c.code}</span>
                                <span className="truncate">{c.name}</span>
                              </div>
                              {isSelected && <span className="material-symbols-outlined text-[#d2bbff] text-base">check</span>}
                            </button>
                          )
                        })}
                        <button
                          type="button"
                          className="px-[1rem] py-1.5 rounded flex items-center gap-2 hover:bg-[#313540] text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold cursor-pointer pt-1 transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">add</span>
                          <span>Add New Course</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Category Classification */}
                <div className="md:col-span-7 flex flex-col gap-[0.25rem]">
                  <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Category Classification</label>
                  <div className="flex flex-wrap gap-[0.25rem] pt-1">
                    {CATEGORIES.map(({ label, icon }) => {
                      const active = category === label
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setCategory(label)}
                          className={`px-[1rem] py-[0.25rem] rounded-full font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold flex items-center gap-1.5 transition-all ${
                            active
                              ? 'bg-[#7c3aed] text-[#ede0ff] shadow-[0_0_12px_rgba(124,58,237,0.3)] active:scale-95'
                              : 'bg-[#313540] text-[#ccc3d8] hover:text-[#dfe2f1] hover:bg-[#353944]'
                          }`}
                        >
                          <span className="material-symbols-outlined text-sm">{icon}</span>
                          <span>{label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Field 4: Due Date & Cutoff Time */}
              <div className="p-[1rem] rounded-xl bg-[#0a0e18]/60 flex flex-col gap-[0.5rem] shadow-inner">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-[1rem] items-end">
                  <div className="md:col-span-7 flex flex-col gap-[0.25rem]">
                    <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#d2bbff] text-lg">calendar_month</span>
                      <span>Due Date</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-[1rem] text-[#d2bbff] text-xl select-none pointer-events-none">event</span>
                      <input
                        className="w-full pl-11 pr-[1rem] py-[0.5rem] bg-[#262a35] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] font-medium focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-sm"
                        type="text"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-5 flex flex-col gap-[0.25rem]">
                    <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#d2bbff] text-lg">schedule</span>
                      <span>Cutoff Time</span>
                    </label>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-[1rem] text-[#d2bbff] text-xl select-none pointer-events-none">alarm</span>
                      <input
                        className="w-full pl-11 pr-[1rem] py-[0.5rem] bg-[#262a35] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] font-medium focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-sm"
                        type="text"
                        value={dueTime}
                        onChange={(e) => setDueTime(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Presets */}
                <div className="flex items-center gap-[0.25rem] pt-1 overflow-x-auto">
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] mr-2 shrink-0">Preset:</span>
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className={`px-[0.5rem] py-0.5 rounded font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold transition-colors shrink-0 ${
                        activePreset === p.label
                          ? 'bg-[#7c3aed]/40 text-[#d2bbff]'
                          : 'bg-[#262a35] hover:bg-[#353944] text-[#ccc3d8] hover:text-[#dfe2f1]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Field 5: Priority Selector */}
              <div className="flex flex-col gap-[0.25rem]">
                <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] flex items-center justify-between">
                  <span>Academic Impact & Urgency</span>
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-rose-400">Critical Path Milestone</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-[0.5rem]">
                  {PRIORITIES.map(({ label, dotClass, urgent }) => {
                    const selected = priority === label
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setPriority(label)}
                        className={`px-[1rem] py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all ${
                          selected && urgent
                            ? 'bg-[#93000a] text-[#ffdad6] shadow-[0_0_18px_rgba(147,0,10,0.55)] font-semibold'
                            : selected
                            ? 'bg-[#7c3aed] text-[#ede0ff] shadow-[0_0_16px_rgba(124,58,237,0.35)] font-semibold'
                            : 'bg-[#0a0e18] hover:bg-[#313540] text-[#ccc3d8]'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${dotClass}`} />
                        <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold">{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Field 6: Workload & Grade Weighting Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[1rem]">
                <div className="p-[1rem] rounded-xl bg-[#0a0e18] flex items-center justify-between shadow-inner">
                  <div className="flex items-center gap-[0.5rem]">
                    <div className="w-9 h-9 rounded-lg bg-[#262a35] flex items-center justify-center text-[#d2bbff]">
                      <span className="material-symbols-outlined text-xl">hourglass_top</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Estimated Study Time</span>
                      <span className="font-[Manrope] text-[0.8125rem] text-[#958da1]">Pomodoro units or research</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#262a35] px-[1rem] py-1 rounded-lg">
                    <input
                      className="w-10 bg-transparent text-right font-[Plus_Jakarta_Sans] text-[1.25rem] text-[#d2bbff] font-bold focus:outline-none"
                      type="text"
                      value={estHours}
                      onChange={(e) => setEstHours(e.target.value)}
                    />
                    <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Hours</span>
                  </div>
                </div>

                <div className="p-[1rem] rounded-xl bg-[#0a0e18] flex items-center justify-between shadow-inner">
                  <div className="flex items-center gap-[0.5rem]">
                    <div className="w-9 h-9 rounded-lg bg-[#262a35] flex items-center justify-center text-[#c0c1ff]">
                      <span className="material-symbols-outlined text-xl">monitoring</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Grade Weight</span>
                      <span className="font-[Manrope] text-[0.8125rem] text-[#958da1]">Percent of term syllabus</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#262a35] px-[1rem] py-1 rounded-lg">
                    <input
                      className="w-8 bg-transparent text-right font-[Plus_Jakarta_Sans] text-[1.25rem] text-[#c0c1ff] font-bold focus:outline-none"
                      type="text"
                      value={gradeWeight}
                      onChange={(e) => setGradeWeight(e.target.value)}
                    />
                    <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">%</span>
                  </div>
                </div>
              </div>

              {/* Field 7: Implementation Subtasks */}
              <div className="flex flex-col gap-[0.5rem]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Implementation Subtasks</label>
                    <span className="px-2 py-0.5 rounded-full font-mono text-[0.8125rem] bg-[#313540] text-[#d2bbff]">
                      {doneCount} of {subtasks.length} complete
                    </span>
                  </div>
                  <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">Drag to prioritize</span>
                </div>

                <div className="flex flex-col gap-1.5">
                  {subtasks.map((st) => (
                    <div
                      key={st.id}
                      className="group flex items-center gap-[0.5rem] px-[1rem] py-2.5 rounded-lg bg-[#0a0e18]/80 hover:bg-[#0a0e18] transition-colors shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[#958da1] cursor-grab select-none opacity-40 group-hover:opacity-100 text-lg">
                        drag_indicator
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSubtask(st.id)}
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 transition-colors ${
                          st.done ? 'bg-[#d2bbff] text-[#3f008e] shadow-sm' : 'bg-[#313540] hover:bg-[#353944]'
                        }`}
                      >
                        {st.done && <span className="material-symbols-outlined text-sm font-bold">check</span>}
                      </button>
                      <span
                        className={`font-[Manrope] text-[0.9375rem] flex-1 truncate ${
                          st.done ? 'text-[#958da1] line-through' : 'text-[#dfe2f1]'
                        }`}
                      >
                        {st.text}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteSubtask(st.id)}
                        className="text-[#958da1] hover:text-[#ffb4ab] opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  ))}

                  {addingSubtask ? (
                    <form onSubmit={handleAddSubtask} className="flex items-center gap-2 mt-1">
                      <input
                        autoFocus
                        value={newSubtaskText}
                        onChange={(e) => setNewSubtaskText(e.target.value)}
                        placeholder="Describe next subtask..."
                        className="flex-1 px-[1rem] py-2 rounded-lg bg-[#0a0e18] text-[#dfe2f1] placeholder:text-[#958da1] font-[Manrope] text-[0.8125rem] focus:outline-none focus:ring-1 focus:ring-[#d2bbff]"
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
                      className="flex items-center gap-2 px-[1rem] py-2 rounded-lg bg-[#1c1f2a] hover:bg-[#262a35] text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold transition-colors mt-1 w-full justify-center"
                    >
                      <span className="material-symbols-outlined text-lg">add</span>
                      <span>Add another subtask</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Field 8: Description & Syllabus Guidelines */}
              <div className="flex flex-col gap-[0.25rem]">
                <div className="flex items-center justify-between">
                  <label className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]" htmlFor="task-notes">
                    Description & Syllabus Guidelines
                  </label>
                  <div className="flex items-center gap-2 text-[#958da1]">
                    {['format_bold', 'format_italic', 'link', 'code'].map((icon) => (
                      <span key={icon} className="material-symbols-outlined text-base cursor-pointer hover:text-[#dfe2f1]">
                        {icon}
                      </span>
                    ))}
                  </div>
                </div>
                <textarea
                  id="task-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-[1rem] bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] placeholder:text-[#958da1] focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-inner resize-none transition-shadow"
                  placeholder="Include professor grading rubric notes, Canvas or Blackboard submission links, and test harness execution instructions..."
                />
              </div>
            </div>

            {/* Modal Footer Action Bar */}
            <div className="px-[2.5rem] py-[1rem] bg-[#1c1f2a] flex items-center justify-between shadow-xl">
              <button
                onClick={handleCreate}
                className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#ccc3d8] hover:text-[#dfe2f1] flex items-center gap-1.5 transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">bookmark</span>
                <span>Save as Draft</span>
              </button>
              <div className="flex items-center gap-[0.5rem]">
                <button
                  onClick={() => navigate('/tasks')}
                  className="px-[1.5rem] py-[0.25rem] rounded-lg bg-[#262a35] hover:bg-[#353944] text-[#dfe2f1] font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold transition-colors"
                  type="button"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  className="flex items-center gap-[0.25rem] px-[2.5rem] py-[0.25rem] rounded-lg bg-gradient-to-r from-[#7c3aed] via-[#7c3aed] to-[#7645e0] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_28px_rgba(124,58,237,0.65)] hover:scale-[1.01] active:scale-[0.99] transition-all"
                  type="button"
                >
                  <span>Create Task</span>
                  <kbd className="font-mono text-[0.6875rem] bg-[#0a0e18]/30 px-1.5 py-0.5 rounded ml-1 text-[#ede0ff]">↵ Enter</kbd>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
