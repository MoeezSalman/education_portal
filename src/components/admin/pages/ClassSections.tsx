'use client'

import { useState } from 'react'
import { useAdminData } from '../AdminDataContext'
import AdminModal from '../AdminModal'

interface NewClassFormState {
  grade: string
  section: string
  teacher: string
  subjects: string
  students: string
}

export default function ClassSections() {
  const {
    classes,
    addClass,
    updateClassAssignment,
  } = useAdminData()

  const [newClassOpen, setNewClassOpen] =
    useState(false)

  const [grade, setGrade] =
    useState('')

  const [section, setSection] =
    useState('')

  const [teacher, setTeacher] =
    useState('Sana Rehman')

  const [subjects, setSubjects] =
    useState('Maths, Science, English')

  const [students, setStudents] =
    useState('30')

  const [selectedClassId, setSelectedClassId] =
    useState(
      classes[0]?.id ?? ''
    )

  const [assignmentTeacher, setAssignmentTeacher] =
    useState(
      classes[0]?.teacher ?? 'Sana Rehman'
    )

  const [assignmentSubjects, setAssignmentSubjects] =
    useState(
      classes[0]?.subjects ??
        'Maths, Science, English'
    )

  const [savedMessage, setSavedMessage] =
    useState('')

  const selectedClass =
    classes.find(
      (item) =>
        item.id === selectedClassId
    )

  const handleSelectClass = (
    classId: string
  ) => {
    const selected =
      classes.find(
        (item) =>
          item.id === classId
      )

    setSelectedClassId(classId)

    if (selected) {
      setAssignmentTeacher(
        selected.teacher
      )

      setAssignmentSubjects(
        selected.subjects
      )
    }
  }

  const handleCreateClass = () => {
    if (
      !grade.trim() ||
      !section.trim() ||
      !teacher.trim()
    ) {
      return
    }

    addClass({
      grade: grade.trim(),
      section: section.trim(),
      teacher: teacher.trim(),
      subjects:
        subjects.trim() ||
        'Maths, Science, English',
      students:
        Number(students) || 0,
      rosterStatus: 'Roster ready',
    })

    setGrade('')
    setSection('')
    setTeacher('Sana Rehman')
    setSubjects(
      'Maths, Science, English'
    )
    setStudents('30')

    setNewClassOpen(false)
  }

  const handleSaveAssignment = () => {
    if (!selectedClassId) {
      return
    }

    updateClassAssignment(
      selectedClassId,
      assignmentTeacher,
      assignmentSubjects
    )

    setSavedMessage(
      'Assignment saved successfully.'
    )

    window.setTimeout(() => {
      setSavedMessage('')
    }, 2500)
  }

  return (
    <section className="page">

      {/* HEADER */}
      <div className="section-head">

        <div>
          <span className="eyebrow">
            Module 03
          </span>

          <h2>
            Class &amp; section management
          </h2>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            setNewClassOpen(true)
          }
        >
          + New class
        </button>

      </div>


      {/* CLASS CARDS */}
      <div className="grid grid-3">

        {classes.map((item) => (

          <div
            className="card"
            key={item.id}
            style={{
              padding: '18px',
            }}
          >

            <span className="eyebrow">
              {item.grade}
            </span>

            <h2
              style={{
                marginBottom: '6px',
              }}
            >
              {item.section}
            </h2>

            <p
              style={{
                fontSize: '12.5px',
                color:
                  'var(--ink-soft)',
                marginBottom: '10px',
              }}
            >
              Class teacher:{' '}
              {item.teacher}
            </p>

            <p
              style={{
                fontSize: '12px',
                color:
                  'var(--ink-soft)',
                marginBottom: '12px',
              }}
            >
              {item.subjects}
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent:
                  'space-between',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12px',
                color:
                  'var(--ink-faint)',
              }}
            >

              <span>
                {item.students} students
              </span>

              <span
                className={
                  item.rosterStatus ===
                  'Roster ready'
                    ? 'pill green'
                    : 'pill gold'
                }
              >
                {item.rosterStatus}
              </span>

            </div>

          </div>

        ))}

        {classes.length === 0 && (
          <div
            className="card"
            style={{
              padding: '22px',
              gridColumn:
                '1 / -1',
            }}
          >
            <p>
              No classes created yet.
              Click <b>New class</b> to
              create one.
            </p>
          </div>
        )}

      </div>


      {/* ASSIGNMENT */}
      <div
        className="card"
        style={{
          padding: '22px',
          marginTop: '18px',
        }}
      >

        <span className="eyebrow">
          Assignment
        </span>

        <h2
          style={{
            marginBottom: '14px',
          }}
        >
          Assign teacher &amp; subjects
        </h2>

        <div className="grid grid-3">

          <div className="field">

            <label>
              Class &amp; section
            </label>

            <select
              value={selectedClassId}
              onChange={(event) =>
                handleSelectClass(
                  event.target.value
                )
              }
            >

              {classes.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.grade} ·{' '}
                  {item.section}
                </option>
              ))}

            </select>

          </div>


          <div className="field">

            <label>
              Class teacher
            </label>

            <select
              value={assignmentTeacher}
              onChange={(event) =>
                setAssignmentTeacher(
                  event.target.value
                )
              }
            >

              <option>
                Sana Rehman
              </option>

              <option>
                Hina Fatima
              </option>

              <option>
                Mudassar Baig
              </option>

              <option>
                Ayesha Khan
              </option>

            </select>

          </div>


          <div className="field">

            <label>
              Subjects
            </label>

            <select
              value={assignmentSubjects}
              onChange={(event) =>
                setAssignmentSubjects(
                  event.target.value
                )
              }
            >

              <option>
                Maths, Science, English
              </option>

              <option>
                Maths, Physics, Chemistry
              </option>

              <option>
                English, Urdu, Islamiat
              </option>

              <option>
                Computer Science, Maths, English
              </option>

            </select>

          </div>

        </div>


        <button
          type="button"
          className="btn btn-primary"
          onClick={
            handleSaveAssignment
          }
          disabled={!selectedClass}
        >
          Save assignment
        </button>

        {savedMessage && (
          <span
            style={{
              marginLeft: '12px',
              fontSize: '12px',
              color:
                'var(--ink-green)',
              fontWeight: 600,
            }}
          >
            ✓ {savedMessage}
          </span>
        )}

      </div>


      {/* NEW CLASS MODAL */}
      <AdminModal
        open={newClassOpen}
        onClose={() =>
          setNewClassOpen(false)
        }
        eyebrow="Class setup"
        title="Create new class"
      >

        <div className="field">

          <label>
            Grade
          </label>

          <input
            value={grade}
            onChange={(event) =>
              setGrade(event.target.value)
            }
            placeholder="Grade 9"
          />

        </div>


        <div className="field">

          <label>
            Section
          </label>

          <input
            value={section}
            onChange={(event) =>
              setSection(
                event.target.value
              )
            }
            placeholder="Section A"
          />

        </div>


        <div className="field">

          <label>
            Class teacher
          </label>

          <select
            value={teacher}
            onChange={(event) =>
              setTeacher(
                event.target.value
              )
            }
          >

            <option>
              Sana Rehman
            </option>

            <option>
              Hina Fatima
            </option>

            <option>
              Mudassar Baig
            </option>

            <option>
              Ayesha Khan
            </option>

          </select>

        </div>


        <div className="field">

          <label>
            Subjects
          </label>

          <input
            value={subjects}
            onChange={(event) =>
              setSubjects(
                event.target.value
              )
            }
            placeholder="Maths, Science, English"
          />

        </div>


        <div className="field">

          <label>
            Number of students
          </label>

          <input
            type="number"
            min="0"
            value={students}
            onChange={(event) =>
              setStudents(
                event.target.value
              )
            }
          />

        </div>


        <div
          style={{
            display: 'flex',
            justifyContent:
              'flex-end',
            gap: '10px',
            marginTop: '18px',
          }}
        >

          <button
            type="button"
            className="btn btn-ghost"
            onClick={() =>
              setNewClassOpen(false)
            }
          >
            Cancel
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={
              handleCreateClass
            }
            disabled={
              !grade.trim() ||
              !section.trim() ||
              !teacher.trim()
            }
          >
            Create class
          </button>

        </div>

      </AdminModal>

    </section>
  )
}