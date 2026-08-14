'use client'

import { useState } from 'react'

type AttendanceStatus = 'P' | 'A' | 'L'
type AttendanceMode = 'Individual' | 'Bulk mark'

interface Student {
  initials: string
  name: string
  rollNo: string
  status: AttendanceStatus
}

const initialStudents: Student[] = [
  {
    initials: 'AB',
    name: 'Ahmed Bilal',
    rollNo: '08A-014',
    status: 'P',
  },
  {
    initials: 'HF',
    name: 'Hina Fatima',
    rollNo: '08A-002',
    status: 'P',
  },
  {
    initials: 'ZA',
    name: 'Zainab Aslam',
    rollNo: '08A-021',
    status: 'A',
  },
  {
    initials: 'UT',
    name: 'Usman Tariq',
    rollNo: '08A-009',
    status: 'L',
  },
  {
    initials: 'MK',
    name: 'Maryam Khan',
    rollNo: '08A-030',
    status: 'P',
  },
]

export default function Attendance() {
  const [mode, setMode] =
    useState<AttendanceMode>('Individual')

  const [students, setStudents] =
    useState<Student[]>(initialStudents)

  const [autoSend, setAutoSend] =
    useState(true)

  const [alertSent, setAlertSent] =
    useState(false)

  const updateAttendance = (
    rollNo: string,
    status: AttendanceStatus
  ) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.rollNo === rollNo
          ? {
              ...student,
              status,
            }
          : student
      )
    )
  }

  const markAllPresent = () => {
    setStudents((currentStudents) =>
      currentStudents.map((student) => ({
        ...student,
        status: 'P',
      }))
    )
  }

  const sendWhatsAppAlert = () => {
    setAlertSent(true)

    setTimeout(() => {
      setAlertSent(false)
    }, 2500)
  }

  const absentStudent = students.find(
    (student) => student.status === 'A'
  )

  return (
    <section
      className="page active"
      id="attendance"
    >
      {/* ================= HEADER ================= */}

      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 03
          </span>

          <h2>
            Attendance
          </h2>
        </div>
      </div>

      {/* ================= ATTENDANCE TOOLBAR ================= */}

      <div className="att-toolbar">
        <div className="seg">
          <button
            type="button"
            className={
              mode === 'Individual'
                ? 'active'
                : ''
            }
            onClick={() =>
              setMode('Individual')
            }
          >
            Individual
          </button>

          <button
            type="button"
            className={
              mode === 'Bulk mark'
                ? 'active'
                : ''
            }
            onClick={() =>
              setMode('Bulk mark')
            }
          >
            Bulk mark
          </button>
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
          >
            Grade 8A ▾
          </button>

          <button
            className="btn btn-primary"
            type="button"
            onClick={markAllPresent}
          >
            Mark all present
          </button>
        </div>
      </div>

      {/* ================= STUDENT ATTENDANCE ================= */}

      <div
        className="card"
        style={{
          padding: '14px 18px',
        }}
      >
        {students.map((student) => (
          <div
            className="student-att-row"
            key={student.rollNo}
          >
            <div className="mini-avatar">
              {student.initials}
            </div>

            <div>
              <div className="stu-name">
                {student.name}
              </div>

              <div className="stu-roll">
                {student.rollNo}
              </div>
            </div>

            <div className="att-toggle">
              <button
                type="button"
                className={`att-opt p ${
                  student.status === 'P'
                    ? 'sel'
                    : ''
                }`}
                onClick={() =>
                  updateAttendance(
                    student.rollNo,
                    'P'
                  )
                }
              >
                P
              </button>

              <button
                type="button"
                className={`att-opt a ${
                  student.status === 'A'
                    ? 'sel'
                    : ''
                }`}
                onClick={() =>
                  updateAttendance(
                    student.rollNo,
                    'A'
                  )
                }
              >
                A
              </button>

              <button
                type="button"
                className={`att-opt l ${
                  student.status === 'L'
                    ? 'sel'
                    : ''
                }`}
                onClick={() =>
                  updateAttendance(
                    student.rollNo,
                    'L'
                  )
                }
              >
                L
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= WHATSAPP ALERT ================= */}

      {absentStudent && (
        <div className="whatsapp-alert">
          <span
            style={{
              fontSize: '22px',
            }}
          >
            📲
          </span>

          <div>
            <b>
              Absent students detected —{' '}
              {absentStudent.name}
            </b>

            <p>
              Send an automatic WhatsApp alert to
              their parent right now.
            </p>
          </div>

          <button
            className="send-btn"
            type="button"
            onClick={sendWhatsAppAlert}
          >
            <span className="pulse" />

            {alertSent
              ? 'WhatsApp alert sent!'
              : 'Send WhatsApp alert'}
          </button>
        </div>
      )}

      {/* ================= AUTO SEND ================= */}

      <div
        className="card auto-send-card"
        style={{
          marginTop: '14px',
        }}
      >
        <div>
          <b
            style={{
              fontSize: '13.5px',
            }}
          >
            Auto-send daily attendance to parents
            (App)
          </b>

          <p
            style={{
              fontSize: '12px',
              color: 'var(--ink-soft)',
              marginTop: '3px',
            }}
          >
            Sends a summary every evening and alerts
            instantly if a student is marked absent.
          </p>
        </div>

        <button
          type="button"
          className={`switch ${
            autoSend ? 'on' : ''
          }`}
          onClick={() =>
            setAutoSend(!autoSend)
          }
          aria-label="Toggle automatic attendance sending"
        >
          <div className="knob" />
        </button>
      </div>
    </section>
  )
}