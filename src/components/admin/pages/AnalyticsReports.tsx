'use client'

import { useEffect } from 'react'

interface BarChartProps {
  values: number[]
  labels: string[]
}

function BarChart({
  values,
  labels,
}: BarChartProps) {
  useEffect(() => {
    const bars =
      document.querySelectorAll<HTMLElement>(
        '.analytics-bar-chart .stem'
      )

    bars.forEach((bar) => {
      const height =
        bar.dataset.h ?? '0'

      bar.style.height = '0%'

      requestAnimationFrame(() => {
        bar.style.height = `${height}%`
      })
    })
  }, [])

  return (
    <div className="bar-chart analytics-bar-chart">
      {values.map((value, index) => (
        <div
          className="bar"
          key={labels[index]}
        >
          <div
            className="stem"
            data-h={value}
          />

          <span>
            {labels[index]}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function AnalyticsReports() {
  const handleExportPDF = () => {
    window.print()
  }

  const handleExportExcel = () => {
    const rows = [
      ['Class', 'Average Performance'],
      ['8A', '82%'],
      ['8B', '76%'],
      ['8C', '88%'],
      ['7A', '71%'],
      ['7B', '79%'],
    ]

    const csv = rows
      .map((row) => row.join(','))
      .join('\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url =
      URL.createObjectURL(blob)

    const link =
      document.createElement('a')

    link.href = url
    link.download =
      'ptms-analytics-report.csv'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  return (
    <section
      className="page active"
      id="analytics"
    >
      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 07
          </span>

          <h2>
            Analytics &amp; reports
          </h2>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '10px',
          }}
        >
          <button
            className="btn btn-ghost"
            type="button"
            onClick={handleExportPDF}
          >
            ⇩ Export PDF
          </button>

          <button
            className="btn btn-primary"
            type="button"
            onClick={handleExportExcel}
          >
            ⇩ Export Excel
          </button>
        </div>
      </div>

      {/* PERFORMANCE CHART */}
      <div
        className="card"
        style={{
          padding: '22px',
          marginBottom: '18px',
        }}
      >
        <span className="eyebrow">
          By class
        </span>

        <h2
          style={{
            marginBottom: '10px',
          }}
        >
          Average performance
        </h2>

        <BarChart
          values={[
            82,
            76,
            88,
            71,
            79,
          ]}
          labels={[
            '8A',
            '8B',
            '8C',
            '7A',
            '7B',
          ]}
        />
      </div>

      {/* INFORMATION CARDS */}
      <div className="grid grid-3">
        <div
          className="card"
          style={{
            padding: '18px',
          }}
        >
          <span className="eyebrow">
            Teachers
          </span>

          <h2
            style={{
              marginBottom: '6px',
            }}
          >
            Attendance compliance
          </h2>

          <p
            style={{
              fontSize: '12.5px',
              color: 'var(--ink-soft)',
            }}
          >
            98% of teachers marked
            attendance on time this week.
          </p>
        </div>

        <div
          className="card"
          style={{
            padding: '18px',
          }}
        >
          <span className="eyebrow">
            Subjects
          </span>

          <h2
            style={{
              marginBottom: '6px',
            }}
          >
            Lowest average
          </h2>

          <p
            style={{
              fontSize: '12.5px',
              color: 'var(--ink-soft)',
            }}
          >
            Science trails other subjects
            by 6 points school-wide.
          </p>
        </div>

        <div
          className="card"
          style={{
            padding: '18px',
          }}
        >
          <span className="eyebrow">
            Branches
          </span>

          <h2
            style={{
              marginBottom: '6px',
            }}
          >
            Best performing
          </h2>

          <p
            style={{
              fontSize: '12.5px',
              color: 'var(--ink-soft)',
            }}
          >
            Riverdale Campus leads with 94%
            average attendance.
          </p>
        </div>
      </div>
    </section>
  )
}