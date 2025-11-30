// import { useState } from 'react'
// import { Outlet } from 'react-router-dom'
// import { TopNavbar } from './TopNavbar'
// import { Sidebar } from './Sidebar'
// import { SaathiAssistant } from './SaathiAssistant'
// import { useAuth } from '../context/AuthContext'

// export const MainLayout = () => {
//   const [isOpen, setIsOpen] = useState(true)
//   const [saathiOpen, setSaathiOpen] = useState(false)
//   const { role } = useAuth()

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 transition dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white">
//       {/* Top Navigation Bar */}
//       <TopNavbar />

//       <div className="pt-16 flex">
//         {/* Collapsible Sidebar */}
//         <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

//         {/* Main Content */}
//         <main className={`flex-1 px-4 py-6 space-y-8 transition-all duration-300`}>
//           <Outlet />
//         </main>
//       </div>

//       {/* Global Saathi floating widget (bottom-right) */}
//       {(role === 'teacher' || role === 'student') && (
//         <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
//           {saathiOpen && (
//             <div className="pointer-events-auto w-full max-w-sm rounded-3xl border border-white/60 bg-white/95 p-4 shadow-2xl shadow-slate-900/30 dark:border-white/10 dark:bg-slate-900/95">
//               <SaathiAssistant audience={role === 'teacher' ? 'teacher' : 'student'} />
//             </div>
//           )}
//           <button
//             type="button"
//             onClick={() => setSaathiOpen((prev) => !prev)}
//             className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg shadow-slate-900/40 transition hover:bg-emerald-700"
//             aria-label="Open Saathi assistant"
//           >
//             <span className="text-lg">✨</span>
//           </button>
//         </div>
//       )}
//     </div>
//   )
// }




import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { TopNavbar } from './TopNavbar'
import { Sidebar } from './Sidebar'
import { SaathiAssistant } from './SaathiAssistant'
import { useAuth } from '../context/AuthContext'

export const MainLayout = () => {
  const [isOpen, setIsOpen] = useState(true)
  const [saathiOpen, setSaathiOpen] = useState(false)
  const { role } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 transition dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white">
      {/* Top Navigation Bar */}
      <TopNavbar />

      <div className="pt-16 flex">
        {/* Collapsible Sidebar */}
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

        {/* Main Content */}
        <main className="flex-1 px-4 py-6 space-y-8 transition-all duration-300">
          <Outlet />
        </main>
      </div>

      {/* Global WhatsApp helper (bottom-left) */}
      <a
        href="https://wa.me/15551572631"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 left-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-600/50 transition hover:bg-green-600"
        aria-label="Chat on WhatsApp"
      >
        {/* Simple WhatsApp-like icon */}
        <span className="text-xl">✆</span>
      </a>

      {/* Saathi Floating Widget (global, bottom-right) */}
      {(role === 'teacher' || role === 'student') && (
        <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
          {saathiOpen && (
            <div className="pointer-events-auto w-full max-w-sm rounded-3xl border border-white/60 bg-white/95 p-4 shadow-2xl shadow-slate-900/30 dark:border-white/10 dark:bg-slate-900/95">
              <SaathiAssistant audience={role === 'teacher' ? 'teacher' : 'student'} />
            </div>
          )}
          <button
            type="button"
            onClick={() => setSaathiOpen((prev) => !prev)}
            className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg shadow-slate-900/40 transition hover:bg-emerald-700"
            aria-label="Open Saathi assistant"
          >
            <span className="text-lg">✨</span>
          </button>
        </div>
      )}
    </div>
  )
}
