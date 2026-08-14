'use client'

import { useState } from 'react'

import {
  useAdminData,
} from '../AdminDataContext'

import AdminModal from '../AdminModal'
import AddUserForm from '../AddUserForm'
import BulkUserUpload from '../BulkUserUpload'

export default function UserManagement() {

  const {
    users,
    addUser,
    addUsers,
  } = useAdminData()


  const [
    addUserOpen,
    setAddUserOpen,
  ] = useState(false)


  const [
    bulkUploadOpen,
    setBulkUploadOpen,
  ] = useState(false)


  const [
    filter,
    setFilter,
  ] = useState('All')


  const filteredUsers =
    filter === 'All'
      ? users
      : users.filter(
          (user) =>
            user.role === filter
        )


  return (
    <section className="page">

      {/* ================================================= */}
      {/* HEADER                                            */}
      {/* ================================================= */}

      <div className="section-head">

        <div>

          <span className="eyebrow">
            Module 02
          </span>

          <h2>
            User management
          </h2>

        </div>


        <div
          style={{
            display: 'flex',
            gap: '10px',
          }}
        >

          <button
            type="button"
            className="btn btn-ghost"
            onClick={() =>
              setBulkUploadOpen(true)
            }
          >
            ⇧ Bulk upload
          </button>


          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              setAddUserOpen(true)
            }
          >
            + Add user
          </button>

        </div>

      </div>


      {/* ================================================= */}
      {/* FILTERS                                           */}
      {/* ================================================= */}

      <div className="filter-bar">

        <button
          type="button"
          className={`chip-select ${
            filter === 'All'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setFilter('All')
          }
        >
          All ({users.length})
        </button>


        <button
          type="button"
          className={`chip-select ${
            filter === 'Teacher'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setFilter('Teacher')
          }
        >
          Teachers (
          {
            users.filter(
              (user) =>
                user.role === 'Teacher'
            ).length
          }
          )
        </button>


        <button
          type="button"
          className={`chip-select ${
            filter === 'Student'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setFilter('Student')
          }
        >
          Students (
          {
            users.filter(
              (user) =>
                user.role === 'Student'
            ).length
          }
          )
        </button>


        <button
          type="button"
          className={`chip-select ${
            filter === 'Parent'
              ? 'active'
              : ''
          }`}
          onClick={() =>
            setFilter('Parent')
          }
        >
          Parents (
          {
            users.filter(
              (user) =>
                user.role === 'Parent'
            ).length
          }
          )
        </button>

      </div>


      {/* ================================================= */}
      {/* TABLE                                             */}
      {/* ================================================= */}

      <div
        className="card"
        style={{
          padding: '10px 18px',
        }}
      >

        <table>

          <thead>

            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Class / Dept</th>
              <th>Status</th>
              <th>Permissions</th>
              <th></th>
            </tr>

          </thead>


          <tbody>

            {filteredUsers.length === 0 ? (

              <tr>

                <td
                  colSpan={6}
                  style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    color:
                      'var(--ink-faint)',
                  }}
                >
                  No users found.
                </td>

              </tr>

            ) : (

              filteredUsers.map(
                (user) => (

                  <tr key={user.id}>

                    <td
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >

                      <div className="mini-avatar">
                        {user.initials}
                      </div>

                      <b>
                        {user.name}
                      </b>

                    </td>


                    <td>
                      {user.role}
                    </td>


                    <td>
                      {user.classDept}
                    </td>


                    <td>

                      {user.status ===
                      'Active' && (
                        <span className="pill green">
                          Active
                        </span>
                      )}

                      {user.status ===
                      'Pending' && (
                        <span className="pill gold">
                          Pending
                        </span>
                      )}

                      {user.status ===
                      'Suspended' && (
                        <span className="pill coral">
                          Suspended
                        </span>
                      )}

                    </td>


                    <td>
                      {user.permissions}
                    </td>


                    <td className="row-actions">

                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Edit ${user.name}`}
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="icon-btn danger"
                        aria-label={`Delete ${user.name}`}
                      >
                        ✕
                      </button>

                    </td>

                  </tr>

                )
              )

            )}

          </tbody>

        </table>

      </div>


      {/* ================================================= */}
      {/* UPLOAD AREA                                       */}
      {/* ================================================= */}

      <button
        type="button"
        className="upload-drop"
        onClick={() =>
          setBulkUploadOpen(true)
        }
        style={{
          width: '100%',
          background: 'transparent',
          fontFamily: 'inherit',
          cursor: 'pointer',
        }}
      >
        ⇧ Drop an Excel/CSV file here to
        bulk-import users, or click to browse
      </button>


      {/* ================================================= */}
      {/* ADD USER MODAL                                    */}
      {/* ================================================= */}

      <AdminModal
        open={addUserOpen}
        onClose={() =>
          setAddUserOpen(false)
        }
        eyebrow="Users"
        title="Add new user"
      >

        <AddUserForm
          onSave={(user) => {

            addUser(user)

            setAddUserOpen(false)

          }}
        />

      </AdminModal>


      {/* ================================================= */}
      {/* BULK UPLOAD MODAL                                 */}
      {/* ================================================= */}

      <AdminModal
        open={bulkUploadOpen}
        onClose={() =>
          setBulkUploadOpen(false)
        }
        eyebrow="Users"
        title="Bulk upload users"
      >

        <BulkUserUpload
          onComplete={(
            importedUsers
          ) => {

            addUsers(
              importedUsers
            )

            setBulkUploadOpen(
              false
            )

          }}
        />

      </AdminModal>

    </section>
  )
}