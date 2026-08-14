'use client'

export default function TeacherDashboard() {
  return (
    <section className="page active" id="dashboard">
      {/* ================= STATS ================= */}

      <div
        className="grid grid-4"
        style={{ marginBottom: '20px' }}
      >
        <div className="card stat-card fade-up">
          <div className="top">
            <span className="lbl">
              Today&apos;s attendance
            </span>

            <span
              className="icon-badge"
              style={{
                background: 'var(--ink-green-soft)',
                color: 'var(--ink-green)',
              }}
            >
              ✓
            </span>
          </div>

          <div className="val">92%</div>

          <span className="trend up">
            ▲ 3% vs yesterday
          </span>
        </div>

        <div
          className="card stat-card fade-up"
          style={{ animationDelay: '.05s' }}
        >
          <div className="top">
            <span className="lbl">
              Assigned classes
            </span>

            <span
              className="icon-badge"
              style={{
                background: 'var(--gold-soft)',
                color: 'var(--gold)',
              }}
            >
              ▤
            </span>
          </div>

          <div className="val">4</div>

          <span className="trend up">
            Grade 7 &amp; 8
          </span>
        </div>

        <div
          className="card stat-card fade-up"
          style={{ animationDelay: '.1s' }}
        >
          <div className="top">
            <span className="lbl">
              Upcoming PTMs
            </span>

            <span
              className="icon-badge"
              style={{
                background: 'var(--chalk-coral-soft)',
                color: 'var(--chalk-coral)',
              }}
            >
              ◷
            </span>
          </div>

          <div className="val">6</div>

          <span className="trend warn">
            2 today
          </span>
        </div>

        <div
          className="card stat-card fade-up"
          style={{ animationDelay: '.15s' }}
        >
          <div className="top">
            <span className="lbl">
              Pending tasks
            </span>

            <span
              className="icon-badge"
              style={{
                background: 'var(--ink-green-soft)',
                color: 'var(--ink-green)',
              }}
            >
              ◐
            </span>
          </div>

          <div className="val">3</div>

          <span className="trend warn">
            1 due today
          </span>
        </div>
      </div>

      {/* ================= IMPORTANT TASKS + ATTENDANCE ================= */}

      <div
        className="grid grid-2"
        style={{ marginBottom: '20px' }}
      >
        <div
          className="card"
          style={{ padding: '22px' }}
        >
          <span className="eyebrow">
            Daily overview
          </span>

          <h2 style={{ marginBottom: '16px' }}>
            Important tasks
          </h2>

          <div className="list-row">
            <div className="task-check done">
              ✓
            </div>

            <div>
              <div
                className="task-title"
                style={{
                  textDecoration: 'line-through',
                  color: 'var(--ink-faint)',
                }}
              >
                Mark morning attendance — Grade 8A
              </div>

              <div className="task-meta">
                Completed at 8:10 AM
              </div>
            </div>

            <span
              className="pill green"
              style={{ marginLeft: 'auto' }}
            >
              Done
            </span>
          </div>

          <div className="list-row">
            <div className="task-check" />

            <div>
              <div className="task-title">
                Upload Unit Test 2 marks sheet
              </div>

              <div className="task-meta">
                Due today, 4:00 PM
              </div>
            </div>

            <span
              className="pill coral"
              style={{ marginLeft: 'auto' }}
            >
              Due today
            </span>
          </div>

          <div className="list-row">
            <div className="task-check" />

            <div>
              <div className="task-title">
                Confirm PTM slots for Grade 8C
              </div>

              <div className="task-meta">
                Due tomorrow
              </div>
            </div>

            <span
              className="pill gold"
              style={{ marginLeft: 'auto' }}
            >
              Pending
            </span>
          </div>

          <div className="list-row">
            <div className="task-check" />

            <div>
              <div className="task-title">
                Review absentee list &amp; notify parents
              </div>

              <div className="task-meta">
                Auto-reminder, 5:00 PM
              </div>
            </div>

            <span
              className="pill gold"
              style={{ marginLeft: 'auto' }}
            >
              Pending
            </span>
          </div>
        </div>

        {/* ATTENDANCE CIRCLE */}

        <div
          className="card"
          style={{
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span
            className="eyebrow"
            style={{ alignSelf: 'flex-start' }}
          >
            Attendance %
          </span>

          <div className="ring-wrap">
            <svg
              width="150"
              height="150"
              viewBox="0 0 150 150"
            >
              <circle
                className="ring-bg"
                cx="75"
                cy="75"
                r="65"
              />

              <circle
                className="ring-fg"
                cx="75"
                cy="75"
                r="65"
              />
            </svg>

            <div className="ring-center">
              <b>92%</b>

              <span>Present today</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              marginTop: '16px',
              fontSize: '11.5px',
              color: 'var(--ink-soft)',
            }}
          >
            <span>● 46 Present</span>

            <span
              style={{
                color: 'var(--chalk-coral)',
              }}
            >
              ● 4 Absent
            </span>
          </div>
        </div>
      </div>

      {/* ================= UPCOMING PTMs ================= */}

      <div
        className="card"
        style={{
          padding: '22px',
          marginBottom: '20px',
        }}
      >
        <span className="eyebrow">
          Schedule
        </span>

        <h2 style={{ marginBottom: '14px' }}>
          Upcoming PTMs
        </h2>

        <div className="ptm-strip">
          <div className="ptm-card">
            <div className="day">14</div>

            <div className="mo">
              Aug · Fri
            </div>

            <p
              style={{
                fontSize: '12.5px',
                marginTop: '8px',
              }}
            >
              Ahmed Bilal — Grade 8A
            </p>

            <span
              className="pill green"
              style={{
                marginTop: '8px',
                display: 'inline-block',
              }}
            >
              10:30 AM
            </span>
          </div>

          <div className="ptm-card">
            <div className="day">14</div>

            <div className="mo">
              Aug · Fri
            </div>

            <p
              style={{
                fontSize: '12.5px',
                marginTop: '8px',
              }}
            >
              Hina Fatima — Grade 8C
            </p>

            <span
              className="pill green"
              style={{
                marginTop: '8px',
                display: 'inline-block',
              }}
            >
              11:15 AM
            </span>
          </div>

          <div className="ptm-card">
            <div className="day">15</div>

            <div className="mo">
              Aug · Sat
            </div>

            <p
              style={{
                fontSize: '12.5px',
                marginTop: '8px',
              }}
            >
              Zainab Aslam — Grade 8A
            </p>

            <span
              className="pill gold"
              style={{
                marginTop: '8px',
                display: 'inline-block',
              }}
            >
              2:00 PM
            </span>
          </div>

          <div className="ptm-card">
            <div className="day">17</div>

            <div className="mo">
              Aug · Mon
            </div>

            <p
              style={{
                fontSize: '12.5px',
                marginTop: '8px',
              }}
            >
              Usman Tariq — Grade 7B
            </p>

            <span
              className="pill gold"
              style={{
                marginTop: '8px',
                display: 'inline-block',
              }}
            >
              9:00 AM
            </span>
          </div>
        </div>
      </div>

      {/* ================= CLASSES + NOTIFICATIONS ================= */}

      <div className="grid grid-2">
        <div
          className="card"
          style={{ padding: '22px' }}
        >
          <span className="eyebrow">
            Classes
          </span>

          <h2 style={{ marginBottom: '14px' }}>
            Assigned classes
          </h2>

          <div className="class-chip-row">
            <div className="class-chip">
              <span
                className="dotc"
                style={{
                  background: 'var(--ink-green)',
                }}
              />

              Grade 8 · Section A
            </div>

            <div className="class-chip">
              <span
                className="dotc"
                style={{
                  background: 'var(--chalk-coral)',
                }}
              />

              Grade 8 · Section C
            </div>

            <div className="class-chip">
              <span
                className="dotc"
                style={{
                  background: 'var(--gold)',
                }}
              />

              Grade 7 · Section B
            </div>

            <div className="class-chip">
              <span
                className="dotc"
                style={{
                  background: 'var(--ink-green)',
                }}
              />

              Grade 7 · Section D
            </div>
          </div>
        </div>

        <div
          className="card"
          style={{ padding: '22px' }}
        >
          <span className="eyebrow">
            Inbox
          </span>

          <h2 style={{ marginBottom: '14px' }}>
            Notifications
          </h2>

          <div className="list-row">
            <span style={{ fontSize: '16px' }}>
              📢
            </span>

            <div>
              <div className="task-title">
                Staff meeting moved to 3:30 PM
              </div>

              <div className="task-meta">
                Admin · 12 min ago
              </div>
            </div>
          </div>

          <div className="list-row">
            <span style={{ fontSize: '16px' }}>
              💬
            </span>

            <div>
              <div className="task-title">
                New message from Ahmed&apos;s parent
              </div>

              <div className="task-meta">
                Parent app · 40 min ago
              </div>
            </div>
          </div>

          <div className="list-row">
            <span style={{ fontSize: '16px' }}>
              📅
            </span>

            <div>
              <div className="task-title">
                PTM slot booked for tomorrow
              </div>

              <div className="task-meta">
                System · 1 hr ago
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}