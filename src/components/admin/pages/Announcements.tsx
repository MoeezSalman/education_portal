'use client'

import { useState } from 'react'
import { useAdminData } from '../AdminDataContext'

export default function Announcements() {

  const {
    announcements,
    addAnnouncement,
  } = useAdminData()

  const [audience, setAudience] =
    useState('All users')

  const [title, setTitle] =
    useState('')

  const [message, setMessage] =
    useState('')

  const [pushEnabled, setPushEnabled] =
    useState(true)

  const [sent, setSent] =
    useState(false)

  const handleSend = () => {

    if (
      !title.trim() ||
      !message.trim()
    ) {
      return
    }

    addAnnouncement({
      title: title.trim(),
      message: message.trim(),
      audience,
      unread: true,
    })

    setTitle('')
    setMessage('')
    setAudience('All users')
    setPushEnabled(true)

    setSent(true)

    window.setTimeout(() => {
      setSent(false)
    }, 2500)
  }

  return (
    <section
      className="page"
      id="announcements"
    >

      {/* HEADER */}
      <div className="section-head">

        <div>

          <span className="eyebrow">
            Module 06
          </span>

          <h2>
            Announcements
          </h2>

        </div>

      </div>


      <div className="grid grid-2">

        {/* COMPOSE */}
        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >

          <span className="eyebrow">
            Compose
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Send new announcement
          </h2>


          <div className="field">

            <label>
              Title
            </label>

            <input
              value={title}
              onChange={(event) =>
                setTitle(
                  event.target.value
                )
              }
              placeholder="Staff meeting rescheduled"
            />

          </div>


          <div className="field">

            <label>
              Audience
            </label>

            <select
              value={audience}
              onChange={(event) =>
                setAudience(
                  event.target.value
                )
              }
            >

              <option>
                All users
              </option>

              <option>
                Teachers only
              </option>

              <option>
                Parents only
              </option>

              <option>
                Students only
              </option>

            </select>

          </div>


          <div className="field">

            <label>
              Message
            </label>

            <textarea
              value={message}
              onChange={(event) =>
                setMessage(
                  event.target.value
                )
              }
              placeholder="Write your announcement..."
              rows={5}
              className="admin-textarea"
            />

          </div>


          <div
            className="setting-row"
            style={{
              border: 'none',
              padding:
                '0 0 14px',
            }}
          >

            <div>

              <b>
                Push to teacher &amp;
                parent apps
              </b>

              <span className="d">
                Sends as an in-app
                notification
              </span>

            </div>


            <button
              type="button"
              className={`switch ${
                pushEnabled
                  ? 'on'
                  : ''
              }`}
              onClick={() =>
                setPushEnabled(
                  !pushEnabled
                )
              }
              aria-label="Toggle push notifications"
            >
              <div className="knob" />
            </button>

          </div>


          <button
            className="btn btn-primary"
            type="button"
            onClick={handleSend}
            disabled={
              !title.trim() ||
              !message.trim()
            }
          >
            Send announcement
          </button>


          {sent && (

            <div
              style={{
                marginTop: '12px',
                fontSize: '12px',
                color:
                  'var(--ink-green)',
                fontWeight: 600,
              }}
            >
              ✓ Announcement sent
              successfully.
            </div>

          )}

        </div>


        {/* HISTORY */}
        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >

          <span className="eyebrow">
            History
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Recent announcements
          </h2>


          {announcements.length ===
            0 && (

            <p
              style={{
                color:
                  'var(--ink-faint)',
                fontSize: '12px',
              }}
            >
              No announcements yet.
            </p>

          )}


          {announcements.map(
            (announcement, index) => (

              <div
                className={`notif-item ${
                  announcement.unread
                    ? 'unread'
                    : ''
                }`}
                key={
                  announcement.id
                }
              >

                <div
                  className="notif-ic"
                  style={{
                    background:
                      index % 3 === 0
                        ? 'var(--ink-green-soft)'
                        : index % 3 === 1
                        ? 'var(--gold-soft)'
                        : 'var(--chalk-coral-soft)',

                    color:
                      index % 3 === 0
                        ? 'var(--ink-green)'
                        : index % 3 === 1
                        ? 'var(--gold)'
                        : 'var(--chalk-coral)',
                  }}
                >
                  📢
                </div>


                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >

                  <h4>
                    {announcement.title}
                  </h4>

                  <p>
                    {announcement.message}
                  </p>

                  <span
                    style={{
                      display:
                        'inline-block',
                      marginTop: '5px',
                      fontSize:
                        '10px',
                      color:
                        'var(--ink-faint)',
                    }}
                  >
                    {announcement.audience}
                  </span>

                </div>


                <div className="notif-time">
                  {announcement.time}
                </div>

              </div>

            )
          )}

        </div>

      </div>

    </section>
  )
}