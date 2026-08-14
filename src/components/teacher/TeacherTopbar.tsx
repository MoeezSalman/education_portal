'use client'

import { useEffect, useRef, useState } from 'react'

interface SearchResult {
  type: 'Student' | 'Class' | 'Page'
  title: string
  subtitle: string
  page:
    | 'dashboard'
    | 'class'
    | 'attendance'
    | 'grades'
    | 'ptm'
    | 'notifications'
}

interface TeacherTopbarProps {
  title: string
  subtitle: string
  onMenuClick: () => void
  onNotificationsClick: () => void
  onSearchNavigate: (
    page:
      | 'dashboard'
      | 'class'
      | 'attendance'
      | 'grades'
      | 'ptm'
      | 'notifications'
  ) => void
}

const searchData: SearchResult[] = [
  {
    type: 'Student',
    title: 'Ahmed Bilal',
    subtitle: 'Grade 8A · Roll No. 08A-014',
    page: 'class',
  },
  {
    type: 'Student',
    title: 'Hina Fatima',
    subtitle: 'Grade 8C · Roll No. 08C-002',
    page: 'class',
  },
  {
    type: 'Student',
    title: 'Zainab Aslam',
    subtitle: 'Grade 8A · Roll No. 08A-021',
    page: 'class',
  },
  {
    type: 'Student',
    title: 'Usman Tariq',
    subtitle: 'Grade 7B · Roll No. 07B-009',
    page: 'class',
  },
  {
    type: 'Class',
    title: 'Grade 8A',
    subtitle: 'Class management and students',
    page: 'class',
  },
  {
    type: 'Class',
    title: 'Grade 8C',
    subtitle: 'Class management and students',
    page: 'class',
  },
  {
    type: 'Class',
    title: 'Grade 7B',
    subtitle: 'Class management and students',
    page: 'class',
  },
  {
    type: 'Page',
    title: 'Dashboard',
    subtitle: 'Teacher overview and statistics',
    page: 'dashboard',
  },
  {
    type: 'Page',
    title: 'Attendance',
    subtitle: 'Mark and manage attendance',
    page: 'attendance',
  },
  {
    type: 'Page',
    title: 'Grades & Results',
    subtitle: 'Results, performance and rankings',
    page: 'grades',
  },
  {
    type: 'Page',
    title: 'PTM Scheduling',
    subtitle: 'Manage parent teacher meetings',
    page: 'ptm',
  },
  {
    type: 'Page',
    title: 'Notifications',
    subtitle: 'View announcements and alerts',
    page: 'notifications',
  },
]

export default function TeacherTopbar({
  title,
  subtitle,
  onMenuClick,
  onNotificationsClick,
  onSearchNavigate,
}: TeacherTopbarProps) {
  const [searchQuery, setSearchQuery] =
    useState('')

  const [searchOpen, setSearchOpen] =
    useState(false)

  const searchRef =
    useRef<HTMLDivElement>(null)

  const filteredResults = searchData.filter(
    (item) =>
      item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.subtitle
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(
          event.target as Node
        )
      ) {
        setSearchOpen(false)
      }
    }

    document.addEventListener(
      'mousedown',
      handleClickOutside
    )

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      )
    }
  }, [])

  const handleResultClick = (
    result: SearchResult
  ) => {
    onSearchNavigate(result.page)

    setSearchQuery('')
    setSearchOpen(false)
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
        <div
          className="search-wrapper"
          ref={searchRef}
        >
          <div className="search">
            <span>⌕</span>

            <input
              type="text"
              value={searchQuery}
              placeholder="Search students, classes..."
              onFocus={() =>
                setSearchOpen(true)
              }
              onChange={(event) => {
                setSearchQuery(
                  event.target.value
                )

                setSearchOpen(true)
              }}
            />
          </div>

          {searchOpen && searchQuery && (
            <div className="search-results">
              {filteredResults.length > 0 ? (
                filteredResults.map(
                  (result, index) => (
                    <button
                      key={`${result.title}-${index}`}
                      type="button"
                      className="search-result"
                      onClick={() =>
                        handleResultClick(result)
                      }
                    >
                      <div className="search-result-icon">
                        {result.type === 'Student'
                          ? '👤'
                          : result.type === 'Class'
                          ? '🎓'
                          : '▦'}
                      </div>

                      <div className="search-result-info">
                        <b>
                          {result.title}
                        </b>

                        <span>
                          {result.subtitle}
                        </span>
                      </div>

                      <small>
                        {result.type}
                      </small>
                    </button>
                  )
                )
              ) : (
                <div className="search-empty">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>

        <button
          className="bell"
          type="button"
          aria-label="Notifications"
          onClick={onNotificationsClick}
        >
          🔔

          <span className="dot" />
        </button>

        <div
          className="avatar"
          style={{
            width: '38px',
            height: '38px',
          }}
        >
          SR
        </div>
      </div>
    </header>
  )
}