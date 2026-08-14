import { TeacherPageType } from './TeacherPortal'

interface TeacherSidebarProps {
  activePage: TeacherPageType

  onPageChange: (
    page: TeacherPageType
  ) => void

  darkMode: boolean

  setDarkMode: (
    value: boolean
  ) => void

  sidebarOpen: boolean

  onClose: () => void
}

const navigationItems: {
  id: TeacherPageType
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
    id: 'class',
    number: '02',
    icon: '▤',
    label: 'Class Management',
  },

  {
    id: 'attendance',
    number: '03',
    icon: '✓',
    label: 'Attendance',
  },

  {
    id: 'grades',
    number: '04',
    icon: '✎',
    label: 'Grades & Results',
  },

  {
    id: 'ptm',
    number: '05',
    icon: '◷',
    label: 'PTM Scheduling',
  },

  {
    id: 'notifications',
    number: '06',
    icon: '✉',
    label: 'Notifications',
  },
]

export default function TeacherSidebar({
  activePage,
  onPageChange,
  darkMode,
  setDarkMode,
  sidebarOpen,
  onClose,
}: TeacherSidebarProps) {
  return (
    <aside
      className={`sidebar ${
        sidebarOpen ? 'open' : ''
      }`}
    >
      <div className="sidebar-inner">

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
                Teacher Portal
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

        <div className="teacher-chip">
          <div className="avatar">
            SR
          </div>

          <div className="who">
            <b>
              Ms. Sana Rehman
            </b>

            <span>
              Grade 8 · Class Incharge
            </span>
          </div>
        </div>

        <nav className="tabs">
          {navigationItems.map((item) => (
            <button
              key={item.id}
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

        <div className="sidebar-foot">
          <button
            className="theme-toggle"
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >
            <span>
              {darkMode
                ? 'Chalkboard dark'
                : 'Creamy light'}
            </span>

            <span className="toggle-track">
              <span className="toggle-knob">
                {darkMode ? '☾' : '☀'}
              </span>
            </span>
          </button>
        </div>

      </div>
    </aside>
  )
}