'use client'

import { useState } from 'react'

interface Notification {
  id: number
  title: string
  message: string
  time: string
  icon: string
  unread: boolean
  background: string
  color: string
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: 'Admin announcement',
    message:
      'Staff meeting moved from 3:00 PM to 3:30 PM in the main hall today.',
    time: '12 min ago',
    icon: '📢',
    unread: true,
    background: 'var(--ink-green-soft)',
    color: 'var(--ink-green)',
  },
  {
    id: 2,
    title: 'New message',
    message:
      "Ahmed Bilal's parent sent a message regarding tomorrow's PTM.",
    time: '40 min ago',
    icon: '💬',
    unread: true,
    background: 'var(--chalk-coral-soft)',
    color: 'var(--chalk-coral)',
  },
  {
    id: 3,
    title: 'Meeting booked',
    message:
      'A PTM slot was booked for Hina Fatima — Friday, 11:15 AM.',
    time: '1 hr ago',
    icon: '📅',
    unread: false,
    background: 'var(--gold-soft)',
    color: 'var(--gold)',
  },
  {
    id: 4,
    title: 'Attendance synced',
    message:
      'Daily attendance for Grade 8A was sent to all parents successfully.',
    time: '2 hr ago',
    icon: '✓',
    unread: false,
    background: 'var(--ink-green-soft)',
    color: 'var(--ink-green)',
  },
  {
    id: 5,
    title: 'Absentee alert',
    message:
      'Zainab Aslam was marked absent — WhatsApp alert sent to guardian.',
    time: '3 hr ago',
    icon: '⚠',
    unread: false,
    background: 'var(--chalk-coral-soft)',
    color: 'var(--chalk-coral)',
  },
]

export default function Notifications() {
  const [notifications, setNotifications] =
    useState<Notification[]>(
      initialNotifications
    )

  const handleNotificationClick = (
    id: number
  ) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              unread: false,
            }
          : notification
      )
    )
  }

  return (
    <section
      className="page active"
      id="notifications"
    >
      {/* ================= HEADER ================= */}

      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 06
          </span>

          <h2>
            Notifications
          </h2>
        </div>
      </div>

      {/* ================= NOTIFICATIONS ================= */}

      {notifications.map((notification) => (
        <button
          key={notification.id}
          type="button"
          className={`notif-item ${
            notification.unread
              ? 'unread'
              : ''
          }`}
          onClick={() =>
            handleNotificationClick(
              notification.id
            )
          }
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          <div
            className="notif-ic"
            style={{
              background:
                notification.background,
              color: notification.color,
            }}
          >
            {notification.icon}
          </div>

          <div
            style={{
              flex: 1,
            }}
          >
            <h4>
              {notification.title}
            </h4>

            <p>
              {notification.message}
            </p>
          </div>

          <div className="notif-time">
            {notification.time}
          </div>
        </button>
      ))}
    </section>
  )
}