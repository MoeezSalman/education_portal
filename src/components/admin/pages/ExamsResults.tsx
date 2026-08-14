'use client'

import { useState } from 'react'
import { useAdminData } from '../AdminDataContext'
import AdminModal from '../AdminModal'

export default function ExamsResults() {

const {
  exams,
  approvals,
  addExam,
  approveSelected,
} = useAdminData()

  const [createExamOpen, setCreateExamOpen] =
    useState(false)

  const [examName, setExamName] =
    useState('')

  const [distribution, setDistribution] =
    useState('')

  const [examDate, setExamDate] =
    useState('')

  const [selectedApprovals, setSelectedApprovals] =
    useState<string[]>([])

  const [successMessage, setSuccessMessage] =
    useState('')

  const toggleApproval = (
    id: string
  ) => {

    setSelectedApprovals(
      (current) =>
        current.includes(id)
          ? current.filter(
              (item) =>
                item !== id
            )
          : [
              ...current,
              id,
            ]
    )
  }

const handleApproveSelected = () => {
  if (selectedApprovals.length === 0) {
    return
  }

  approveSelected(selectedApprovals)

  setSuccessMessage(
    `${selectedApprovals.length} report card${
      selectedApprovals.length === 1
        ? ''
        : 's'
    } approved successfully.`
  )

  setSelectedApprovals([])

  window.setTimeout(() => {
    setSuccessMessage('')
  }, 2500)
}

  const handleCreateExam = () => {

    if (
      !examName.trim() ||
      !distribution.trim()
    ) {
      return
    }

    addExam({
      name: examName.trim(),
      distribution:
        distribution.trim(),
      date:
        examDate ||
        'Date not specified',
    })

    setExamName('')
    setDistribution('')
    setExamDate('')

    setCreateExamOpen(false)

    setSuccessMessage(
      'Exam created successfully.'
    )

    window.setTimeout(() => {
      setSuccessMessage('')
    }, 2500)
  }

  return (
    <section
      className="page"
      id="exams"
    >

      {/* HEADER */}
      <div className="section-head">

        <div>

          <span className="eyebrow">
            Module 05
          </span>

          <h2>
            Exam &amp; result management
          </h2>

        </div>


        <button
          className="btn btn-primary"
          type="button"
          onClick={() =>
            setCreateExamOpen(true)
          }
        >
          + Create exam
        </button>

      </div>


      {successMessage && (
        <div
          className="card"
          style={{
            padding: '12px 16px',
            marginBottom: '18px',
            color:
              'var(--ink-green)',
            background:
              'var(--ink-green-soft)',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          ✓ {successMessage}
        </div>
      )}


      <div
        className="grid grid-2"
        style={{
          marginBottom: '18px',
        }}
      >

        {/* EXAMS */}
        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >

          <span className="eyebrow">
            Exams
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Created examinations
          </h2>


          {exams.length === 0 && (
            <div
              style={{
                padding:
                  '16px 0',
                color:
                  'var(--ink-faint)',
                fontSize: '12px',
              }}
            >
              No exams created yet.
              Click{' '}
              <b>
                Create exam
              </b>{' '}
              to add one.
            </div>
          )}


          {exams.map((exam) => (

            <div
              className="list-row"
              key={exam.id}
            >

              <div>

                <div className="task-title">
                  {exam.name}
                </div>

                <div className="task-meta">
                  {exam.distribution}
                  {' · '}
                  {exam.date}
                </div>

              </div>

              <span className="pill green">
                Created
              </span>

            </div>

          ))}

        </div>


        {/* APPROVALS */}
        <div
          className="card"
          style={{
            padding: '22px',
          }}
        >

          <span className="eyebrow">
            Approvals
          </span>

          <h2
            style={{
              marginBottom: '14px',
            }}
          >
            Report cards awaiting approval
          </h2>


          {approvals.map((item) => {

            const isSelected =
              selectedApprovals.includes(
                item.id
              )

            return (

              <div
                className="list-row"
                key={item.id}
              >

                {item.status ===
                'Pending' ? (

                  <label
                    style={{
                      display: 'flex',
                      alignItems:
                        'center',
                      gap: '10px',
                      flex: 1,
                      cursor:
                        'pointer',
                    }}
                  >

                    <input
                      type="checkbox"
                      checked={
                        isSelected
                      }
                      onChange={() =>
                        toggleApproval(
                          item.id
                        )
                      }
                    />

                    <div>

                      <div className="task-title">
                        {item.title}
                      </div>

                      <div className="task-meta">
                        {item.meta}
                      </div>

                    </div>

                  </label>

                ) : (

                  <div
                    style={{
                      flex: 1,
                    }}
                  >

                    <div className="task-title">
                      {item.title}
                    </div>

                    <div className="task-meta">
                      {item.meta}
                    </div>

                  </div>

                )}


                <span
                  className={
                    item.status ===
                    'Approved'
                      ? 'pill green'
                      : 'pill gold'
                  }
                  style={{
                    marginLeft:
                      'auto',
                  }}
                >
                  {item.status}
                </span>

              </div>

            )
          })}


          <button
            className="btn btn-primary"
            style={{
              marginTop: '8px',
            }}
            type="button"
            onClick={handleApproveSelected}
            disabled={
              selectedApprovals.length ===
              0
            }
          >
            Approve selected
            {selectedApprovals.length >
              0
              ? ` (${selectedApprovals.length})`
              : ''}
          </button>

        </div>

      </div>


      {/* CREATE EXAM MODAL */}
      <AdminModal
        open={createExamOpen}
        onClose={() =>
          setCreateExamOpen(false)
        }
        eyebrow="Exam setup"
        title="Create new exam"
      >

        <div className="field">

          <label>
            Exam name
          </label>

          <input
            value={examName}
            onChange={(event) =>
              setExamName(
                event.target.value
              )
            }
            placeholder="Mid-Term Assessment 2026"
          />

        </div>


        <div className="field">

          <label>
            Mark distribution
          </label>

          <input
            value={distribution}
            onChange={(event) =>
              setDistribution(
                event.target.value
              )
            }
            placeholder="Theory 70 · Practical 30"
          />

        </div>


        <div className="field">

          <label>
            Exam date
          </label>

          <input
            type="date"
            value={examDate}
            onChange={(event) =>
              setExamDate(
                event.target.value
              )
            }
          />

        </div>


        <div
          className="upload-drop"
          style={{
            marginTop: '4px',
          }}
        >
          ⇧ Datesheet can be uploaded
          after creating the exam.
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
              setCreateExamOpen(false)
            }
          >
            Cancel
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={
              handleCreateExam
            }
            disabled={
              !examName.trim() ||
              !distribution.trim()
            }
          >
            Create exam
          </button>

        </div>

      </AdminModal>

    </section>
  )
}