import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import LoginRegister from './pages/LoginRegister'
import Dashboard from './pages/Dashboard'
import TaskList from './pages/TaskList'
import NewTask from './pages/NewTask'
import TaskDetail from './pages/TaskDetail'
import AppShell from './components/AppShell'

function ComingSoonSection({ title, description, icon }) {
  return (
    <AppShell>
      <div className="pt-[2rem]">
        <div className="rounded-2xl bg-[#171b26] p-[2rem] shadow-lg flex flex-col items-start gap-[1rem] max-w-2xl">
          <div className="w-12 h-12 rounded-xl bg-[#262a35] flex items-center justify-center text-[#d2bbff]">
            <span className="material-symbols-outlined text-2xl">{icon}</span>
          </div>
          <h1 className="font-[Plus_Jakarta_Sans] text-[1.5rem] font-semibold text-[#dfe2f1]">{title}</h1>
          <p className="font-[Manrope] text-[0.9375rem] text-[#ccc3d8]">{description}</p>
          <Link
            to="/tasks"
            className="px-[1rem] py-[0.5rem] rounded-lg bg-[#7c3aed] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold hover:bg-[#7645e0] transition-colors"
          >
            Go to Task List
          </Link>
        </div>
      </div>
    </AppShell>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="dark">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/tasks/new" element={<NewTask />} />
          <Route path="/tasks/:id" element={<TaskDetail />} />
          <Route
            path="/courses"
            element={
              <ComingSoonSection
                title="Courses & Tags"
                description="Manage your enrolled semester courses (CS 301, MATH 215, BIO 110, ENG 102) and custom academic taxonomy tags."
                icon="school"
              />
            }
          />
          <Route
            path="/calendar"
            element={
              <ComingSoonSection
                title="Calendar / Deadlines"
                description="View your synced Canvas LMS deadlines, exam dates, and scheduled Pomodoro study blocks."
                icon="calendar_clock"
              />
            }
          />
          <Route
            path="/settings"
            element={
              <ComingSoonSection
                title="Settings"
                description="Configure your Canvas LMS integration, notification preferences, and workstation appearance."
                icon="settings"
              />
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
