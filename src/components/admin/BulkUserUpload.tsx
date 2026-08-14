'use client'

import {
  useRef,
  useState,
} from 'react'

import type {
  AdminUser,
  UserRole,
} from './AdminDataContext'

interface BulkUserUploadProps {
  onComplete: (
    users: Omit<AdminUser, 'id'>[]
  ) => void
}

export default function BulkUserUpload({
  onComplete,
}: BulkUserUploadProps) {

  const inputRef =
    useRef<HTMLInputElement>(null)

  const [message, setMessage] =
    useState(
      'Choose a CSV file to import users.'
    )

  const [previewCount, setPreviewCount] =
    useState(0)

  const handleFile = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file =
      event.target.files?.[0]

    if (!file) return

    /* =========================
       CHECK FILE TYPE
    ========================= */

    if (
      !file.name
        .toLowerCase()
        .endsWith('.csv')
    ) {
      setMessage(
        'Please select a CSV file.'
      )

      setPreviewCount(0)

      return
    }

    const reader =
      new FileReader()

    reader.onload = () => {

      const text =
        String(
          reader.result ?? ''
        )

      /* =========================
         SPLIT CSV INTO LINES
      ========================= */

      const lines =
        text
          .split(/\r?\n/)
          .map((line) =>
            line.trim()
          )
          .filter(Boolean)

      if (lines.length < 2) {

        setMessage(
          'The CSV file does not contain user records.'
        )

        setPreviewCount(0)

        return
      }

      /* =========================
         REMOVE HEADER
      ========================= */

      const rows =
        lines
          .slice(1)
          .map((line) =>
            line
              .split(',')
              .map((value) =>
                value.trim()
              )
          )

      /* =========================
         ALLOWED ROLES
         
         IMPORTANT:
         These MUST match
         AdminDataContext.tsx
      ========================= */

      const allowedRoles:
        UserRole[] = [
          'Student',
          'Teacher',
          'Parent',
        ]

      /* =========================
         CREATE USERS
      ========================= */

      const imported =
        rows
          .filter(
            (row) =>
              Boolean(row[0])
          )
          .map((row) => {

            const name =
              row[0]

            const rawRole =
              row[1] ||
              'Student'

            const role =
              allowedRoles.includes(
                rawRole as UserRole
              )
                ? (
                    rawRole as UserRole
                  )
                : 'Student'

            /* =====================
               CREATE INITIALS
            ===================== */

            const initials =
              name
                .split(/\s+/)
                .map(
                  (part) =>
                    part[0]
                      ?.toUpperCase() ??
                    ''
                )
                .join('')
                .slice(0, 2)

            return {

              initials,

              name,

              role,

              classDept:
                row[2] || '—',

              status:
                'Active' as const,

              permissions:
                row[3] || '—',

            }

          })

      /* =========================
         NO USERS
      ========================= */

      if (!imported.length) {

        setMessage(
          'No valid user rows found.'
        )

        setPreviewCount(0)

        return
      }

      /* =========================
         SUCCESS
      ========================= */

      setPreviewCount(
        imported.length
      )

      setMessage(
        `${imported.length} user${
          imported.length === 1
            ? ''
            : 's'
        } imported successfully.`
      )

      /* =========================
         SEND USERS TO CONTEXT
      ========================= */

      onComplete(imported)

      /* =========================
         RESET FILE INPUT
      ========================= */

      if (inputRef.current) {
        inputRef.current.value = ''
      }

    }

    reader.onerror = () => {

      setMessage(
        'Unable to read the CSV file.'
      )

      setPreviewCount(0)

    }

    reader.readAsText(file)
  }

  return (

    <div>

      {/* =========================
          UPLOAD AREA
      ========================= */}

      <div
        className="upload-drop"
        style={{
          cursor: 'default',
        }}
      >

        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          hidden
          onChange={handleFile}
        />

        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            inputRef.current?.click()
          }
        >
          Choose CSV file
        </button>

        <p
          style={{
            marginTop: '12px',
            lineHeight: 1.6,
          }}
        >

          CSV columns:

          <br />

          <b>
            Name, Role, Class/Dept,
            Permissions
          </b>

        </p>

      </div>


      {/* =========================
          MESSAGE
      ========================= */}

      <p
        style={{
          marginTop: '14px',
          color:
            'var(--ink-faint)',
          fontSize: '12px',
          lineHeight: 1.5,
        }}
      >
        {message}
      </p>


      {/* =========================
          SUCCESS MESSAGE
      ========================= */}

      {previewCount > 0 && (

        <div
          style={{
            marginTop: '16px',
            padding: '12px 14px',
            borderRadius: '10px',
            background:
              'var(--ink-green-soft)',
            color:
              'var(--ink-green)',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >

          {previewCount}{' '}
          {previewCount === 1
            ? 'user'
            : 'users'}{' '}
          imported successfully.

        </div>

      )}

    </div>

  )
}