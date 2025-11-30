// import { useState } from 'react'
// import type { FormEvent } from 'react'
// import { motion } from 'framer-motion'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import type { UserRole } from '../types'

// export const SignupPage = () => {
//   const { signUp, authLoading, authError, clearAuthError } = useAuth()
//   const navigate = useNavigate()
//   const [form, setForm] = useState({
//     email: '',
//     password: '',
//     fullName: '',
//     role: 'student' as UserRole,
//   })

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault()
//     clearAuthError()
//     const success = await signUp(form)
//     if (success) {
//       navigate('/login')
//     }
//   }

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-2xl rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur"
//       >
//         <p className="text-xs uppercase tracking-[0.4em] text-slate-300">
//           campus connect
//         </p>
//         <h1 className="mt-2 text-4xl font-black">Create your studio login</h1>
//         <p className="text-sm text-slate-300">
//           Choose your role so approvals can route to the right workspace.
//         </p>
//         <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2">
//           <label className="text-sm">
//             Full name
//             <input
//               required
//               value={form.fullName}
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, fullName: event.target.value }))
//               }
//               className="mt-1 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-white"
//               placeholder="Mira Patel"
//             />
//           </label>
//           <label className="text-sm">
//             Email
//             <input
//               type="email"
//               required
//               value={form.email}
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, email: event.target.value }))
//               }
//               className="mt-1 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-white"
//               placeholder="you@campus.edu"
//             />
//           </label>
//           <label className="text-sm">
//             Password
//             <input
//               type="password"
//               required
//               value={form.password}
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, password: event.target.value }))
//               }
//               className="mt-1 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-white"
//               placeholder="••••••••"
//             />
//           </label>
//           <label className="text-sm">
//             Role
//             <select
//               value={form.role}
//               onChange={(event) =>
//                 setForm((prev) => ({
//                   ...prev,
//                   role: event.target.value as UserRole,
//                 }))
//               }
//               className="mt-1 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-white"
//             >
//               <option value="student">Student</option>
//               <option value="teacher">Teacher</option>
//               <option value="admin">Admin</option>
//             </select>
//           </label>
//           {authError && (
//             <p className="md:col-span-2 rounded-2xl bg-red-500/20 px-4 py-2 text-sm text-red-200">
//               {authError}
//             </p>
//           )}
//           <button
//             type="submit"
//             disabled={authLoading}
//             className="md:col-span-2 rounded-2xl bg-white/90 py-4 text-lg font-semibold text-slate-900 transition hover:bg-white disabled:opacity-70"
//           >
//             {authLoading ? 'Creating account…' : 'Sign up'}
//           </button>
//         </form>
//         <p className="mt-6 text-center text-sm text-slate-300">
//           Already registered?{' '}
//           <Link to="/login" className="font-semibold text-white underline">
//             Sign in
//           </Link>
//         </p>
//       </motion.div>
//     </div>
//   )
// }


import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { UserRole } from '../types'

export const SignupPage = () => {
  const { signUp, authLoading, authError, clearAuthError } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
    fullName: '',
    role: 'student' as UserRole,
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearAuthError()
    const success = await signUp(form)
    if (success) navigate('/login')
  }

  return (
    <div className="flex min-h-screen items-center justify-center 
      bg-gradient-to-b from-[#0E0F0F] to-[#1A1A1A] text-white">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl rounded-[32px] border border-white/10 
        bg-[#111111]/70 backdrop-blur-xl p-10 shadow-[0_0_50px_-10px_rgba(0,0,0,0.6)]"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[#A1BC98]/80">
          campus connect
        </p>

        <h1 className="mt-3 text-4xl font-bold text-[#D7C097]">
          GET ENROLL 
        </h1>

        
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2">

          {/* Full Name */}
          <label className="text-sm">
            Full name
            <input
              required
              value={form.fullName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fullName: e.target.value }))
              }
              className="mt-2 w-full rounded-2xl border border-white/10 
              bg-black/30 backdrop-blur-sm px-4 py-3 text-white 
              focus:border-[#A1BC98] focus:ring-2 focus:ring-[#A1BC98]/40 
              outline-none transition"
              placeholder="Aarav Kapoor"
            />
          </label>

          {/* Email */}
          <label className="text-sm">
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="mt-2 w-full rounded-2xl border border-white/10 
              bg-black/30 backdrop-blur-sm px-4 py-3 text-white 
              focus:border-[#A1BC98] focus:ring-2 focus:ring-[#A1BC98]/40 
              outline-none transition"
              placeholder="you@campus.edu"
            />
          </label>

          {/* Password */}
          <label className="text-sm">
            Password
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
              className="mt-2 w-full rounded-2xl border border-white/10 
              bg-black/30 backdrop-blur-sm px-4 py-3 text-white 
              focus:border-[#A1BC98] focus:ring-2 focus:ring-[#A1BC98]/40 
              outline-none transition"
              placeholder="••••••••"
            />
          </label>

          {/* Role */}
          <label className="text-sm">
            Role
            <select
              value={form.role}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  role: e.target.value as UserRole,
                }))
              }
              className="mt-2 w-full rounded-2xl border border-white/10 
              bg-black/30 backdrop-blur-sm px-4 py-3 text-white 
              focus:border-[#A1BC98] focus:ring-2 focus:ring-[#A1BC98]/40 
              outline-none transition"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          {/* Errors */}
          {authError && (
            <p className="md:col-span-2 rounded-2xl bg-red-500/20 px-4 py-2 
            text-sm text-red-200">
              {authError}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={authLoading}
            className="md:col-span-2 rounded-2xl 
            bg-gradient-to-r from-[#D7C097] to-[#A1BC98] 
            py-4 text-lg font-semibold text-black shadow-lg shadow-black/20 
            hover:opacity-90 transition disabled:opacity-70"
          >
            {authLoading ? 'Creating account…' : 'Sign up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#D7C097] underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
