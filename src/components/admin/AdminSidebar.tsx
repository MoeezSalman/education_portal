'use client'

export type AdminPageType =
  | 'dashboard'
  | 'users'
  | 'classes'
  | 'attendance'
  | 'exams'
  | 'announcements'
  | 'analytics'
  | 'settings'

interface AdminSidebarProps {
  activePage: AdminPageType
  onPageChange: (page: AdminPageType) => void
  darkMode: boolean
  setDarkMode: (value: boolean) => void
  sidebarOpen: boolean
  onClose: () => void
}

const navigationItems: {
  id: AdminPageType
  number: string
  icon: string
  label: string
}[] = [
  {
    id: 'dashboard',
    number: '01',
    icon: '◐',
    label: 'Dashboard',
  },
  {
    id: 'users',
    number: '02',
    icon: '☺',
    label: 'User Management',
  },
  {
    id: 'classes',
    number: '03',
    icon: '▤',
    label: 'Class & Sections',
  },
  {
    id: 'attendance',
    number: '04',
    icon: '✓',
    label: 'Attendance',
  },
  {
    id: 'exams',
    number: '05',
    icon: '✎',
    label: 'Exams & Results',
  },
  {
    id: 'announcements',
    number: '06',
    icon: '📢',
    label: 'Announcements',
  },
  {
    id: 'analytics',
    number: '07',
    icon: '▥',
    label: 'Analytics & Reports',
  },
  {
    id: 'settings',
    number: '08',
    icon: '⚙',
    label: 'Settings',
  },
]

export default function AdminSidebar({
  activePage,
  onPageChange,
  darkMode,
  setDarkMode,
  sidebarOpen,
  onClose,
}: AdminSidebarProps) {
  return (
    <aside
      className={`sidebar ${
        sidebarOpen ? 'open' : ''
      }`}
    >
      <div className="sidebar-inner">

        {/* ================= BRAND ================= */}

        <div
          className="brand"
          style={{ justifyContent: 'space-between' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div className="brand-mark">
              P
            </div>

            <div className="brand-text">
              <b>PTMS</b>

              <span>
                Admin Portal
              </span>
            </div>
          </div>

          {/* Mobile-only close button */}
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* ================= ADMIN PROFILE ================= */}

        <div className="teacher-chip">
          <div className="avatar">
            AK
          </div>

          <div className="who">
            <b>Ayesha Khan</b>

            <span>
              Super Admin
            </span>
          </div>
        </div>

        {/* ================= NAVIGATION ================= */}

        <nav className="tabs">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tab-btn ${
                activePage === item.id
                  ? 'active'
                  : ''
              }`}
              onClick={() =>
                onPageChange(item.id)
              }
            >
              <span className="num">
                {item.number}
              </span>

              <span className="ic">
                {item.icon}
              </span>

              {item.label}
            </button>
          ))}
        </nav>

        {/* ================= THEME TOGGLE ================= */}

        <div className="sidebar-foot">
          <button
            className="theme-toggle"
            type="button"
            onClick={() =>
              setDarkMode(!darkMode)
            }
            aria-label="Toggle theme"
          >
            <span>
            {darkMode
            ? 'Chalkboard dark'
            : 'Creamy light'}
            </span>

            <span className="toggle-track">
              <span className="toggle-knob">
                {darkMode
                  ? '☾'
                  : '☀'}
              </span>
            </span>
          </button>
        </div>

      </div>
    </aside>
  )
}