'use client'

import { useEffect, useState } from 'react'

type Method = 'auto' | 'manual'

const rankings = [
  {
    rank: 1,
    name: 'Ahmed Bilal',
    score: 96,
    rankClass: 'r1',
    pill: 'green',
  },
  {
    rank: 2,
    name: 'Maryam Khan',
    score: 91,
    rankClass: 'r2',
    pill: 'green',
  },
  {
    rank: 3,
    name: 'Hina Fatima',
    score: 88,
    rankClass: 'r3',
    pill: 'green',
  },
  {
    rank: 4,
    name: 'Usman Tariq',
    score: 79,
    rankClass: '',
    pill: 'gold',
  },
]

export default function GradesResults() {
  const [selectedMethod, setSelectedMethod] =
    useState<Method>('auto')

  const [copied, setCopied] = useState(false)

  const [imported, setImported] = useState(false)

  useEffect(() => {
  const timer = setTimeout(() => {
    const bars = document.querySelectorAll('.cw-bar')
    const values = document.querySelectorAll('.cw-bar-value')

    bars.forEach((bar) => {
      bar.classList.add('show')
    })

    values.forEach((value) => {
      value.classList.add('show')
    })
  }, 100)

  return () => clearTimeout(timer)
}, [])


  const sheetLink =
    'https://docs.google.com/spreadsheets/d/grade8a-unit-test-2'

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(sheetLink)

      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      alert('Could not copy the link.')
    }
  }

  const handleImport = () => {
    setImported(true)

    setTimeout(() => {
      setImported(false)
    }, 2500)
  }

  return (
    <section
      className="page active"
      id="grades"
    >
      {/* ================= HEADER ================= */}

      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 04
          </span>

          <h2>
            Grades &amp; results
          </h2>
        </div>
      </div>

      {/* ================= RESULT METHOD ================= */}

      <div className="method-tabs">
        <button
          type="button"
          className={`method-tab ${
            selectedMethod === 'auto'
              ? 'sel'
              : ''
          }`}
          onClick={() =>
            setSelectedMethod('auto')
          }
        >
          <h4>
            ⇪ Auto upload
          </h4>

          <p>
            Fill one master Excel sheet and upload it
            here — it converts to CSV and results are
            sent to every parent automatically.
          </p>

          <div className="flow">
            <span>Excel</span>
            <span>→</span>
            <span>CSV</span>
            <span>→</span>
            <span>Parent app</span>
          </div>
        </button>

        <button
          type="button"
          className={`method-tab ${
            selectedMethod === 'manual'
              ? 'sel'
              : ''
          }`}
          onClick={() =>
            setSelectedMethod('manual')
          }
        >
          <h4>
            🔗 Manual — shared sheet
          </h4>

          <p>
            A single Google Sheet is shared with all
            subject teachers, hosted by the class
            incharge, then uploaded to the system.
          </p>

          <div className="flow">
            <span>Google Sheet</span>
            <span>→</span>
            <span>Incharge review</span>
            <span>→</span>
            <span>Upload</span>
          </div>
        </button>
      </div>

      {/* ================= UPLOAD ================= */}

      <div
        className="card"
        style={{
          padding: '22px',
          marginBottom: '20px',
        }}
      >
        <span className="eyebrow">
          Upload
        </span>

        <h2
          style={{
            marginBottom: '6px',
          }}
        >
          Unit Test 2 — Marks sheet
        </h2>

        <p
          style={{
            fontSize: '12.5px',
            color: 'var(--ink-soft)',
          }}
        >
          Drop your completed Excel sheet to
          auto-generate and send results.
        </p>

        <div className="upload-drop">
          ⇪ Drag the marks sheet here, or click to
          browse (.xlsx)
        </div>

        <div className="gsheet-link">
          <input
            type="text"
            value={sheetLink}
            readOnly
          />

          <button
            className="btn btn-ghost"
            type="button"
            onClick={handleCopyLink}
          >
            {copied
              ? 'Copied!'
              : 'Copy link'}
          </button>

          <button
            className="btn btn-primary"
            type="button"
            onClick={handleImport}
          >
            {imported
              ? 'Imported!'
              : 'Import from sheet'}
          </button>
        </div>
      </div>

      {/* ================= ANALYTICS ================= */}

      <div className="grid grid-2">
        {/* CLASS PERFORMANCE */}

        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Analytics
          </span>

          <h2
            style={{
              marginBottom: '16px',
            }}
          >
            Class-wise performance
          </h2>

          <div className="cw-chart-wrap">
            <svg
              className="cw-chart"
              viewBox="0 0 420 214"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient
                  id="cwGradGreen"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    style={{
                      stopColor:
                        'var(--ink-green)',
                    }}
                  />

                  <stop
                    offset="100%"
                    style={{
                      stopColor:
                        'var(--ink-green-soft)',
                    }}
                  />
                </linearGradient>

                <linearGradient
                  id="cwGradCoral"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    style={{
                      stopColor:
                        'var(--chalk-coral)',
                    }}
                  />

                  <stop
                    offset="100%"
                    style={{
                      stopColor:
                        'var(--chalk-coral-soft)',
                    }}
                  />
                </linearGradient>
              </defs>

              {/* Grid lines */}

              <line
                className="cw-grid-line"
                x1="34"
                y1="29"
                x2="404"
                y2="29"
              />

              <line
                className="cw-grid-line"
                x1="34"
                y1="66.5"
                x2="404"
                y2="66.5"
              />

              <line
                className="cw-grid-line"
                x1="34"
                y1="104"
                x2="404"
                y2="104"
              />

              <line
                className="cw-grid-line"
                x1="34"
                y1="141.5"
                x2="404"
                y2="141.5"
              />

              <line
                className="cw-axis-line"
                x1="34"
                y1="179"
                x2="404"
                y2="179"
              />

              {/* Y-axis labels */}

              <text
                className="cw-axis-text"
                x="28"
                y="32"
              >
                100
              </text>

              <text
                className="cw-axis-text"
                x="28"
                y="69.5"
              >
                75
              </text>

              <text
                className="cw-axis-text"
                x="28"
                y="107"
              >
                50
              </text>

              <text
                className="cw-axis-text"
                x="28"
                y="144.5"
              >
                25
              </text>

              <text
                className="cw-axis-text"
                x="28"
                y="182"
              >
                0
              </text>

              {/* Average line */}

              <line
                className="cw-avg-line"
                x1="34"
                y1="61.25"
                x2="404"
                y2="61.25"
              />

              <rect
                className="cw-avg-pill"
                x="304"
                y="3"
                width="100"
                height="19"
                rx="9.5"
              />

              <text
                className="cw-avg-text"
                x="354"
                y="16.5"
              >
                Avg 78.5%
              </text>

              {/* 8A */}

              <rect
                className="cw-bar"
                x="60"
                y="47"
                width="52"
                height="132"
                rx="9"
                fill="url(#cwGradCoral)"
              />

              <text
                className="cw-bar-value accent-coral"
                x="86"
                y="38"
              >
                88%
              </text>

              <text
                className="cw-class-label"
                x="86"
                y="198"
              >
                8A
              </text>

              {/* 8C */}

              <rect
                className="cw-bar"
                x="154"
                y="65"
                width="52"
                height="114"
                rx="9"
                fill="url(#cwGradGreen)"
              />

              <text
                className="cw-bar-value accent-green"
                x="180"
                y="56"
              >
                76%
              </text>

              <text
                className="cw-class-label"
                x="180"
                y="198"
              >
                8C
              </text>

              {/* 7B */}

              <rect
                className="cw-bar"
                x="248"
                y="57.5"
                width="52"
                height="121.5"
                rx="9"
                fill="url(#cwGradGreen)"
              />

              <text
                className="cw-bar-value accent-green"
                x="274"
                y="48.5"
              >
                81%
              </text>

              <text
                className="cw-class-label"
                x="274"
                y="198"
              >
                7B
              </text>

              {/* 7D */}

              <rect
                className="cw-bar"
                x="342"
                y="75.5"
                width="52"
                height="103.5"
                rx="9"
                fill="url(#cwGradGreen)"
              />

              <text
                className="cw-bar-value accent-green"
                x="368"
                y="66.5"
              >
                69%
              </text>

              <text
                className="cw-class-label"
                x="368"
                y="198"
              >
                7D
              </text>
            </svg>
          </div>

          <div className="cw-legend">
            <div className="cw-legend-item">
              <span
                className="cw-legend-dot"
                style={{
                  background:
                    'var(--chalk-coral)',
                }}
              />

              Top performing class
            </div>

            <div className="cw-legend-item">
              <span
                className="cw-legend-dot"
                style={{
                  background:
                    'var(--ink-green)',
                }}
              />

              Other classes
            </div>

            <div className="cw-legend-item">
              <span
                className="cw-legend-dot"
                style={{
                  background: 'var(--gold)',
                }}
              />

              Section average
            </div>
          </div>
        </div>

        {/* ================= RANKING ================= */}

        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Ranking
          </span>

          <h2
            style={{
              marginBottom: '16px',
            }}
          >
            Class position — Grade 8A
          </h2>

          {rankings.map((student) => (
            <div
              className="leaderboard-row"
              key={student.rank}
            >
              <div
                className={`rank-badge ${
                  student.rankClass
                }`}
              >
                {student.rank}
              </div>

              <div
                style={{
                  flex: 1,
                }}
              >
                <div className="stu-name">
                  {student.name}
                </div>

                <div className="score-bar-bg">
                  <div
                    className="score-bar-fg"
                    style={{
                      width: `${student.score}%`,
                    }}
                  />
                </div>
              </div>

              <span
                className={`pill ${
                  student.pill
                }`}
              >
                {student.score}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}