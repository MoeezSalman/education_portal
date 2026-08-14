'use client'

import { useState } from 'react'
import { useAdminData } from '../AdminDataContext'

interface DashboardAnnouncement {
  id: number
  title: string
  message: string
  priority: 'Normal' | 'Important' | 'Urgent'
  createdAt: string
}

export default function AdminDashboard() {
  const { announcements } = useAdminData()

  const [announcementModalOpen, setAnnouncementModalOpen] =
    useState(false)

  const [newAnnouncement, setNewAnnouncement] =
    useState<DashboardAnnouncement | null>(null)

  const [announcementTitle, setAnnouncementTitle] =
    useState('')

  const [announcementMessage, setAnnouncementMessage] =
    useState('')

  const [announcementPriority, setAnnouncementPriority] =
    useState<DashboardAnnouncement['priority']>('Normal')

  const [announcementError, setAnnouncementError] =
    useState('')

  const openAnnouncementModal = () => {
    setAnnouncementTitle('')
    setAnnouncementMessage('')
    setAnnouncementPriority('Normal')
    setAnnouncementError('')
    setAnnouncementModalOpen(true)
  }

  const closeAnnouncementModal = () => {
    setAnnouncementModalOpen(false)
    setAnnouncementError('')
  }

  const saveAnnouncement = () => {
    const title = announcementTitle.trim()
    const message = announcementMessage.trim()

    if (!title) {
      setAnnouncementError('Please enter an announcement title.')
      return
    }

    if (!message) {
      setAnnouncementError('Please enter the announcement message.')
      return
    }

    const announcement: DashboardAnnouncement = {
      id: Date.now(),
      title,
      message,
      priority: announcementPriority,
      createdAt: new Date().toLocaleString(),
    }

    setNewAnnouncement(announcement)

    setAnnouncementModalOpen(false)
    setAnnouncementTitle('')
    setAnnouncementMessage('')
    setAnnouncementPriority('Normal')
    setAnnouncementError('')
  }

  /*
   * Keep the existing context announcements available.
   * The locally-created announcement is displayed immediately
   * without changing any of your existing components.
   */
  const contextAnnouncements = Array.isArray(announcements)
    ? announcements
    : []

  return (
    <section className="page active">

      {/* ================= HEADER ================= */}

      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 01
          </span>

          <h2>
            School overview
          </h2>
        </div>

        <button
          className="btn btn-primary"
          type="button"
          onClick={openAnnouncementModal}
        >
          + Add announcement
        </button>
      </div>


      {/* ================= NEW ANNOUNCEMENT PREVIEW ================= */}

      {newAnnouncement && (
        <div
          className="card"
          style={{
            marginBottom: '20px',
            padding: '18px 20px',
            borderLeft:
              newAnnouncement.priority === 'Urgent'
                ? '4px solid var(--chalk-coral)'
                : newAnnouncement.priority === 'Important'
                ? '4px solid var(--gold)'
                : '4px solid var(--ink-green)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '18px',
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '7px',
                  flexWrap: 'wrap',
                }}
              >
                <span className="eyebrow">
                  New announcement
                </span>

                <span
                  className={
                    newAnnouncement.priority === 'Urgent'
                      ? 'pill'
                      : newAnnouncement.priority === 'Important'
                      ? 'pill gold'
                      : 'pill green'
                  }
                >
                  {newAnnouncement.priority}
                </span>
              </div>

              <div className="task-title">
                {newAnnouncement.title}
              </div>

              <div
                className="task-meta"
                style={{
                  marginTop: '6px',
                  lineHeight: 1.6,
                }}
              >
                {newAnnouncement.message}
              </div>

              <div
                style={{
                  marginTop: '9px',
                  fontSize: '11px',
                  opacity: 0.65,
                }}
              >
                Created just now · {newAnnouncement.createdAt}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setNewAnnouncement(null)}
              aria-label="Dismiss announcement"
              style={{
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontSize: '18px',
                opacity: 0.6,
                padding: '2px 5px',
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}


      {/* ================= CONTEXT ANNOUNCEMENTS ================= */}

      {contextAnnouncements.length > 0 && (
        <div
          className="card"
          style={{
            marginBottom: '20px',
            padding: '18px 20px',
          }}
        >
          <span className="eyebrow">
            Announcements
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Recent announcements
          </h2>

          <div>
            {contextAnnouncements
              .slice(0, 3)
              .map((announcement: any, index: number) => (
                <div
                  key={
                    announcement?.id ??
                    announcement?._id ??
                    index
                  }
                  className="list-row"
                >
                  <div className="mini-avatar">
                    📢
                  </div>

                  <div
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <div className="task-title">
                      {announcement?.title ??
                        announcement?.subject ??
                        'Announcement'}
                    </div>

                    <div className="task-meta">
                      {announcement?.message ??
                        announcement?.content ??
                        announcement?.description ??
                        ''}
                    </div>
                  </div>

                  <span className="pill green">
                    Active
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}


      {/* ================= STATISTICS ================= */}

      <div className="grid grid-4">

        <div className="card stat-card">
          <div className="top">
            <span className="lbl">
              Total students
            </span>

            <div
              className="icon-badge"
              style={{
                background:
                  'var(--ink-green-soft)',
              }}
            >
              🎓
            </div>
          </div>

          <div className="val">
            1,248
          </div>

          <span className="trend up">
            ↑ 8.4%
          </span>
        </div>


        <div className="card stat-card">
          <div className="top">
            <span className="lbl">
              Total teachers
            </span>

            <div
              className="icon-badge"
              style={{
                background:
                  'var(--gold-soft)',
              }}
            >
              👩‍🏫
            </div>
          </div>

          <div className="val">
            86
          </div>

          <span className="trend up">
            ↑ 4 new
          </span>
        </div>


        <div className="card stat-card">
          <div className="top">
            <span className="lbl">
              Attendance today
            </span>

            <div
              className="icon-badge"
              style={{
                background:
                  'var(--ink-green-soft)',
              }}
            >
              ✓
            </div>
          </div>

          <div className="val">
            94.2%
          </div>

          <span className="trend up">
            ↑ 2.1%
          </span>
        </div>


        <div className="card stat-card">
          <div className="top">
            <span className="lbl">
              Pending requests
            </span>

            <div
              className="icon-badge"
              style={{
                background:
                  'var(--chalk-coral-soft)',
              }}
            >
              !
            </div>
          </div>

          <div className="val">
            12
          </div>

          <span className="trend warn">
            Needs review
          </span>
        </div>

      </div>


      {/* ================= SECONDARY GRID ================= */}

      <div
        className="grid grid-2"
        style={{
          marginTop: '20px',
        }}
      >

        {/* SCHOOL PERFORMANCE */}

        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Performance
          </span>

          <h2
            style={{
              marginBottom: '18px',
            }}
          >
            School performance
          </h2>

          <div className="bar-chart">

            <div className="bar">
              <div
                className="stem"
                style={{
                  height: '78%',
                }}
              />

              <span>
                Grade 6
              </span>
            </div>


            <div className="bar">
              <div
                className="stem"
                style={{
                  height: '62%',
                }}
              />

              <span>
                Grade 7
              </span>
            </div>


            <div className="bar">
              <div
                className="stem"
                style={{
                  height: '88%',
                }}
              />

              <span>
                Grade 8
              </span>
            </div>


            <div className="bar">
              <div
                className="stem"
                style={{
                  height: '71%',
                }}
              />

              <span>
                Grade 9
              </span>
            </div>


            <div className="bar">
              <div
                className="stem"
                style={{
                  height: '92%',
                }}
              />

              <span>
                Grade 10
              </span>
            </div>

          </div>
        </div>


        {/* RECENT ACTIVITY */}

        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Live updates
          </span>

          <h2
            style={{
              marginBottom: '8px',
            }}
          >
            Recent activity
          </h2>


          {/* Newly created announcement */}

          {newAnnouncement && (
            <div className="list-row">
              <div className="mini-avatar">
                📢
              </div>

              <div
                style={{
                  flex: 1,
                }}
              >
                <div className="task-title">
                  {newAnnouncement.title}
                </div>

                <div className="task-meta">
                  Announcement created just now
                </div>
              </div>

              <span className="pill green">
                New
              </span>
            </div>
          )}


          <div className="list-row">
            <div className="mini-avatar">
              AK
            </div>

            <div
              style={{
                flex: 1,
              }}
            >
              <div className="task-title">
                New student registered
              </div>

              <div className="task-meta">
                Ahmed Khan · Grade 8A
              </div>
            </div>

            <span className="pill green">
              New
            </span>
          </div>


          <div className="list-row">
            <div className="mini-avatar">
              MR
            </div>

            <div
              style={{
                flex: 1,
              }}
            >
              <div className="task-title">
                Teacher attendance updated
              </div>

              <div className="task-meta">
                Ms. Rehman · Grade 8
              </div>
            </div>

            <span className="pill gold">
              Today
            </span>
          </div>


          <div className="list-row">
            <div className="mini-avatar">
              EX
            </div>

            <div
              style={{
                flex: 1,
              }}
            >
              <div className="task-title">
                Exam results published
              </div>

              <div className="task-meta">
                Mid-term examinations
              </div>
            </div>

            <span className="pill green">
              Done
            </span>
          </div>

        </div>
      </div>


      {/* ================= BOTTOM SECTION ================= */}

      <div
        className="grid grid-2"
        style={{
          marginTop: '20px',
        }}
      >

        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Quick overview
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Today's attendance
          </h2>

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
              <b>
                94%
              </b>

              <span>
                Present
              </span>
            </div>
          </div>
        </div>


        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Upcoming
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Important events
          </h2>

          <div className="ptm-strip">

            <div className="ptm-card">
              <div className="day">
                18
              </div>

              <div className="mo">
                August
              </div>

              <div
                style={{
                  marginTop: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                Parent-teacher meeting
              </div>
            </div>


            <div className="ptm-card">
              <div className="day">
                22
              </div>

              <div className="mo">
                August
              </div>

              <div
                style={{
                  marginTop: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                Staff meeting
              </div>
            </div>


            <div className="ptm-card">
              <div className="day">
                28
              </div>

              <div className="mo">
                August
              </div>

              <div
                style={{
                  marginTop: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                Result submission
              </div>
            </div>

          </div>
        </div>

      </div>


      {/* ===================================================== */}
      {/* ADD ANNOUNCEMENT MODAL                                */}
      {/* ===================================================== */}

      {announcementModalOpen && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeAnnouncementModal()
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            background:
              'rgba(25, 35, 30, 0.45)',
            backdropFilter:
              'blur(5px)',
          }}
        >
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: '560px',
              padding: '28px',
              borderRadius: '18px',
              boxShadow:
                '0 24px 70px rgba(0,0,0,0.18)',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >

            {/* MODAL HEADER */}

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '20px',
                marginBottom: '24px',
              }}
            >
              <div>
                <span className="eyebrow">
                  Communication
                </span>

                <h2
                  style={{
                    marginTop: '6px',
                    marginBottom: '6px',
                  }}
                >
                  New announcement
                </h2>

                <p
                  style={{
                    margin: 0,
                    fontSize: '13px',
                    opacity: 0.65,
                    lineHeight: 1.5,
                  }}
                >
                  Create an announcement for your school community.
                </p>
              </div>

              <button
                type="button"
                onClick={closeAnnouncementModal}
                aria-label="Close announcement modal"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border:
                    '1px solid var(--border)',
                  background:
                    'var(--surface)',
                  cursor: 'pointer',
                  fontSize: '20px',
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>


            {/* TITLE */}

            <div
              style={{
                marginBottom: '18px',
              }}
            >
              <label
                htmlFor="announcement-title"
                style={{
                  display: 'block',
                  marginBottom: '7px',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                Announcement title
              </label>

              <input
                id="announcement-title"
                type="text"
                value={announcementTitle}
                onChange={(event) =>
                  setAnnouncementTitle(event.target.value)
                }
                placeholder="e.g. Parent-teacher meeting"
                autoFocus
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border:
                    '1px solid var(--border)',
                  background:
                    'var(--surface)',
                  color:
                    'var(--ink)',
                  outline: 'none',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                }}
              />
            </div>


            {/* MESSAGE */}

            <div
              style={{
                marginBottom: '18px',
              }}
            >
              <label
                htmlFor="announcement-message"
                style={{
                  display: 'block',
                  marginBottom: '7px',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                Message
              </label>

              <textarea
                id="announcement-message"
                value={announcementMessage}
                onChange={(event) =>
                  setAnnouncementMessage(event.target.value)
                }
                placeholder="Write your announcement here..."
                rows={5}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  resize: 'vertical',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border:
                    '1px solid var(--border)',
                  background:
                    'var(--surface)',
                  color:
                    'var(--ink)',
                  outline: 'none',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                  lineHeight: 1.5,
                }}
              />
            </div>


            {/* PRIORITY */}

            <div
              style={{
                marginBottom: '20px',
              }}
            >
              <label
                htmlFor="announcement-priority"
                style={{
                  display: 'block',
                  marginBottom: '7px',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                Priority
              </label>

              <select
                id="announcement-priority"
                value={announcementPriority}
                onChange={(event) =>
                  setAnnouncementPriority(
                    event.target.value as DashboardAnnouncement['priority']
                  )
                }
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border:
                    '1px solid var(--border)',
                  background:
                    'var(--surface)',
                  color:
                    'var(--ink)',
                  outline: 'none',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                <option value="Normal">
                  Normal
                </option>

                <option value="Important">
                  Important
                </option>

                <option value="Urgent">
                  Urgent
                </option>
              </select>
            </div>


            {/* ERROR */}

            {announcementError && (
              <div
                style={{
                  marginBottom: '16px',
                  padding: '11px 13px',
                  borderRadius: '9px',
                  background:
                    'var(--chalk-coral-soft)',
                  fontSize: '12px',
                  lineHeight: 1.4,
                }}
              >
                {announcementError}
              </div>
            )}


            {/* ACTIONS */}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
              }}
            >
              <button
                type="button"
                className="btn"
                onClick={closeAnnouncementModal}
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={saveAnnouncement}
              >
                Create announcement
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  )
}