'use client'

import { useMemo, useState } from 'react'

type UserRole = 'Student' | 'Teacher' | 'Admin'
type UserStatus = 'Active' | 'Inactive'

interface PortalUser {
  id: number
  initials: string
  name: string
  email: string
  role: UserRole
  className?: string
  status: UserStatus
}

const initialUsers: PortalUser[] = [
  {
    id: 1,
    initials: 'AB',
    name: 'Ahmed Bilal',
    email: 'ahmed.bilal@ptms.edu.pk',
    role: 'Student',
    className: 'Grade 8A',
    status: 'Active',
  },
  {
    id: 2,
    initials: 'HF',
    name: 'Hina Fatima',
    email: 'hina.fatima@ptms.edu.pk',
    role: 'Student',
    className: 'Grade 8C',
    status: 'Active',
  },
  {
    id: 3,
    initials: 'SR',
    name: 'Sarah Rehman',
    email: 'sarah.rehman@ptms.edu.pk',
    role: 'Teacher',
    className: 'Grade 8A & 8C',
    status: 'Active',
  },
  {
    id: 4,
    initials: 'AK',
    name: 'Ayesha Khan',
    email: 'ayesha.khan@ptms.edu.pk',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 5,
    initials: 'ZA',
    name: 'Zainab Aslam',
    email: 'zainab.aslam@ptms.edu.pk',
    role: 'Student',
    className: 'Grade 8A',
    status: 'Inactive',
  },
  {
    id: 6,
    initials: 'MT',
    name: 'Muhammad Tariq',
    email: 'm.tariq@ptms.edu.pk',
    role: 'Teacher',
    className: 'Grade 7B',
    status: 'Active',
  },
]

type RoleFilter = 'All' | UserRole

export default function AdminUsers() {
  const [users, setUsers] =
    useState<PortalUser[]>(initialUsers)

  const [search, setSearch] =
    useState('')

  const [activeFilter, setActiveFilter] =
    useState<RoleFilter>('All')

  const [showAddModal, setShowAddModal] =
    useState(false)

  const [editingUser, setEditingUser] =
    useState<PortalUser | null>(null)

  const [deleteUser, setDeleteUser] =
    useState<PortalUser | null>(null)

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'Student' as UserRole,
    className: '',
  })

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.role
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.className
          ?.toLowerCase()
          .includes(search.toLowerCase())

      const matchesFilter =
        activeFilter === 'All' ||
        user.role === activeFilter

      return matchesSearch && matchesFilter
    })
  }, [users, search, activeFilter])

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase()
  }

  const handleAddUser = () => {
    if (
      !newUser.name.trim() ||
      !newUser.email.trim()
    ) {
      return
    }

    const createdUser: PortalUser = {
      id: Date.now(),
      initials: getInitials(newUser.name),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      className:
        newUser.role === 'Admin'
          ? undefined
          : newUser.className || 'Not assigned',
      status: 'Active',
    }

    setUsers((currentUsers) => [
      ...currentUsers,
      createdUser,
    ])

    setNewUser({
      name: '',
      email: '',
      role: 'Student',
      className: '',
    })

    setShowAddModal(false)
  }

  const handleUpdateUser = () => {
    if (!editingUser) return

    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === editingUser.id
          ? editingUser
          : user
      )
    )

    setEditingUser(null)
  }

  const handleToggleStatus = (id: number) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === 'Active'
                  ? 'Inactive'
                  : 'Active',
            }
          : user
      )
    )
  }

  const handleDeleteUser = () => {
    if (!deleteUser) return

    setUsers((currentUsers) =>
      currentUsers.filter(
        (user) => user.id !== deleteUser.id
      )
    )

    setDeleteUser(null)
  }

  return (
    <section className="page active" id="users">
      {/* ================= HEADER ================= */}

      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 02
          </span>

          <h2>
            User management
          </h2>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowAddModal(true)}
        >
          + Add user
        </button>
      </div>

      {/* ================= STATS ================= */}

      <div
        className="stats-grid"
        style={{
          marginBottom: '22px',
        }}
      >
        <div className="stat-card">
          <span className="eyebrow">
            Total users
          </span>

          <strong>{users.length}</strong>

          <p>
            Registered portal accounts
          </p>
        </div>

        <div className="stat-card">
          <span className="eyebrow">
            Students
          </span>

          <strong>
            {
              users.filter(
                (user) =>
                  user.role === 'Student'
              ).length
            }
          </strong>

          <p>
            Active and inactive students
          </p>
        </div>

        <div className="stat-card">
          <span className="eyebrow">
            Teachers
          </span>

          <strong>
            {
              users.filter(
                (user) =>
                  user.role === 'Teacher'
              ).length
            }
          </strong>

          <p>
            Teaching staff accounts
          </p>
        </div>

        <div className="stat-card">
          <span className="eyebrow">
            Administrators
          </span>

          <strong>
            {
              users.filter(
                (user) =>
                  user.role === 'Admin'
              ).length
            }
          </strong>

          <p>
            Portal administrators
          </p>
        </div>
      </div>

      {/* ================= CONTROLS ================= */}

      <div
        className="card"
        style={{
          padding: '14px',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}
        >
          <div
            className="search"
            style={{
              minWidth: '260px',
              flex: 1,
            }}
          >
            <span>⌕</span>

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search users..."
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                width: '100%',
                fontFamily: 'inherit',
                color: 'var(--ink)',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            {(
              [
                'All',
                'Student',
                'Teacher',
                'Admin',
              ] as RoleFilter[]
            ).map((filter) => (
              <button
                key={filter}
                type="button"
                className={`chip-select ${
                  activeFilter === filter
                    ? 'active'
                    : ''
                }`}
                onClick={() =>
                  setActiveFilter(filter)
                }
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= USERS TABLE ================= */}

      <div
        className="card"
        style={{
          padding: '8px 10px',
          overflowX: 'auto',
        }}
      >
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Class / Assignment</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div className="mini-avatar">
                      {user.initials}
                    </div>

                    <div>
                      <b>{user.name}</b>

                      <div
                        style={{
                          fontSize: '12px',
                          color:
                            'var(--ink-soft)',
                          marginTop: '2px',
                        }}
                      >
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>

                <td>
                  <span className="pill gold">
                    {user.role}
                  </span>
                </td>

                <td>
                  {user.className || '—'}
                </td>

                <td>
                  <button
                    type="button"
                    className={`pill ${
                      user.status === 'Active'
                        ? 'green'
                        : 'gold'
                    }`}
                    style={{
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                    onClick={() =>
                      handleToggleStatus(user.id)
                    }
                  >
                    {user.status}
                  </button>
                </td>

                <td className="row-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    title="Edit user"
                    onClick={() =>
                      setEditingUser({
                        ...user,
                      })
                    }
                  >
                    ✎
                  </button>

                  <button
                    type="button"
                    className="icon-btn danger"
                    title="Remove user"
                    onClick={() =>
                      setDeleteUser(user)
                    }
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: 'var(--ink-soft)',
                  }}
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ================= ADD USER MODAL ================= */}

      {showAddModal && (
        <div className="modal-backdrop">
          <div
            className="card"
            style={{
              width: 'min(520px, 92vw)',
              padding: '28px',
              position: 'relative',
            }}
          >
            <button
              type="button"
              className="icon-btn"
              onClick={() =>
                setShowAddModal(false)
              }
              style={{
                position: 'absolute',
                right: '18px',
                top: '18px',
              }}
            >
              ✕
            </button>

            <span className="eyebrow">
              New portal account
            </span>

            <h2
              style={{
                marginBottom: '22px',
              }}
            >
              Add new user
            </h2>

            <div
              style={{
                display: 'grid',
                gap: '14px',
              }}
            >
              <input
                className="admin-input"
                type="text"
                placeholder="Full name"
                value={newUser.name}
                onChange={(event) =>
                  setNewUser({
                    ...newUser,
                    name: event.target.value,
                  })
                }
              />

              <input
                className="admin-input"
                type="email"
                placeholder="Email address"
                value={newUser.email}
                onChange={(event) =>
                  setNewUser({
                    ...newUser,
                    email: event.target.value,
                  })
                }
              />

              <select
                className="admin-input"
                value={newUser.role}
                onChange={(event) =>
                  setNewUser({
                    ...newUser,
                    role:
                      event.target
                        .value as UserRole,
                  })
                }
              >
                <option value="Student">
                  Student
                </option>

                <option value="Teacher">
                  Teacher
                </option>

                <option value="Admin">
                  Administrator
                </option>
              </select>

              {newUser.role !== 'Admin' && (
                <input
                  className="admin-input"
                  type="text"
                  placeholder={
                    newUser.role === 'Student'
                      ? 'Class e.g. Grade 8A'
                      : 'Assigned class e.g. Grade 8A'
                  }
                  value={newUser.className}
                  onChange={(event) =>
                    setNewUser({
                      ...newUser,
                      className:
                        event.target.value,
                    })
                  }
                />
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                marginTop: '24px',
              }}
            >
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  setShowAddModal(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleAddUser}
              >
                Add user
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= EDIT USER MODAL ================= */}

      {editingUser && (
        <div className="modal-backdrop">
          <div
            className="card"
            style={{
              width: 'min(520px, 92vw)',
              padding: '28px',
              position: 'relative',
            }}
          >
            <button
              type="button"
              className="icon-btn"
              onClick={() =>
                setEditingUser(null)
              }
              style={{
                position: 'absolute',
                right: '18px',
                top: '18px',
              }}
            >
              ✕
            </button>

            <span className="eyebrow">
              User profile
            </span>

            <h2
              style={{
                marginBottom: '22px',
              }}
            >
              Edit user
            </h2>

            <div
              style={{
                display: 'grid',
                gap: '14px',
              }}
            >
              <input
                className="admin-input"
                value={editingUser.name}
                onChange={(event) =>
                  setEditingUser({
                    ...editingUser,
                    name: event.target.value,
                    initials: getInitials(
                      event.target.value
                    ),
                  })
                }
              />

              <input
                className="admin-input"
                type="email"
                value={editingUser.email}
                onChange={(event) =>
                  setEditingUser({
                    ...editingUser,
                    email: event.target.value,
                  })
                }
              />

              <select
                className="admin-input"
                value={editingUser.role}
                onChange={(event) =>
                  setEditingUser({
                    ...editingUser,
                    role:
                      event.target
                        .value as UserRole,
                  })
                }
              >
                <option value="Student">
                  Student
                </option>

                <option value="Teacher">
                  Teacher
                </option>

                <option value="Admin">
                  Administrator
                </option>
              </select>

              {editingUser.role !== 'Admin' && (
                <input
                  className="admin-input"
                  placeholder="Class / assignment"
                  value={
                    editingUser.className || ''
                  }
                  onChange={(event) =>
                    setEditingUser({
                      ...editingUser,
                      className:
                        event.target.value,
                    })
                  }
                />
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                marginTop: '24px',
              }}
            >
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  setEditingUser(null)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleUpdateUser}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= DELETE CONFIRMATION ================= */}

      {deleteUser && (
        <div className="modal-backdrop">
          <div
            className="card"
            style={{
              width: 'min(430px, 92vw)',
              padding: '28px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '42px',
                marginBottom: '12px',
              }}
            >
              ⚠
            </div>

            <span className="eyebrow">
              Confirmation required
            </span>

            <h2
              style={{
                marginBottom: '10px',
              }}
            >
              Remove user?
            </h2>

            <p
              style={{
                color: 'var(--ink-soft)',
                marginBottom: '24px',
              }}
            >
              Are you sure you want to remove{' '}
              <b>{deleteUser.name}</b> from the
              portal?
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '10px',
              }}
            >
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  setDeleteUser(null)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleDeleteUser}
              >
                Yes, remove
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}