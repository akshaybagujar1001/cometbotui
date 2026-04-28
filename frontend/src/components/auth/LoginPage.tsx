import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { isAuthenticated, signIn } from '@/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const redirectTarget = useMemo(() => {
    const state = location.state as { from?: { pathname?: string } } | null
    return state?.from?.pathname || '/'
  }, [location.state])

  if (isAuthenticated()) {
    return <Navigate to={redirectTarget} replace />
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const ok = signIn(userId.trim(), password)
    if (!ok) {
      setError('Invalid NetID or password.')
      return
    }

    navigate(redirectTarget, { replace: true })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#dce7f0]">
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(8, 35, 62, 0.18) 0%, rgba(8, 35, 62, 0.08) 45%, rgba(16, 22, 28, 0.18) 100%), url('/login-bg.jpg')",
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-[542px] overflow-hidden bg-white shadow-[0_12px_32px_rgba(33,48,64,0.18)]">
          <div className="grid gap-7 px-10 py-14 md:grid-cols-[1fr_1.06fr]">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <img
                    src="/jsom.jpeg"
                    alt="UT Dallas"
                    className="h-24 w-24 rounded-full object-cover"
                  />
                </div>
                <div className="max-w-[220px] text-[13px] font-bold uppercase leading-[1.1] tracking-[0.04em] text-[#d86d2d]">
                  The University
                  <br />
                  of Texas at Dallas
                </div>
              </div>
            </div>

            <div className="pt-1">
              <form className="space-y-4" onSubmit={onSubmit}>
                <div>
                  <label className="mb-1.5 block text-[14px] font-medium text-black" htmlFor="netid">
                    NetID
                  </label>
                  <input
                    id="netid"
                    type="text"
                    value={userId}
                    onChange={(event) => setUserId(event.target.value)}
                    placeholder="Enter Your NetID"
                    className="h-[39px] w-full rounded-[2px] border border-[#aeb8c6] px-3 text-[14px] text-[#1f2937] outline-none transition focus:border-[#0f6b44] focus:ring-2 focus:ring-[#0f6b44]/15"
                    autoComplete="username"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[14px] font-medium text-black" htmlFor="password">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter Your Password"
                    className="h-[39px] w-full rounded-[2px] border border-[#aeb8c6] px-3 text-[14px] text-[#1f2937] outline-none transition focus:border-[#0f6b44] focus:ring-2 focus:ring-[#0f6b44]/15"
                    autoComplete="current-password"
                  />
                </div>

                {error ? (
                  <div className="-mt-1 text-[12px] font-medium text-[#c0392b]">{error}</div>
                ) : (
                  <div className="-mt-1 h-0" />
                )}

                <button
                  type="submit"
                  className="h-[43px] w-full rounded-[2px] bg-[#0c6b47] text-[14px] font-semibold text-white transition hover:bg-[#0a5d3e]"
                >
                  Login
                </button>
              </form>

              <div className="mt-6 text-center text-[12px] leading-6 text-[#0d5e87]">
                <p>
                  Need Help?{' '}
                  <a href="#" className="underline underline-offset-2">
                    Contact the Service Desk
                  </a>
                </p>
                <p>
                  Forgot Password?{' '}
                  <a href="#" className="underline underline-offset-2">
                    Reset Your Password
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#075b3d] px-4 py-3 text-center text-[13px] text-white">
            Do Not Bookmark This Page
          </div>
        </div>
      </div>
    </div>
  )
}
