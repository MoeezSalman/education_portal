'use client'

import { FormEvent, useState } from 'react'

type ClassFilter =
  | 'All classes'
  | 'Grade 8A'
  | 'Grade 8C'
  | 'Grade 7B'
  | 'Grade 7D'

interface Student {
  name: string
  rollNo: string
  section: string
  guardian: string
  status: 'Active' | 'Leave'
}

const filters: ClassFilter[] = [
  'All classes',
  'Grade 8A',
  'Grade 8C',
  'Grade 7B',
  'Grade 7D',
]

const initialStudents: Student[] = [
  {
    name: 'Ahmed Bilal',
    rollNo: '08A-014',
    section: '8A',
    guardian: 'Bilal Rehman',
    status: 'Active',
  },
  {
    name: 'Hina Fatima',
    rollNo: '08C-002',
    section: '8C',
    guardian: 'Tariq Fatima',
    status: 'Active',
  },
  {
    name: 'Zainab Aslam',
    rollNo: '08A-021',
    section: '8A',
    guardian: 'Aslam Noor',
    status: 'Leave',
  },
  {
    name: 'Usman Tariq',
    rollNo: '07B-009',
    section: '7B',
    guardian: 'Tariq Mehmood',
    status: 'Active',
  },
]

const emptyStudent: Student = {
  name: '',
  rollNo: '',
  section: '8A',
  guardian: '',
  status: 'Active',
}

export default function ClassManagement() {
  const [activeFilter, setActiveFilter] =
    useState<ClassFilter>('All classes')

  const [students, setStudents] =
    useState<Student[]>(initialStudents)

  const [showAddModal, setShowAddModal] =
    useState(false)

  const [newStudent, setNewStudent] =
    useState<Student>(emptyStudent)

  const filteredStudents =
    activeFilter === 'All classes'
      ? students
      : students.filter(
          (student) =>
            `Grade ${student.section}` === activeFilter
        )

  const openAddStudentModal = () => {
    setNewStudent(emptyStudent)
    setShowAddModal(true)
  }

  const closeAddStudentModal = () => {
    setShowAddModal(false)
    setNewStudent(emptyStudent)
  }

  const handleAddStudent = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    const alreadyExists = students.some(
      (student) =>
        student.rollNo.toLowerCase() ===
        newStudent.rollNo.trim().toLowerCase()
    )

    if (alreadyExists) {
      alert('A student with this roll number already exists.')
      return
    }

    setStudents((currentStudents) => [
      ...currentStudents,
      {
        ...newStudent,
        name: newStudent.name.trim(),
        rollNo: newStudent.rollNo.trim(),
        guardian: newStudent.guardian.trim(),
      },
    ])

    setActiveFilter(
      `Grade ${newStudent.section}` as ClassFilter
    )

    closeAddStudentModal()
  }

  const handleEdit = (studentName: string) => {
    alert(`Edit ${studentName}`)
  }

  const handleRemove = (rollNo: string) => {
    const student = students.find(
      (item) => item.rollNo === rollNo
    )

    if (!student) return

    const confirmed = window.confirm(
      `Remove ${student.name} from the class?`
    )

    if (!confirmed) return

    setStudents((currentStudents) =>
      currentStudents.filter(
        (item) => item.rollNo !== rollNo
      )
    )
  }

  return (
    <>
      <section className="page active" id="class">
        {/* ================= HEADER ================= */}

        <div className="section-head">
          <div>
            <span className="eyebrow">
              Module 02
            </span>

            <h2>
              Class management
            </h2>
          </div>

          <button
            className="btn btn-primary"
            type="button"
            onClick={openAddStudentModal}
          >
            + Add student
          </button>
        </div>

        {/* ================= FILTERS ================= */}

        <div className="filter-bar">
          {filters.map((filter) => (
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

        {/* ================= STUDENT TABLE ================= */}

        <div
          className="card"
          style={{
            padding: '8px 10px',
            marginBottom: '22px',
            overflowX: 'auto',
          }}
        >
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll no.</th>
                <th>Section</th>
                <th>Guardian</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.rollNo}>
                    <td>{student.name}</td>

                    <td>{student.rollNo}</td>

                    <td>{student.section}</td>

                    <td>{student.guardian}</td>

                    <td>
                      <span
                        className={`pill ${
                          student.status === 'Active'
                            ? 'green'
                            : 'gold'
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td className="row-actions">
                      <button
                        className="icon-btn"
                        type="button"
                        title="Edit"
                        onClick={() =>
                          handleEdit(student.name)
                        }
                      >
                        ✎
                      </button>

                      <button
                        className="icon-btn danger"
                        type="button"
                        title="Remove"
                        onClick={() =>
                          handleRemove(student.rollNo)
                        }
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      textAlign: 'center',
                      padding: '32px',
                      color: 'var(--ink-faint)',
                    }}
                  >
                    No students found in this class.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ================= DATE SHEET ================= */}

        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >
          <span className="eyebrow">
            Timetable
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Datesheet — Grade 8A
          </h2>

          <div className="datesheet-grid">
            <div className="ds-day">
              <div className="dname">
                Monday
              </div>

              <div className="ds-slot">
                08:00 — English
              </div>

              <div className="ds-slot">
                09:40 — Maths
              </div>

              <div className="ds-slot">
                11:20 — Science
              </div>
            </div>

            <div className="ds-day">
              <div className="dname">
                Tuesday
              </div>

              <div className="ds-slot">
                08:00 — Urdu
              </div>

              <div className="ds-slot">
                09:40 — Science
              </div>

              <div className="ds-slot">
                11:20 — Art
              </div>
            </div>

            <div className="ds-day">
              <div className="dname">
                Wednesday
              </div>

              <div className="ds-slot">
                08:00 — Maths
              </div>

              <div className="ds-slot">
                09:40 — English
              </div>

              <div className="ds-slot">
                11:20 — P.E.
              </div>
            </div>

            <div className="ds-day">
              <div className="dname">
                Thursday
              </div>

              <div className="ds-slot">
                08:00 — Science
              </div>

              <div className="ds-slot">
                09:40 — Urdu
              </div>

              <div className="ds-slot">
                11:20 — Maths
              </div>
            </div>

            <div className="ds-day">
              <div className="dname">
                Friday
              </div>

              <div className="ds-slot">
                08:00 — English
              </div>

              <div className="ds-slot">
                09:40 — Computer
              </div>

              <div className="ds-slot">
                11:20 — Assembly
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ADD STUDENT MODAL ================= */}

      {showAddModal && (
        <div
          className="modal-overlay"
          onMouseDown={closeAddStudentModal}
        >
          <div
            className="student-modal card"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">
                  New student
                </span>

                <h2>
                  Add student
                </h2>

                <p>
                  Add a student to your assigned class.
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeAddStudentModal}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddStudent}>
              <div className="student-form-grid">
                <div className="form-group form-full">
                  <label htmlFor="student-name">
                    Student name
                  </label>

                  <input
                    id="student-name"
                    type="text"
                    placeholder="Enter student name"
                    value={newStudent.name}
                    onChange={(event) =>
                      setNewStudent((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="roll-number">
                    Roll number
                  </label>

                  <input
                    id="roll-number"
                    type="text"
                    placeholder="e.g. 08A-025"
                    value={newStudent.rollNo}
                    onChange={(event) =>
                      setNewStudent((current) => ({
                        ...current,
                        rollNo: event.target.value,
                      }))
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="section">
                    Class & section
                  </label>

                  <select
                    id="section"
                    value={newStudent.section}
                    onChange={(event) =>
                      setNewStudent((current) => ({
                        ...current,
                        section: event.target.value,
                      }))
                    }
                  >
                    <option value="8A">
                      Grade 8A
                    </option>

                    <option value="8C">
                      Grade 8C
                    </option>

                    <option value="7B">
                      Grade 7B
                    </option>

                    <option value="7D">
                      Grade 7D
                    </option>
                  </select>
                </div>

                <div className="form-group form-full">
                  <label htmlFor="guardian">
                    Guardian name
                  </label>

                  <input
                    id="guardian"
                    type="text"
                    placeholder="Enter guardian name"
                    value={newStudent.guardian}
                    onChange={(event) =>
                      setNewStudent((current) => ({
                        ...current,
                        guardian: event.target.value,
                      }))
                    }
                    required
                  />
                </div>

                <div className="form-group form-full">
                  <label htmlFor="status">
                    Student status
                  </label>

                  <select
                    id="status"
                    value={newStudent.status}
                    onChange={(event) =>
                      setNewStudent((current) => ({
                        ...current,
                        status: event.target
                          .value as Student['status'],
                      }))
                    }
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Leave">
                      Leave
                    </option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={closeAddStudentModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Add student →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}