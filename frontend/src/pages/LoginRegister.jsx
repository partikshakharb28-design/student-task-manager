import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function evaluateStrength(pwd) {
  let score = 0
  if (pwd.length >= 8) score++
  if (/[A-Z]/.test(pwd)) score++
  if (/[0-9]/.test(pwd)) score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++
  return score
}

const strengthLabels = ['', 'Weak (Needs symbols / length)', 'Fair academic passphrase', 'Strong scholar protection', 'Maximum 256-bit cryptographic strength']
const strengthColors = ['', '#ffb4ab', '#c0c1ff', '#d0bcff', '#d2bbff']

export default function LoginRegister() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [toast, setToast] = useState('')
  const [loading, setLoading] = useState(false)

  const strength = evaluateStrength(password)
  const isEduEmail = email.toLowerCase().includes('@') &&
    (email.toLowerCase().endsWith('.edu') || email.toLowerCase().endsWith('.ac.uk') || email.toLowerCase().includes('.edu.'))

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 4500)
  }

  function fillDemo() {
    setMode('login')
    setEmail('alex.chen@stanford.edu')
    setPassword('Quantum#Math2025!')
    showToast('Loaded demo student profile (Stanford Honors CS). Click Sign In.')
  }

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      showToast('Authentication validated. Launching academic workspace...')
      setTimeout(() => navigate('/dashboard'), 1000)
    }, 1100)
  }

  const barColors = Array.from({ length: 4 }, (_, i) =>
    i < strength ? strengthColors[strength] : '#313540'
  )

  return (
    <div className="bg-[#0f131d] font-[Manrope] text-[#dfe2f1] antialiased min-h-screen flex items-center justify-center p-[1.5rem]">
      <div className="flex flex-col w-full max-w-7xl mx-auto py-[1rem] sm:py-[2.5rem] px-[0.25rem] sm:px-[1rem]">
        <div className="relative w-full rounded-xl overflow-hidden bg-[#0a0e18] p-[0.5rem] sm:p-[1.5rem] lg:p-[2.5rem] shadow-2xl">
          {/* Ambient glows */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#7c3aed]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-40 -right-20 w-[30rem] h-[30rem] rounded-full bg-[#3131c0]/15 blur-3xl pointer-events-none" />

          {/* Top breadcrumb */}
          <div className="flex items-center justify-between pb-[1.5rem]">
            <div className="flex items-center gap-[0.5rem]">
              <div className="w-2.5 h-2.5 rounded-full bg-[#d2bbff] animate-pulse" />
              <span className="font-mono text-[0.8125rem] font-medium text-[#ccc3d8] tracking-wider uppercase">SYNAPSE // ACADEMIC OS v4.2</span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#262a35] text-[#ccc3d8] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
              <span className="material-symbols-outlined text-sm text-[#d0bcff]">lock</span>
              256-Bit Edu Protocol
            </span>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1.5rem] lg:gap-[2.5rem] items-start">
            {/* LEFT: Value showcase */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-[2.5rem] pr-0 lg:pr-[1rem]">
              <div className="space-y-[1rem]">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1f2a] text-[#d0bcff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
                  <span className="material-symbols-outlined text-base">school</span>
                  SCHOLAR PRODUCTIVITY ENGINE
                </div>
                <h1 className="font-[Plus_Jakarta_Sans] text-[2.25rem] font-bold text-[#dfe2f1] tracking-tight leading-tight">
                  Master your semester.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d2bbff] to-[#c0c1ff]">Zero dropped deadlines.</span>
                </h1>
                <p className="font-[Manrope] text-[0.9375rem] text-[#ccc3d8]">
                  Engineered exclusively for rigorous higher education workflows, syllabus parsing, exam count-downs, and peer study orchestration.
                </p>
              </div>

              {/* Feature cards */}
              <div className="space-y-[1rem]">
                {[
                  { icon: 'auto_schedule', color: '#d2bbff', title: 'Stay ahead of syllabus deadlines', desc: 'One-tap calendar sync auto-populates assignment dependencies and weighted grade milestones across entire term plans.' },
                  { icon: 'folder_special', color: '#c0c1ff', title: 'Course code architecture', desc: 'Structured taxonomy for lecture notes, problem sets, coding repositories, and lab notebooks organized by course credits.', extra: ['CS101', 'MATH204'] },
                  { icon: 'hourglass_top', color: '#ffb4ab', title: 'Urgent timers & grade-saving alerts', desc: 'Predictive effort analysis detects backlog bottlenecks 72 hours before midterms and finals submission portals close.' },
                ].map(({ icon, color, title, desc, extra }) => (
                  <div key={title} className="p-[1rem] rounded-xl bg-[#171b26] transition-all duration-300 hover:bg-[#1c1f2a] hover:shadow-lg">
                    <div className="flex items-start gap-[1rem]">
                      <div className="w-10 h-10 rounded-lg bg-[#262a35] flex items-center justify-center shrink-0" style={{ color }}>
                        <span className="material-symbols-outlined">{icon}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1]">
                          {title}
                          {extra?.map(tag => (
                            <span key={tag} className="font-mono text-[0.8125rem] px-2 py-0.5 rounded bg-[#313540] text-[#d2bbff] font-medium">{tag}</span>
                          ))}
                        </div>
                        <div className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">{desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Testimonial */}
              <div className="p-[1rem] rounded-xl bg-[#1c1f2a] relative overflow-hidden shadow-md">
                <div className="flex items-center gap-[1rem] mb-[0.5rem]">
                  <img className="w-12 h-12 rounded-full object-cover shrink-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASx3HtrtbwVuqkgMso4KDSjSi9A5xdlpMkW0z5Ym-4F0SyFVMR_X8OJvqsg3ZeKjgyBMQam_ky2FUT9WTGW-6NMAtimO5Ql6jHYy2D9IYtmlTPXXCk_2ej3Uj9DTxoaTzMfZBBfmnXijUladDqm9IyoD-3Qi2VC31H5H_JOhSAshGc-wkDY4H9ndm-EpukLx_daOk1m_ntXc3quUrKT970d1wl3EQKJ_b5mTmpnNY" alt="Student" />
                  <div>
                    <div className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold text-[#dfe2f1] leading-snug">Elena Rostova</div>
                    <div className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8] flex items-center gap-1.5">
                      <span>Stanford University</span>
                      <span className="inline-block w-1 h-1 rounded-full bg-[#958da1]" />
                      <span className="text-[#d2bbff] font-medium">CS & AI Honors '25</span>
                    </div>
                  </div>
                  <div className="ml-auto flex items-center text-[#eaddff]">
                    {[...Array(5)].map((_, i) => <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>)}
                  </div>
                </div>
                <p className="font-[Manrope] text-[0.8125rem] text-[#dfe2f1] italic">
                  "Handling 22 units alongside research was chaos before Synapse. The course-code tagging and auto-syncing syllabus deadlines kept my GPA above 3.94."
                </p>
              </div>

              {/* Metrics strip */}
              <div className="grid grid-cols-3 gap-[0.5rem]">
                {[['142K+', 'Active Scholars', '#d2bbff'], ['98.6%', 'On-Time Submissions', '#c0c1ff'], ['4.2M', 'Tasks Completed', '#d0bcff']].map(([val, lbl, col]) => (
                  <div key={lbl} className="p-[0.5rem] rounded-lg bg-[#262a35]/60 text-center">
                    <div className="font-[Plus_Jakarta_Sans] text-[1.25rem] font-bold" style={{ color: col }}>{val}</div>
                    <div className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#ccc3d8]">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Auth panel */}
            <div className="lg:col-span-7">
              <div className="bg-[#1c1f2a] rounded-xl p-[1rem] sm:p-[2.5rem] shadow-2xl relative">
                {/* Tab switcher */}
                <div className="flex p-1 rounded-lg bg-[#0a0e18] mb-[1.5rem]">
                  <button
                    className={`flex-1 py-2.5 px-4 rounded-md font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold transition-all duration-200 text-center ${mode === 'login' ? 'bg-[#7c3aed] text-[#ede0ff] shadow-md' : 'text-[#ccc3d8] hover:text-[#dfe2f1]'}`}
                    onClick={() => setMode('login')} type="button"
                  >Sign In</button>
                  <button
                    className={`flex-1 py-2.5 px-4 rounded-md font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold transition-all duration-200 text-center ${mode === 'register' ? 'bg-[#7c3aed] text-[#ede0ff] shadow-md' : 'text-[#ccc3d8] hover:text-[#dfe2f1]'}`}
                    onClick={() => setMode('register')} type="button"
                  >Create Student Account</button>
                </div>

                {/* Demo banner */}
                <div className="mb-[1.5rem] p-[1rem] rounded-xl bg-gradient-to-r from-[#262a35] to-[#313540] flex flex-col sm:flex-row sm:items-center justify-between gap-[0.5rem]">
                  <div className="flex items-center gap-[0.5rem]">
                    <div className="w-8 h-8 rounded-full bg-[#7645e0] text-[#ece1ff] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-lg">bolt</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1]">Faculty / Peer Reviewer?</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#d2bbff]/20 text-[#d2bbff] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold uppercase tracking-wider">Fast-Pass</span>
                      </div>
                      <div className="font-[Manrope] text-[0.8125rem] text-[#ccc3d8]">Explore pre-populated CS & Math semester workloads instantly.</div>
                    </div>
                  </div>
                  <button onClick={fillDemo} className="whitespace-nowrap px-[1rem] py-2 rounded-lg bg-[#0f131d] text-[#d0bcff] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold hover:bg-[#0a0e18] hover:text-[#d2bbff] transition-all duration-150 flex items-center justify-center gap-1.5 shadow-sm" type="button">
                    <span>Quick Demo Access</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>

                {/* Form */}
                <form className="space-y-[1rem]" onSubmit={handleSubmit}>
                  {/* Register extra fields */}
                  {mode === 'register' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1rem]">
                      <div className="space-y-1.5">
                        <label className="block font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold text-[#ccc3d8] uppercase tracking-wider" htmlFor="fullName">Full Legal / Preferred Name</label>
                        <div className="relative">
                          <input className="w-full h-11 px-3.5 bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] placeholder:text-[#958da1] focus:outline-none focus:bg-[#171b26] transition-all" id="fullName" placeholder="Alex Morgan" type="text" />
                          <span className="material-symbols-outlined absolute right-3 top-3 text-[#958da1] text-lg pointer-events-none">badge</span>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="block font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold text-[#ccc3d8] uppercase tracking-wider" htmlFor="campus">Campus Institution</label>
                        <div className="relative">
                          <select className="w-full h-11 px-3.5 bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] focus:outline-none focus:bg-[#171b26] transition-all appearance-none cursor-pointer" id="campus">
                            <option>Stanford University</option><option>MIT</option><option>UC Berkeley</option><option>Carnegie Mellon University</option><option>University of Oxford</option><option>University of Toronto</option><option>Other (.edu verified)</option>
                          </select>
                          <span className="material-symbols-outlined absolute right-3 top-3 text-[#958da1] text-lg pointer-events-none">arrow_drop_down</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold text-[#ccc3d8] uppercase tracking-wider" htmlFor="eduEmail">Academic Email (.edu or campus domain)</label>
                      <span className="hidden sm:inline font-mono text-[0.8125rem] text-[#ccc3d8]/80">Valid: @*.edu, @*.ac.uk</span>
                    </div>
                    <div className="relative">
                      <input className="w-full h-12 pl-10 pr-10 bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] placeholder:text-[#958da1] focus:outline-none focus:bg-[#171b26] transition-all" id="eduEmail" placeholder="student@university.edu" required type="email" value={email} onChange={e => setEmail(e.target.value)} />
                      <span className="material-symbols-outlined absolute left-3 top-3.5 text-[#958da1] text-xl pointer-events-none">alternate_email</span>
                      <span className={`material-symbols-outlined absolute right-3 top-3.5 text-[#c0c1ff] text-xl transition-opacity ${isEduEmail ? 'opacity-100' : 'opacity-0'}`}>verified</span>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold text-[#ccc3d8] uppercase tracking-wider" htmlFor="passwordField">Password</label>
                      {mode === 'login' && <a className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#d2bbff] hover:underline transition-colors" href="#forgot">Forgot password?</a>}
                    </div>
                    <div className="relative">
                      <input className="w-full h-12 pl-10 pr-11 bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.9375rem] text-[#dfe2f1] placeholder:text-[#958da1] focus:outline-none focus:bg-[#171b26] transition-all tracking-wider" id="passwordField" placeholder="••••••••••••" required type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} />
                      <span className="material-symbols-outlined absolute left-3 top-3.5 text-[#958da1] text-xl pointer-events-none">lock</span>
                      <button aria-label="Toggle Password" className="absolute right-3 top-3 text-[#958da1] hover:text-[#dfe2f1] transition-colors" onClick={() => setShowPassword(!showPassword)} type="button">
                        <span className="material-symbols-outlined text-xl">{showPassword ? 'visibility_off' : 'visibility'}</span>
                      </button>
                    </div>
                    {/* Strength meter */}
                    <div className="pt-1.5 space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#ccc3d8]">Security Strength</span>
                        <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold" style={{ color: password ? strengthColors[strength] : '#958da1' }}>
                          {password ? strengthLabels[strength] || strengthLabels[1] : 'Enter password'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#0a0e18] flex gap-1 overflow-hidden">
                        {barColors.map((color, i) => <div key={i} className="h-full flex-1 rounded-full transition-all duration-300" style={{ backgroundColor: color }} />)}
                      </div>
                    </div>
                  </div>

                  {/* Remember + session */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input checked={remember} onChange={e => setRemember(e.target.checked)} className="w-4 h-4 rounded bg-[#0a0e18] cursor-pointer accent-[#7c3aed]" type="checkbox" />
                      <span className="font-[Manrope] text-[0.8125rem] text-[#dfe2f1]">Remember this student workstation</span>
                    </label>
                    <div className="hidden sm:inline-flex items-center gap-1 font-mono text-[0.8125rem] text-[#ccc3d8]">
                      <span className="material-symbols-outlined text-xs text-[#d2bbff]">security</span> 30-Day Auth State
                    </div>
                  </div>

                  {/* Submit */}
                  <button className={`w-full h-12 rounded-lg bg-[#7c3aed] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#7c3aed]/25 mt-[1rem] ${loading ? 'opacity-75 pointer-events-none' : ''}`} type="submit">
                    <span className="material-symbols-outlined">{mode === 'login' ? 'login' : 'person_add'}</span>
                    <span>{loading ? 'Verifying Academic Credentials...' : mode === 'login' ? 'Sign in to Student Dashboard' : 'Create Verified Student Account'}</span>
                  </button>

                  {/* SSO divider */}
                  <div className="relative py-2 flex items-center justify-center">
                    <div className="w-full h-px bg-[#313540]" />
                    <span className="px-3 bg-[#1c1f2a] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider absolute">Or authenticate via campus SSO</span>
                  </div>

                  {/* SSO buttons */}
                  <div className="grid grid-cols-2 gap-[1rem]">
                    <button className="h-11 px-3 rounded-lg bg-[#171b26] hover:bg-[#262a35] text-[#dfe2f1] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold flex items-center justify-center gap-2 transition-colors" type="button">
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24"><path d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.3 8.8 5 12 5z" fill="#EA4335"/><path d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" fill="#4285F4"/><path d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.7s.1-2 .4-2.7L1.6 6.4C.6 8.3 0 10.1 0 12s.6 3.7 1.6 5.6l3.7-2.9z" fill="#FBBC05"/><path d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.2 0-5.8-2.3-6.7-5.3L1.6 16c1.9 3.8 5.8 7 10.4 7z" fill="#34A853"/></svg>
                      <span>Google Workspace (.edu)</span>
                    </button>
                    <button className="h-11 px-3 rounded-lg bg-[#171b26] hover:bg-[#262a35] text-[#dfe2f1] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold flex items-center justify-center gap-2 transition-colors" type="button">
                      <span className="material-symbols-outlined text-[#ffb4ab] text-lg">school</span>
                      <span>Canvas / Blackboard</span>
                    </button>
                  </div>

                  {/* Toast */}
                  {toast && (
                    <div className="p-[0.5rem] rounded-lg bg-[#262a35] text-center">
                      <span className="font-[Manrope] text-[0.8125rem] text-[#d2bbff] font-medium">{toast}</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Bottom trust strip */}
          <div className="mt-[2.5rem] pt-[1.5rem] flex flex-col md:flex-row items-center justify-between gap-[1rem] border-t border-[#262a35]/40">
            <div className="flex items-center gap-[0.5rem]">
              <span className="material-symbols-outlined text-[#d2bbff] text-xl">verified_user</span>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#ccc3d8] uppercase tracking-wider">Trusted by student cohorts across 120+ global research universities</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-[1rem] sm:gap-[1.5rem] text-[#958da1] font-[Plus_Jakarta_Sans] text-[0.75rem] font-semibold">
              {['STANFORD', 'MIT', 'UC BERKELEY', 'CAMBRIDGE', 'ETH ZÜRICH', 'NUS'].map((u, i, a) => (
                <span key={u} className="flex items-center gap-[1rem]">
                  <span className="hover:text-[#dfe2f1] transition-colors cursor-default">{u}</span>
                  {i < a.length - 1 && <span className="w-1 h-1 rounded-full bg-[#313540]" />}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-[1rem] text-[#ccc3d8] font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold">
              <a className="hover:text-[#d2bbff] transition-colors" href="#privacy">FERPA Compliant</a>
              <span>•</span>
              <a className="hover:text-[#d2bbff] transition-colors" href="#security">Syllabus Encrypted</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
