'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type UserRole =
  | 'Teacher'
  | 'Student'
  | 'Parent'

export interface AdminUser {
  id: string
  initials: string
  name: string
  role: UserRole
  classDept: string
  status: 'Active' | 'Pending' | 'Suspended'
  permissions: string
}

export interface AdminAnnouncement {
  id: string
  title: string
  message: string
  audience: string
  time: string
  unread?: boolean
}

export interface AdminClass {
  id: string
  grade: string
  section: string
  teacher: string
  subjects: string
  students: number
  rosterStatus: 'Roster ready' | 'Roster pending'
}

export interface AdminExam {
  id: string
  name: string
  distribution: string
  date: string
}

export interface AdminApproval {
  id: string
  title: string
  meta: string
  status: 'Pending' | 'Approved'
}

export interface AdminNotification {
  id: string
  icon: string
  title: string
  text: string
  time: string
  unread: boolean
}

interface AdminDataContextValue {
  users: AdminUser[]
  announcements: AdminAnnouncement[]
  classes: AdminClass[]
  exams: AdminExam[]
  approvals: AdminApproval[]
  notifications: AdminNotification[]

  addUser: (
    user: Omit<AdminUser, 'id'>
  ) => void

  addUsers: (
    users: Omit<AdminUser, 'id'>[]
  ) => void

  addAnnouncement: (
    announcement: Omit<
      AdminAnnouncement,
      'id' | 'time'
    >
  ) => void

  addClass: (
    newClass: Omit<AdminClass, 'id'>
  ) => void

  updateClassAssignment: (
    classId: string,
    teacher: string,
    subjects: string
  ) => void

  addExam: (
    exam: Omit<AdminExam, 'id'>
  ) => void

  approveAllPending: () => void

  approveSelected: (
    ids: string[]
  ) => void

  markNotificationsRead: () => void

  searchEverything: (
    query: string
  ) => {
    users: AdminUser[]
    classes: AdminClass[]
    announcements: AdminAnnouncement[]
    exams: AdminExam[]
  }
}

const AdminDataContext =
  createContext<AdminDataContextValue | null>(null)

const initialUsers: AdminUser[] = [
  {
    id: 'user-1',
    initials: 'SR',
    name: 'Sana Rehman',
    role: 'Teacher',
    classDept: 'Grade 8A',
    status: 'Active',
    permissions: 'Class teacher',
  },
  {
    id: 'user-2',
    initials: 'MB',
    name: 'Mudassar Baig',
    role: 'Teacher',
    classDept: 'Grade 7B',
    status: 'Active',
    permissions: 'Subject teacher',
  },
  {
    id: 'user-3',
    initials: 'AB',
    name: 'Ahmed Bilal',
    role: 'Student',
    classDept: 'Grade 8A',
    status: 'Active',
    permissions: '—',
  },
  {
    id: 'user-4',
    initials: 'ZA',
    name: 'Zainab Aslam',
    role: 'Parent',
    classDept: 'Guardian of ZA-08',
    status: 'Pending',
    permissions: '—',
  },
  {
    id: 'user-5',
    initials: 'UT',
    name: 'Usman Tariq',
    role: 'Teacher',
    classDept: 'Grade 7 · Front Office',
    status: 'Suspended',
    permissions: 'Front desk',
  },
]

const initialAnnouncements: AdminAnnouncement[] = [
  {
    id: 'announcement-1',
    title: 'Staff meeting rescheduled',
    message:
      'Moved from 3:00 PM to 3:30 PM in the main hall.',
    audience: 'All users',
    time: '12 min ago',
    unread: true,
  },
  {
    id: 'announcement-2',
    title: 'PTM week reminder',
    message:
      'Parent-teacher meetings run 14–17 August this term.',
    audience: 'Parents only',
    time: '2 hr ago',
  },
  {
    id: 'announcement-3',
    title: 'Exam datesheet published',
    message:
      'Mid-Term datesheet is now visible to all classes.',
    audience: 'All users',
    time: '1 day ago',
  },
]

const initialClasses: AdminClass[] = [
  {
    id: 'class-1',
    grade: 'Grade 8',
    section: 'Section A',
    teacher: 'Sana Rehman',
    subjects: 'Maths, Science, English',
    students: 32,
    rosterStatus: 'Roster ready',
  },
  {
    id: 'class-2',
    grade: 'Grade 8',
    section: 'Section C',
    teacher: 'Hina Fatima',
    subjects: 'Maths, Science, English',
    students: 29,
    rosterStatus: 'Roster ready',
  },
  {
    id: 'class-3',
    grade: 'Grade 7',
    section: 'Section B',
    teacher: 'Mudassar Baig',
    subjects: 'Maths, Science, English',
    students: 31,
    rosterStatus: 'Roster pending',
  },
]

const initialExams: AdminExam[] = []

const initialApprovals: AdminApproval[] = [
  {
    id: 'approval-1',
    title: 'Grade 8A — Term 1 report cards',
    meta: '32 submitted by S. Rehman',
    status: 'Pending',
  },
  {
    id: 'approval-2',
    title: 'Grade 7B — Term 1 report cards',
    meta: '31 submitted by M. Baig',
    status: 'Pending',
  },
  {
    id: 'approval-3',
    title: 'Grade 8C — Term 1 report cards',
    meta: 'Approved by admin',
    status: 'Approved',
  },
]

const initialNotifications: AdminNotification[] = [
  {
    id: 'notification-1',
    icon: '📢',
    title: 'Staff meeting rescheduled',
    text:
      'The staff meeting has been moved to 3:30 PM.',
    time: '12 min ago',
    unread: true,
  },
  {
    id: 'notification-2',
    icon: '✎',
    title: 'Datesheet uploaded',
    text:
      'Mid-Term exam datesheet was uploaded.',
    time: '1 hr ago',
    unread: true,
  },
  {
    id: 'notification-3',
    icon: '📢',
    title: 'Announcement sent',
    text:
      'Announcement was sent to all parents.',
    time: '2 hr ago',
    unread: true,
  },
]

function getInitialState<T>(
  key: string,
  fallback: T
): T {
  if (typeof window === 'undefined') {
    return fallback
  }

  try {
    const saved =
      window.localStorage.getItem(key)

    return saved
      ? (JSON.parse(saved) as T)
      : fallback
  } catch {
    return fallback
  }
}

export function AdminDataProvider({
  children,
}: {
  children: ReactNode
}) {
  const [users, setUsers] =
    useState<AdminUser[]>(() =>
      getInitialState(
        'ptms-admin-users',
        initialUsers
      )
    )

  const [announcements, setAnnouncements] =
    useState<AdminAnnouncement[]>(() =>
      getInitialState(
        'ptms-admin-announcements',
        initialAnnouncements
      )
    )

  const [classes, setClasses] =
    useState<AdminClass[]>(() =>
      getInitialState(
        'ptms-admin-classes',
        initialClasses
      )
    )

  const [exams, setExams] =
    useState<AdminExam[]>(() =>
      getInitialState(
        'ptms-admin-exams',
        initialExams
      )
    )

  const [approvals, setApprovals] =
    useState<AdminApproval[]>(() =>
      getInitialState(
        'ptms-admin-approvals',
        initialApprovals
      )
    )

  const [notifications, setNotifications] =
    useState<AdminNotification[]>(() =>
      getInitialState(
        'ptms-admin-notifications',
        initialNotifications
      )
    )

  useEffect(() => {
    localStorage.setItem(
      'ptms-admin-users',
      JSON.stringify(users)
    )
  }, [users])

  useEffect(() => {
    localStorage.setItem(
      'ptms-admin-announcements',
      JSON.stringify(announcements)
    )
  }, [announcements])

  useEffect(() => {
    localStorage.setItem(
      'ptms-admin-classes',
      JSON.stringify(classes)
    )
  }, [classes])

  useEffect(() => {
    localStorage.setItem(
      'ptms-admin-exams',
      JSON.stringify(exams)
    )
  }, [exams])

  useEffect(() => {
    localStorage.setItem(
      'ptms-admin-approvals',
      JSON.stringify(approvals)
    )
  }, [approvals])

  useEffect(() => {
    localStorage.setItem(
      'ptms-admin-notifications',
      JSON.stringify(notifications)
    )
  }, [notifications])

  const addUser = (
    user: Omit<AdminUser, 'id'>
  ) => {
    setUsers((current) => [
      ...current,
      {
        ...user,
        id: `user-${Date.now()}-${Math.random()}`,
      },
    ])
  }

  const addUsers = (
    newUsers: Omit<AdminUser, 'id'>[]
  ) => {
    setUsers((current) => [
      ...current,
      ...newUsers.map((user) => ({
        ...user,
        id: `user-${Date.now()}-${Math.random()}`,
      })),
    ])
  }

  const addAnnouncement = (
    announcement: Omit<
      AdminAnnouncement,
      'id' | 'time'
    >
  ) => {
    const newAnnouncement: AdminAnnouncement = {
      ...announcement,
      id: `announcement-${Date.now()}`,
      time: 'Just now',
      unread: true,
    }

    setAnnouncements((current) => [
      newAnnouncement,
      ...current,
    ])

    setNotifications((current) => [
      {
        id: `notification-${Date.now()}`,
        icon: '📢',
        title: announcement.title,
        text: announcement.message,
        time: 'Just now',
        unread: true,
      },
      ...current,
    ])
  }

  const addClass = (
    newClass: Omit<AdminClass, 'id'>
  ) => {
    setClasses((current) => [
      ...current,
      {
        ...newClass,
        id: `class-${Date.now()}`,
      },
    ])
  }

  const updateClassAssignment = (
    classId: string,
    teacher: string,
    subjects: string
  ) => {
    setClasses((current) =>
      current.map((item) =>
        item.id === classId
          ? {
              ...item,
              teacher,
              subjects,
              rosterStatus: 'Roster ready',
            }
          : item
      )
    )
  }

  const addExam = (
    exam: Omit<AdminExam, 'id'>
  ) => {
    setExams((current) => [
      ...current,
      {
        ...exam,
        id: `exam-${Date.now()}`,
      },
    ])

    setNotifications((current) => [
      {
        id: `notification-${Date.now()}`,
        icon: '✎',
        title: 'New exam created',
        text: exam.name,
        time: 'Just now',
        unread: true,
      },
      ...current,
    ])
  }

  const approveAllPending = () => {
    setApprovals((current) =>
      current.map((item) =>
        item.status === 'Pending'
          ? {
              ...item,
              status: 'Approved',
              meta: 'Approved by admin',
            }
          : item
      )
    )
  }

  // NEW:
  // Approve only the report cards selected
  // inside Exams & Results.
  const approveSelected = (
    ids: string[]
  ) => {
    if (ids.length === 0) return

    setApprovals((current) =>
      current.map((item) =>
        ids.includes(item.id)
          ? {
              ...item,
              status: 'Approved',
              meta: 'Approved by admin',
            }
          : item
      )
    )
  }

  const markNotificationsRead = () => {
    setNotifications((current) =>
      current.map((item) => ({
        ...item,
        unread: false,
      }))
    )
  }

  const searchEverything = (
    query: string
  ) => {
    const q = query
      .trim()
      .toLowerCase()

    if (!q) {
      return {
        users: [],
        classes: [],
        announcements: [],
        exams: [],
      }
    }

    return {
      users: users.filter((item) =>
        [
          item.name,
          item.role,
          item.classDept,
          item.permissions,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ),

      classes: classes.filter((item) =>
        [
          item.grade,
          item.section,
          item.teacher,
          item.subjects,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ),

      announcements:
        announcements.filter((item) =>
          [
            item.title,
            item.message,
            item.audience,
          ]
            .join(' ')
            .toLowerCase()
            .includes(q)
        ),

      exams: exams.filter((item) =>
        [
          item.name,
          item.distribution,
          item.date,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ),
    }
  }

  const value = useMemo(
    () => ({
      users,
      announcements,
      classes,
      exams,
      approvals,
      notifications,

      addUser,
      addUsers,
      addAnnouncement,
      addClass,
      updateClassAssignment,
      addExam,

      approveAllPending,
      approveSelected,

      markNotificationsRead,
      searchEverything,
    }),
    [
      users,
      announcements,
      classes,
      exams,
      approvals,
      notifications,
    ]
  )

  return (
    <AdminDataContext.Provider value={value}>
      {children}
    </AdminDataContext.Provider>
  )
}

export function useAdminData() {
  const context =
    useContext(AdminDataContext)

  if (!context) {
    throw new Error(
      'useAdminData must be used inside AdminDataProvider'
    )
  }

  return context
}