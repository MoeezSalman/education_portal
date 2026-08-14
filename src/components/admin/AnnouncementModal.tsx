'use client'

import { useState } from 'react'

import AdminModal from './AdminModal'
import { useAdminData } from './AdminDataContext'

interface AnnouncementModalProps {
  open: boolean
  onClose: () => void
}

export default function AnnouncementModal({
  open,
  onClose,
}: AnnouncementModalProps) {
  const { addAnnouncement } =
    useAdminData()

  const [audience, setAudience] =
    useState('All users')

  const [title, setTitle] =
    useState('')

  const [message, setMessage] =
    useState('')

  const [push, setPush] =
    useState(true)

  const submit = () => {
    if (!title.trim() || !message.trim()) {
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
    setPush(true)

    onClose()
  }

  return (
    <AdminModal
      open={open}
      onClose={onClose}
      eyebrow="Compose"
      title="Send new announcement"
    >
      <div className="field">
        <label>Title</label>

        <input
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          placeholder="Announcement title"
        />
      </div>

      <div className="field">
        <label>Audience</label>

        <select
          value={audience}
          onChange={(event) =>
            setAudience(event.target.value)
          }
        >
          <option>All users</option>
          <option>Teachers only</option>
          <option>Parents only</option>
          <option>Students only</option>
        </select>
      </div>

      <div className="field">
        <label>Message</label>

        <textarea
          value={message}
          onChange={(event) =>
            setMessage(event.target.value)
          }
          placeholder="Write your announcement..."
          rows={5}
          className="admin-textarea"
        />
      </div>

      <div className="setting-row">
        <div>
          <b>
            Push to teacher & parent apps
          </b>

          <span className="d">
            Sends as an in-app notification
          </span>
        </div>

        <button
          type="button"
          className={`switch ${
            push ? 'on' : ''
          }`}
          onClick={() => setPush(!push)}
        >
          <span className="knob" />
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 10,
          marginTop: 8,
        }}
      >
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onClose}
        >
          Cancel
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={submit}
          disabled={
            !title.trim() ||
            !message.trim()
          }
        >
          Send announcement
        </button>
      </div>
    </AdminModal>
  )
}