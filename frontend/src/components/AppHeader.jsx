import { useNavigate } from 'react-router-dom'

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAxYA3YmzP4Ac4dXZ6zBE12-h39iIg36lFFKlbs0aad5HboeQSezpDh-AaWApd5oKKDCASWEG_n7UF4ZfvuWtZCgXjOF48oJKDV7bDktPoB5VIJOqeVsckh5xJpWrgG7fI8HOf_fTi7x5cAEx-pLUZ7d3a_rpmSh-9qkA-9bgylKSm31RhxXPdusS8D4KQIBHexorIqWH3Lk6l-nS2NJ_8IFF32FnzWOM_29yLt_P0p'
const PROFILE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDrB5naXvSNyGH9Cm7iAWslTKm61pZ_5VMe3ChNNB661TWf9ZJ_yFRDSa69CH4ujAVPbpHjbg5i5SaqUPLazzsMk-__wz-rilggPkHXarnYon72KXxmAC8J0b76Af1yxxLIbkmFvMBjgNcMmqeiTN9a1mcUO9X_mfa9hkVXTwDJywylwG5OJNo2jrokivoGHAxfLlQr4ybZvII_I29ZKIBzZ59aixndy9Ajq60Zuw8'

export default function AppHeader({ onMenuToggle }) {
  const navigate = useNavigate()
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-[#171b26]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
      <div className="w-full h-16 px-[1rem] md:px-[1.5rem] flex items-center justify-between gap-[1rem] md:gap-[1.5rem]">
        {/* Logo + Mobile Menu Button */}
        <div className="flex items-center gap-[0.75rem] md:gap-[1rem] md:min-w-[260px]">
          <button
            onClick={onMenuToggle}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-[#262a35] text-[#dfe2f1]"
            type="button"
            aria-label="Toggle navigation"
          >
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-[0.75rem] md:gap-[1rem] text-left cursor-pointer"
            type="button"
          >
            <img alt="TaskEdu Logo" className="h-8 w-auto object-contain" src={LOGO_URL} />
            <div className="flex flex-col">
              <span className="font-[Plus_Jakarta_Sans] text-[1.125rem] font-semibold leading-tight text-[#dfe2f1] tracking-tight">TaskEdu</span>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1] uppercase tracking-wider hidden sm:block">Student Workstation</span>
            </div>
          </button>
        </div>

        {/* Search */}
        <div className="hidden sm:block flex-1 max-w-2xl">
          <div className="relative flex items-center w-full">
            <span className="material-symbols-outlined absolute left-[1rem] text-[#958da1] select-none pointer-events-none text-xl">search</span>
            <input
              className="w-full pl-11 pr-[1rem] py-[0.25rem] bg-[#0a0e18] rounded-lg font-[Manrope] text-[0.8125rem] text-[#dfe2f1] placeholder:text-[#958da1] focus:outline-none focus:ring-1 focus:ring-[#d2bbff] shadow-inner"
              placeholder="Search assignments, courses, exam dates..."
              type="text"
            />
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-[0.75rem] md:gap-[1rem] justify-end md:min-w-[320px]">
          <button
            onClick={() => navigate('/tasks/new')}
            className="flex items-center gap-[0.25rem] px-[0.75rem] md:px-[1rem] py-[0.25rem] rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#7645e0] text-[#ede0ff] font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold shadow-[0_0_16px_rgba(124,58,237,0.35)] hover:shadow-[0_0_24px_rgba(124,58,237,0.55)] transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-lg leading-none">add</span>
            <span className="hidden sm:inline">New Task</span>
          </button>
          <div className="relative">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#262a35] hover:bg-[#353944] text-[#ccc3d8] hover:text-[#dfe2f1] transition-colors" type="button">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ffb4ab] ring-2 ring-[#171b26]"></span>
          </div>
          <div className="flex items-center gap-[0.5rem] pl-[0.25rem]">
            <img alt="Profile" className="w-8 h-8 rounded-full object-cover ring-1 ring-[#d2bbff]/40" src={PROFILE_URL} />
            <div className="hidden xl:flex flex-col">
              <span className="font-[Plus_Jakarta_Sans] text-[0.875rem] font-semibold text-[#dfe2f1] leading-tight">Partiksha Lin</span>
              <span className="font-[Plus_Jakarta_Sans] text-[0.6875rem] font-bold text-[#958da1]">CS & AI '26</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
