'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

type PortalRole = 'admin' | 'teacher' | 'parent'

const credentials = {
  admin: {
    email: 'admin@ptms.com',
    password: 'admin123',
    name: 'Administrator',
    description: 'Manage the complete school system',
    route: '/admin',
    initials: 'A',
    accent: '#234d3b',
    accentSoft: '#ddeae2',
  },

  teacher: {
    email: 'teacher@ptms.com',
    password: 'teacher123',
    name: 'Teacher',
    description: 'Manage classes, attendance and grades',
    route: '/teacher',
    initials: 'T',
    accent: '#b98a2e',
    accentSoft: '#f1e4c4',
  },

  parent: {
    email: 'parent@ptms.com',
    password: 'parent123',
    name: 'Parent',
    description: 'View your child’s school progress',
    route: '/parent',
    initials: 'P',
    accent: '#c9633f',
    accentSoft: '#f3ded2',
  },
}

const ROLE_ORDER: PortalRole[] = ['admin', 'teacher', 'parent']

export default function LoginPage() {
  const router = useRouter()

  const [role, setRole] = useState<PortalRole>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const selected = credentials[role]
  const activeIndex = ROLE_ORDER.indexOf(role)

  const trackRef = useRef<HTMLDivElement | null>(null)
  const roleButtonRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number
    width: number
  } | null>(null)

  const measureIndicator = () => {
    const track = trackRef.current
    const activeButton = roleButtonRefs.current[activeIndex]
    if (!track || !activeButton) return

    const trackRect = track.getBoundingClientRect()
    const buttonRect = activeButton.getBoundingClientRect()

    setIndicatorStyle({
      left: buttonRect.left - trackRect.left,
      width: buttonRect.width,
    })
  }

  // Measure synchronously after the role (and therefore layout) changes,
  // so the pill never renders a frame behind the selected button.
  useLayoutEffect(() => {
    measureIndicator()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role])

  useEffect(() => {
    window.addEventListener('resize', measureIndicator)
    return () => window.removeEventListener('resize', measureIndicator)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleRoleChange = (nextRole: PortalRole) => {
    setRole(nextRole)
    setEmail('')
    setPassword('')
    setError('')
  }

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setError('')

    if (
      email.trim().toLowerCase() !== selected.email ||
      password !== selected.password
    ) {
      setError(
        'The email or password is incorrect. Please check your credentials and try again.'
      )
      return
    }

    setLoading(true)

    window.setTimeout(() => {
      router.push(selected.route)
    }, 350)
  }

  return (
    <main className={styles.page}>
      <div className={`${styles.sealRing} ${styles.sealOne}`} />
      <div className={`${styles.sealRing} ${styles.sealTwo}`} />

      {/* ================= HEADER ================= */}

      <header className={styles.header}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => router.push('/')}
        >
          <div className={styles.brandMark}>P</div>

          <div className={styles.brandText}>
            <strong>PTMS</strong>
            <span>Admin Portal</span>
          </div>
        </button>

        <button
          type="button"
          className={styles.backButton}
          onClick={() => router.push('/')}
        >
          ← Back to home
        </button>
      </header>

      {/* ================= LOGIN AREA ================= */}

      <section className={styles.loginArea}>
        <div className={styles.loginWrapper}>
          {/* LEFT */}

          <div className={styles.intro}>
            <div className={styles.eyebrow}>
              <span />
              SECURE SCHOOL ACCESS
            </div>

            <h1>
              Welcome
              <br />
              <em>back.</em>
            </h1>

            <p>
              Sign in to your PTMS account to access
              your school portal and continue managing
              what matters.
            </p>

            <div className={styles.systemNote}>
              <div className={styles.noteIcon}>✓</div>

              <div>
                <strong>One account. One platform.</strong>
                <span>
                  Your access is determined by your
                  assigned school role.
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT LOGIN CARD */}

          <div className={styles.loginCard}>
            <div className={styles.cardTop}>
              <div>
                <span className={styles.cardEyebrow}>SIGN IN</span>
                <h2>Access your portal</h2>
              </div>

              <div
                className={styles.userIcon}
                style={{
                  // @ts-expect-error custom properties for icon accent
                  '--accent': selected.accent,
                  '--accent-soft': selected.accentSoft,
                }}
              >
                <span key={role}>{selected.initials}</span>
              </div>
            </div>

            {/* ROLE SELECTOR */}

            <div className={styles.roleSection}>
              <label>Portal</label>

              <div
                ref={trackRef}
                className={styles.rolesTrack}
                style={{
                  // @ts-expect-error custom properties for indicator color
                  '--accent': selected.accent,
                  '--accent-soft': selected.accentSoft,
                }}
              >
                {indicatorStyle && (
                  <div
                    className={styles.roleIndicator}
                    style={{
                      transform: `translateX(${indicatorStyle.left}px)`,
                      width: `${indicatorStyle.width}px`,
                    }}
                  />
                )}

                {ROLE_ORDER.map((item, i) => (
                  <button
                    key={item}
                    type="button"
                    ref={(el) => {
                      roleButtonRefs.current[i] = el
                    }}
                    className={`${styles.roleButton} ${
                      role === item ? styles.roleActive : ''
                    }`}
                    onClick={() => handleRoleChange(item)}
                  >
                    <span className={styles.roleInitial}>
                      {credentials[item].initials}
                    </span>
                    <span>
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </span>
                  </button>
                ))}
              </div>

              <p className={styles.roleDescription}>
                {selected.description}
              </p>
            </div>

            <form onSubmit={handleLogin} className={styles.form}>
              {/* EMAIL */}

              <div className={styles.field}>
                <label htmlFor="email">Email address</label>

                <div className={styles.fieldLine}>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div className={styles.field}>
                <label htmlFor="password">Password</label>

                <div className={styles.fieldLine}>
                  <div className={styles.passwordWrapper}>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                    />

                    <button
                      type="button"
                      className={styles.showPassword}
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
              </div>

              {/* ERROR */}

              {error && (
                <div className={styles.error} role="alert">
                  <span>!</span>
                  {error}
                </div>
              )}

              {/* SUBMIT */}

              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Signing in...' : `Continue as ${selected.name}`}
                {loading ? (
                  <span className={styles.spinner} />
                ) : (
                  <span>→</span>
                )}
              </button>
            </form>

            <div className={styles.security}>
              <span>◆</span>
              Your connection is protected
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className={styles.footer}>
        <span>PTMS · Parent Teacher Management System</span>
        <span>Riverdale Campus</span>
      </footer>
    </main>
  )
}