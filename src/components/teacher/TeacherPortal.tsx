'use client'

import { useState } from 'react'

import TeacherSidebar from './TeacherSidebar'
import TeacherTopbar from './TeacherTopbar'

import TeacherDashboard from './pages/TeacherDashboard'
import ClassManagement from './pages/ClassManagement'
import Attendance from './pages/Attendance'
import GradesResults from './pages/GradesResults'
import PTMScheduling from './pages/PTMScheduling'
import Notifications from './pages/Notifications'

export type TeacherPageType =
  | 'dashboard'
  | 'class'
  | 'attendance'
  | 'grades'
  | 'ptm'
  | 'notifications'

const pageTitles: Record<
  TeacherPageType,
  {
    title: string
    subtitle: string
  }
> = {
  dashboard: {
    title: 'Good morning, Ms. Rehman',
    subtitle: 'Thursday, 13 August · Grade 8, Section A & C',
  },

  class: {
    title: 'Class management',
    subtitle: 'View, filter and manage your assigned classes',
  },

  attendance: {
    title: 'Attendance',
    subtitle: 'Mark attendance and notify parents instantly',
  },

  grades: {
    title: 'Grades & results',
    subtitle: 'Auto or manual entry, analytics and rankings',
  },

  ptm: {
    title: 'PTM scheduling',
    subtitle: 'Manage meeting slots and feedback notes',
  },

  notifications: {
    title: 'Notifications',
    subtitle: 'Admin announcements and student alerts',
  },
}

export default function TeacherPortal() {
  const [activePage, setActivePage] =
    useState<TeacherPageType>('dashboard')

  const [darkMode, setDarkMode] =
    useState(false)

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  const currentPage =
    pageTitles[activePage]

  const handlePageChange = (
    page: TeacherPageType
  ) => {
    setActivePage(page)
    setSidebarOpen(false)
  }

  const handleNotificationsClick = () => {
    setActivePage('notifications')
    setSidebarOpen(false)
  }

  return (
    <div
      className="admin-portal teacher-portal"
      data-theme={
        darkMode ? 'dark' : 'light'
      }
    >
      <div className="shell">
        <TeacherSidebar
          activePage={activePage}
          onPageChange={handlePageChange}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          sidebarOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* ================= MOBILE BACKDROP ================= */}

        {sidebarOpen && (
          <div
            className="sidebar-backdrop show"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="main">
            <TeacherTopbar
            title={currentPage.title}
            subtitle={currentPage.subtitle}
            onMenuClick={() =>
                setSidebarOpen(!sidebarOpen)
            }
            onNotificationsClick={
                handleNotificationsClick
            }
            onSearchNavigate={(page) => {
                setActivePage(page)
                setSidebarOpen(false)
            }}
            />

          <div className="content">
            {activePage === 'dashboard' && (
              <TeacherDashboard />
            )}

            {activePage === 'class' && (
              <ClassManagement />
            )}

            {activePage === 'attendance' && (
              <Attendance />
            )}

            {activePage === 'grades' && (
              <GradesResults />
            )}

            {activePage === 'ptm' && (
              <PTMScheduling />
            )}

            {activePage === 'notifications' && (
              <Notifications />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}