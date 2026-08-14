'use client'

import {
  useEffect,
  useRef,
  useState,
} from 'react'

import { useAdminData } from './AdminDataContext'

interface AdminTopbarProps {
  title: string
  subtitle: string
  onMenuClick: () => void
}

export default function AdminTopbar({
  title,
  subtitle,
  onMenuClick,
}: AdminTopbarProps) {
  const {
    notifications,
    markNotificationsRead,
    searchEverything,
  } = useAdminData()

  const [search, setSearch] =
    useState('')

  const [notificationOpen, setNotificationOpen] =
    useState(false)

  const notificationRef =
    useRef<HTMLDivElement>(null)

  const results =
    searchEverything(search)

  const totalResults =
    results.users.length +
    results.classes.length +
    results.announcements.length +
    results.exams.length

  const unreadCount =
    notifications.filter(
      (item) => item.unread
    ).length

  useEffect(() => {
    const handleOutside = (
      event: MouseEvent
    ) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(
          event.target as Node
        )
      ) {
        setNotificationOpen(false)
      }
    }

    document.addEventListener(
      'mousedown',
      handleOutside
    )

    return () =>
      document.removeEventListener(
        'mousedown',
        handleOutside
      )
  }, [])

  const handleNotificationClick = () => {
    setNotificationOpen(
      !notificationOpen
    )

    if (!notificationOpen) {
      markNotificationsRead()
    }
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-btn"
          onClick={onMenuClick}
          type="button"
          aria-label="Open menu"
        >
          ☰
        </button>

        <div>
          <h1>{title}</h1>

          <p className="sub">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="top-actions">
        {/* SEARCH */}
        <div className="admin-search-wrapper">
          <div className="search admin-search">
            <span>⌕</span>

            <input
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search students, teachers, classes..."
              aria-label="Search"
            />

            {search && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearch('')}
              >
                ×
              </button>
            )}
          </div>

          {search.trim() && (
            <div className="search-results">
              <div className="search-results-top">
                <span>
                  Search results
                </span>

                <b>
                  {totalResults}
                </b>
              </div>

              {totalResults === 0 && (
                <div className="search-empty">
                  No matching records found.
                </div>
              )}

              {results.users.map(
                (user) => (
                  <div
                    className="search-result"
                    key={`user-${user.id}`}
                  >
                    <div className="mini-avatar">
                      {user.initials}
                    </div>

                    <div>
                      <b>{user.name}</b>
                      <span>
                        {user.role} ·{' '}
                        {user.classDept}
                      </span>
                    </div>
                  </div>
                )
              )}

              {results.classes.map(
                (item) => (
                  <div
                    className="search-result"
                    key={`class-${item.id}`}
                  >
                    <div className="search-result-icon">
                      ▤
                    </div>

                    <div>
                      <b>
                        {item.grade}{' '}
                        {item.section}
                      </b>

                      <span>
                        Teacher: {item.teacher}
                      </span>
                    </div>
                  </div>
                )
              )}

              {results.announcements.map(
                (item) => (
                  <div
                    className="search-result"
                    key={`announcement-${item.id}`}
                  >
                    <div className="search-result-icon">
                      📢
                    </div>

                    <div>
                      <b>{item.title}</b>

                      <span>
                        {item.audience}
                      </span>
                    </div>
                  </div>
                )
              )}

              {results.exams.map(
                (item) => (
                  <div
                    className="search-result"
                    key={`exam-${item.id}`}
                  >
                    <div className="search-result-icon">
                      ✎
                    </div>

                    <div>
                      <b>{item.name}</b>

                      <span>
                        {item.distribution}
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* NOTIFICATIONS */}
        <div
          className="notification-wrapper"
          ref={notificationRef}
        >
          <button
            className="bell"
            type="button"
            aria-label="Notifications"
            onClick={handleNotificationClick}
          >
            🔔

            {unreadCount > 0 && (
              <span className="dot" />
            )}
          </button>

          {notificationOpen && (
            <div className="notification-panel">
              <div className="notification-panel-head">
                <div>
                  <span className="eyebrow">
                    Updates
                  </span>

                  <h3>
                    Notifications
                  </h3>
                </div>

                {unreadCount > 0 && (
                  <span className="pill green">
                    {unreadCount} new
                  </span>
                )}
              </div>

              <div className="notification-list">
                {notifications.length ===
                  0 && (
                  <div className="search-empty">
                    No notifications.
                  </div>
                )}

                {notifications.map(
                  (notification) => (
                    <div
                      className={`top-notification ${
                        notification.unread
                          ? 'unread'
                          : ''
                      }`}
                      key={notification.id}
                    >
                      <div className="notif-ic">
                        {notification.icon}
                      </div>

                      <div>
                        <h4>
                          {notification.title}
                        </h4>

                        <p>
                          {notification.text}
                        </p>

                        <span>
                          {notification.time}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        <div
          className="avatar"
          style={{
            width: '38px',
            height: '38px',
          }}
        >
          AD
        </div>
      </div>
    </header>
  )
}