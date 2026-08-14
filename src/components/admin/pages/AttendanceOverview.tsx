'use client'

import { useState } from 'react'

type AttendanceView =
  | 'daily'
  | 'monthly'

interface AttendanceRow {
  initials: string
  name: string
  className: string
  status:
    | 'Present'
    | 'Absent'
    | 'Leave'
    | 'Not marked'
  markedBy: string
}

const dailyRows: AttendanceRow[] = [
  {
    initials: 'AB',
    name: 'Ahmed Bilal',
    className: 'Grade 8A',
    status: 'Present',
    markedBy: 'S. Rehman',
  },
  {
    initials: 'HF',
    name: 'Hina Fatima',
    className: 'Grade 8C',
    status: 'Absent',
    markedBy: 'H. Fatima',
  },
  {
    initials: 'ZA',
    name: 'Zainab Aslam',
    className: 'Grade 8A',
    status: 'Leave',
    markedBy: 'S. Rehman',
  },
  {
    initials: 'UT',
    name: 'Usman Tariq',
    className: 'Grade 7B',
    status: 'Not marked',
    markedBy: '—',
  },
]

const monthlyRows: AttendanceRow[] = [
  {
    initials: 'AB',
    name: 'Ahmed Bilal',
    className: 'Grade 8A',
    status: 'Present',
    markedBy: '94% monthly',
  },
  {
    initials: 'HF',
    name: 'Hina Fatima',
    className: 'Grade 8C',
    status: 'Absent',
    markedBy: '91% monthly',
  },
  {
    initials: 'ZA',
    name: 'Zainab Aslam',
    className: 'Grade 8A',
    status: 'Leave',
    markedBy: '96% monthly',
  },
  {
    initials: 'UT',
    name: 'Usman Tariq',
    className: 'Grade 7B',
    status: 'Present',
    markedBy: '89% monthly',
  },
]

export default function AttendanceOverview() {

  const [view, setView] =
    useState<AttendanceView>('daily')

  const isDaily =
    view === 'daily'

  const stats = isDaily
    ? {
        present: '1,207',
        presentPercent: '94% of total',
        absent: '58',
        absentPercent: '4.5%',
        leave: '19',
        leavePercent: '1.5%',
        notMarked: '3',
        notMarkedText:
          'Needs correction',
      }
    : {
        present: '24,182',
        presentPercent:
          '92.8% monthly',
        absent: '1,104',
        absentPercent:
          '4.2% monthly',
        leave: '672',
        leavePercent:
          '2.6% monthly',
        notMarked: '104',
        notMarkedText:
          'Across 31 days',
      }

  const rows =
    isDaily
      ? dailyRows
      : monthlyRows

  return (
    <section className="page">

      {/* HEADER */}
      <div className="section-head">

        <div>

          <span className="eyebrow">
            Module 04
          </span>

          <h2>
            Attendance overview
          </h2>

          <p
            style={{
              marginTop: '5px',
              fontSize: '12px',
              color:
                'var(--ink-faint)',
            }}
          >
            {isDaily
              ? 'Today · School-wide attendance'
              : 'Current month · School-wide attendance'}
          </p>

        </div>


        {/* DAILY / MONTHLY */}
        <div
          style={{
            display: 'flex',
            background:
              'var(--bg-soft)',
            border:
              '1px solid var(--rule-strong)',
            borderRadius: '999px',
            padding: '3px',
          }}
        >

          <button
            type="button"
            className={`chip-select ${
              view === 'daily'
                ? 'active'
                : ''
            }`}
            style={{
              border: 'none',
            }}
            onClick={() =>
              setView('daily')
            }
          >
            Daily
          </button>

          <button
            type="button"
            className={`chip-select ${
              view === 'monthly'
                ? 'active'
                : ''
            }`}
            style={{
              border: 'none',
            }}
            onClick={() =>
              setView('monthly')
            }
          >
            Monthly
          </button>

        </div>

      </div>


      {/* ACTIVE VIEW INDICATOR */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          marginBottom: '18px',
          display: 'flex',
          justifyContent:
            'space-between',
          alignItems: 'center',
        }}
      >

        <span
          style={{
            fontSize: '12px',
            color:
              'var(--ink-soft)',
          }}
        >
          Viewing{' '}
          <b>
            {isDaily
              ? 'daily attendance'
              : 'monthly attendance'}
          </b>
        </span>

        <span className="pill green">
          {isDaily
            ? 'Today'
            : 'Monthly summary'}
        </span>

      </div>


      {/* STAT CARDS */}
      <div
        className="grid grid-4"
        style={{
          marginBottom: '18px',
        }}
      >

        <div className="card stat-card">

          <div className="lbl">
            Present
          </div>

          <div className="val">
            {stats.present}
          </div>

          <span className="trend up">
            {stats.presentPercent}
          </span>

        </div>


        <div className="card stat-card">

          <div className="lbl">
            Absent
          </div>

          <div className="val">
            {stats.absent}
          </div>

          <span className="trend warn">
            {stats.absentPercent}
          </span>

        </div>


        <div className="card stat-card">

          <div className="lbl">
            Leave
          </div>

          <div className="val">
            {stats.leave}
          </div>

          <span className="trend warn">
            {stats.leavePercent}
          </span>

        </div>


        <div className="card stat-card">

          <div className="lbl">
            Not marked
          </div>

          <div className="val">
            {stats.notMarked}
          </div>

          <span className="trend warn">
            {stats.notMarkedText}
          </span>

        </div>

      </div>


      {/* ATTENDANCE TABLE */}
      <div
        className="card"
        style={{
          padding: '10px 18px',
        }}
      >

        <div
          style={{
            overflowX: 'auto',
          }}
        >

          <table>

            <thead>

              <tr>
                <th>
                  Student
                </th>

                <th>
                  Class
                </th>

                <th>
                  Status
                </th>

                <th>
                  Marked by
                </th>

                <th></th>
              </tr>

            </thead>


            <tbody>

              {rows.map((row) => (

                <tr key={row.name}>

                  <td
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems:
                        'center',
                    }}
                  >

                    <div className="mini-avatar">
                      {row.initials}
                    </div>

                    {row.name}

                  </td>

                  <td>
                    {row.className}
                  </td>

                  <td>

                    <span
                      className={
                        row.status ===
                        'Present'
                          ? 'pill green'
                          : row.status ===
                            'Absent'
                          ? 'pill coral'
                          : row.status ===
                            'Leave'
                          ? 'pill gold'
                          : 'pill'
                      }
                    >
                      {row.status}
                    </span>

                  </td>

                  <td>
                    {row.markedBy}
                  </td>

                  <td className="row-actions">

                    <button
                      type="button"
                      className="icon-btn"
                    >
                      ✎
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  )
}