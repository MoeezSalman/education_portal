'use client'

import { useState } from 'react'

import AdminSidebar, {
  type AdminPageType,
} from './AdminSidebar'

import {
  AdminDataProvider,
} from './AdminDataContext'

import AdminTopbar from './AdminTopbar'

import AdminDashboard from './pages/AdminDashboard'
import UserManagement from './pages/UserManagement'
import ClassSections from './pages/ClassSections'
import AttendanceOverview from './pages/AttendanceOverview'
import ExamsResults from './pages/ExamsResults'
import Announcements from './pages/Announcements'
import AnalyticsReports from './pages/AnalyticsReports'
import AdminSettings from './pages/AdminSettings'

const pageTitles: Record<
  AdminPageType,
  {
    title: string
    subtitle: string
  }
> = {
  dashboard: {
    title: 'Good morning, Ayesha',
    subtitle:
      'Thursday, 13 August · Riverdale Campus',
  },

  users: {
    title: 'User management',
    subtitle:
      'Add, edit and manage teachers, parents and students',
  },

  classes: {
    title: 'Class & section management',
    subtitle:
      'Create classes, assign teachers and generate rosters',
  },

  attendance: {
    title: 'Attendance overview',
    subtitle:
      'Daily and monthly analytics, manual correction',
  },

  exams: {
    title: 'Exam & result management',
    subtitle:
      'Create exams, upload datesheets, approve report cards',
  },

  announcements: {
    title: 'Announcements',
    subtitle:
      'Send messages and push notifications to users',
  },

  analytics: {
    title: 'Analytics & reports',
    subtitle:
      'Insights by class, teacher and subject',
  },

  settings: {
    title: 'Settings',
    subtitle:
      'Branding, notifications and integration setup',
  },
}

export default function AdminPortal() {
  const [activePage, setActivePage] =
    useState<AdminPageType>('dashboard')

  const [darkMode, setDarkMode] =
    useState(false)

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  const currentPage =
    pageTitles[activePage]

  const handlePageChange = (
    page: AdminPageType
  ) => {
    setActivePage(page)
    setSidebarOpen(false)
  }

return (
  <AdminDataProvider>
    <div
      className="admin-portal"
      data-theme={
        darkMode ? 'dark' : 'light'
      }
    >
      <div className="shell">

        {/* ================= SIDEBAR ================= */}

        <AdminSidebar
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

        {/* ================= MAIN CONTENT ================= */}

        <main className="main">

          {/* ================= TOPBAR ================= */}

          <AdminTopbar
            title={currentPage.title}
            subtitle={currentPage.subtitle}
            onMenuClick={() =>
              setSidebarOpen(!sidebarOpen)
            }
          />

          {/* ================= PAGE CONTENT ================= */}

          <div className="content">

            {activePage === 'dashboard' && (
              <AdminDashboard />
            )}

            {activePage === 'users' && (
              <UserManagement />
            )}

            {activePage === 'classes' && (
              <ClassSections />
            )}

            {activePage === 'attendance' && (
              <AttendanceOverview />
            )}

            {activePage === 'exams' && (
              <ExamsResults />
            )}

            {activePage === 'announcements' && (
              <Announcements />
            )}

            {activePage === 'analytics' && (
              <AnalyticsReports />
            )}

            {activePage === 'settings' && (
              <AdminSettings />
            )}

          </div>
        </main>
      </div>
    </div>

  </AdminDataProvider>
  )
}