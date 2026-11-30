import { useState } from 'react'
import AppHeader from './AppHeader'
import Sidebar from './Sidebar'

export default function AppShell({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="bg-[#0f131d] text-[#dfe2f1] antialiased min-h-screen font-[Manrope]">
      <AppHeader onMenuToggle={() => setMobileOpen((o) => !o)} />
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="md:pl-64">
        <main className="w-full pt-16 px-[1rem] md:px-[1.5rem] bg-[#0f131d] min-h-screen">
          <div className="flex flex-col w-full pb-16">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
