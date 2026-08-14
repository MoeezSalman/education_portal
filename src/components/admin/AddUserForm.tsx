'use client'

import { useState } from 'react'

import type {
  AdminUser,
  UserRole,
} from './AdminDataContext'

interface AddUserFormProps {
  onSave: (
    user: Omit<AdminUser, 'id'>
  ) => void
}

export default function AddUserForm({
  onSave,
}: AddUserFormProps) {

  const [name, setName] =
    useState('')

  const [role, setRole] =
    useState<UserRole>('Student')

  const [classDept, setClassDept] =
    useState('')

  const [permissions, setPermissions] =
    useState('')

  const [status, setStatus] =
    useState<
      AdminUser['status']
    >('Active')

  const [error, setError] =
    useState('')

  const handleSubmit = (
    event: React.FormEvent
  ) => {
    event.preventDefault()

    const cleanName =
      name.trim()

    if (!cleanName) {
      setError(
        'Please enter the user name.'
      )

      return
    }

    const initials =
      cleanName
        .split(/\s+/)
        .map(
          (part) =>
            part[0]?.toUpperCase() ?? ''
        )
        .join('')
        .slice(0, 2)

    onSave({
      initials,
      name: cleanName,
      role,
      classDept:
        classDept.trim() || '—',
      status,
      permissions:
        permissions.trim() || '—',
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
    >

      <div className="field">
        <label>
          Full name
        </label>

        <input
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
          placeholder="e.g. Ahmed Khan"
          autoFocus
        />
      </div>


      <div className="field">
        <label>
          Role
        </label>

        <select
          value={role}
          onChange={(event) =>
            setRole(
              event.target.value as UserRole
            )
          }
        >
          <option value="Student">
            Student
          </option>

          <option value="Teacher">
            Teacher
          </option>

          <option value="Parent">
            Parent
          </option>

          <option value="Admin">
            Admin
          </option>
        </select>
      </div>


      <div className="field">
        <label>
          Class / Department
        </label>

        <input
          value={classDept}
          onChange={(event) =>
            setClassDept(
              event.target.value
            )
          }
          placeholder="e.g. Grade 8A"
        />
      </div>


      <div className="field">
        <label>
          Permissions
        </label>

        <input
          value={permissions}
          onChange={(event) =>
            setPermissions(
              event.target.value
            )
          }
          placeholder="e.g. Class teacher"
        />
      </div>


      <div className="field">
        <label>
          Status
        </label>

        <select
          value={status}
          onChange={(event) =>
            setStatus(
              event.target.value as AdminUser['status']
            )
          }
        >
          <option value="Active">
            Active
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Suspended">
            Suspended
          </option>
        </select>
      </div>


      {error && (
        <div
          style={{
            marginBottom: '14px',
            padding: '10px 12px',
            borderRadius: '9px',
            background:
              'var(--chalk-coral-soft)',
            color:
              'var(--chalk-coral)',
            fontSize: '12px',
          }}
        >
          {error}
        </div>
      )}


      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '10px',
          marginTop: '20px',
        }}
      >
        <button
          type="submit"
          className="btn btn-primary"
        >
          Add user
        </button>
      </div>

    </form>
  )
}