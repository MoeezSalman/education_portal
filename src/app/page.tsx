'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const TICKER_ITEMS = [
  'Attendance roll open',
  'Term 2 report cards released',
  'Parent–teacher week · Nov 18–22',
  'New announcements posted',
]

const PORTALS = [
  {
    number: '01',
    letter: 'A',
    accent: '#234d3b',
    accentSoft: '#ddeae2',
    title: 'Administration',
    copy: 'Manage users, classes, attendance, exams, announcements and school-wide reports.',
    cta: 'Admin portal',
  },
  {
    number: '02',
    letter: 'T',
    accent: '#b98a2e',
    accentSoft: '#f1e4c4',
    title: 'Teachers',
    copy: 'Manage classes, attendance, grades, parent meetings and student communication.',
    cta: 'Teacher portal',
  },
  {
    number: '03',
    letter: 'P',
    accent: '#c9633f',
    accentSoft: '#f3ded2',
    title: 'Parents',
    copy: 'Stay connected with attendance, academic progress, meetings and school announcements.',
    cta: 'Parent portal',
  },
]

/** A single hand-tally mark: four strokes plus a diagonal fifth, drawn in with a stagger. */
function TallyMark({ color, delay = 0 }: { color: string; delay?: number }) {
  const lines = [
    { x1: 2, y1: 2, x2: 2, y2: 22 },
    { x1: 7, y1: 2, x2: 7, y2: 22 },
    { x1: 12, y1: 2, x2: 12, y2: 22 },
    { x1: 17, y1: 2, x2: 17, y2: 22 },
    { x1: 0, y1: 20, x2: 19, y2: 4 },
  ]

  return (
    <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
      {lines.map((l, i) => (
        <line
          key={i}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          className={styles.tallyStroke}
          style={{ animationDelay: `${delay + i * 0.08}s` }}
        />
      ))}
    </svg>
  )
}

export default function Home() {
  const router = useRouter()
  const rowRefs = useRef<Array<HTMLElement | null>>([])
  const markRef = useRef<HTMLDivElement | null>(null)
  const [visibleRows, setVisibleRows] = useState<boolean[]>(
    () => PORTALS.map(() => false)
  )
  const [markRevealed, setMarkRevealed] = useState(false)

  useEffect(() => {
    const observers = rowRefs.current.map((el, i) => {
      if (!el) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleRows((prev) => {
              const next = [...prev]
              next[i] = true
              return next
            })
            observer.unobserve(el)
          }
        },
        { threshold: 0.3 }
      )

      observer.observe(el)
      return observer
    })

    return () => observers.forEach((o) => o && o.disconnect())
  }, [])

  useEffect(() => {
    const el = markRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMarkRevealed(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.6 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <main className={styles.page}>
      {/* Ambient seals */}
      <div className={`${styles.sealRing} ${styles.sealOne}`} />
      <div className={`${styles.sealRing} ${styles.sealTwo}`} />

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>P</div>

          <div>
            <strong>PTMS</strong>
            <span>Parent Teacher Management System</span>
          </div>
        </div>

        <button
          type="button"
          className={styles.loginNav}
          onClick={() => router.push('/login')}
        >
          Sign in
          <span>→</span>
        </button>
      </nav>

      {/* Announcement ticker */}
      <div className={styles.tickerWrap}>
        <div className={styles.ticker}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <div className={styles.tickerItem} key={i}>
              <span>·</span> {item}
            </div>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          <span />
          SCHOOL MANAGEMENT PLATFORM
        </div>

        <h1>
          Everything your
          <br />
          <em>school</em> needs.
        </h1>

        <div className={styles.heroBottom}>
          <p className={styles.description}>
            PTMS brings administrators, teachers and parents
            together in one intelligent platform for managing
            school activities, communication and academic
            performance.
          </p>

          <div className={styles.tally}>
            {PORTALS.map((portal) => (
              <div className={styles.tallyGroup} key={portal.title}>
                <TallyMark color={portal.accent} />
                <span>{portal.letter}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => router.push('/login')}
          >
            Enter PTMS
            <span>→</span>
          </button>

          <div className={styles.secureNote}>
            <span className={styles.lock}>◆</span>
            Secure school portal
          </div>
        </div>
      </section>

      {/* Register */}
      <section className={styles.registerSection}>
        <div className={styles.sectionHeading}>
          <div
            ref={markRef}
            className={`${styles.sectionMark} ${
              markRevealed ? styles.revealed : ''
            }`}
          >
            {PORTALS.map((portal, i) => (
              <TallyMark
                key={portal.title}
                color={portal.accent}
                delay={i * 0.12}
              />
            ))}
          </div>

          <div>
            <p>THE REGISTER</p>
            <h2>Built for every role</h2>
          </div>
        </div>

        <div className={styles.register}>
          {PORTALS.map((portal, i) => (
            <div
              key={portal.title}
              ref={(el) => {
                rowRefs.current[i] = el
              }}
              className={`${styles.row} ${
                visibleRows[i] ? styles.rowVisible : ''
              }`}
              style={{
                transitionDelay: `${i * 90}ms`,
                // @ts-expect-error custom properties for row accent
                '--accent': portal.accent,
                '--accent-soft': portal.accentSoft,
              }}
              onClick={() => router.push('/login')}
            >
              <div className={styles.rowNumber}>{portal.number}</div>

              <div className={styles.rowIcon}>{portal.letter}</div>

              <div className={styles.rowBody}>
                <h3>{portal.title}</h3>
                <p>{portal.copy}</p>
              </div>

              <button
                type="button"
                className={styles.rowCta}
                onClick={(e) => {
                  e.stopPropagation()
                  router.push('/login')
                }}
              >
                {portal.cta}
                <span>↗</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          <strong>PTMS</strong>
          <span>Parent Teacher Management System</span>
        </div>

        <span>© {new Date().getFullYear()} · Riverdale Campus</span>
      </footer>
    </main>
  )
}