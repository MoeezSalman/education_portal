'use client'

import { useState } from 'react'

interface MeetingSlot {
  id: number
  student: string
  time: string
  status: 'booked' | 'free'
}

const initialSlots: MeetingSlot[] = [
  {
    id: 1,
    student: 'Ahmed Bilal',
    time: '10:30 AM',
    status: 'booked',
  },
  {
    id: 2,
    student: 'Open',
    time: '10:50 AM',
    status: 'free',
  },
  {
    id: 3,
    student: 'Hina Fatima',
    time: '11:15 AM',
    status: 'booked',
  },
  {
    id: 4,
    student: 'Open',
    time: '11:35 AM',
    status: 'free',
  },
  {
    id: 5,
    student: 'Open',
    time: '1:00 PM',
    status: 'free',
  },
  {
    id: 6,
    student: 'Zainab Aslam',
    time: '2:00 PM',
    status: 'booked',
  },
  {
    id: 7,
    student: 'Open',
    time: '2:20 PM',
    status: 'free',
  },
  {
    id: 8,
    student: 'Open',
    time: '2:40 PM',
    status: 'free',
  },
]

const hours = Array.from(
  { length: 12 },
  (_, index) => index + 1
)

const minutes = ['00', '05', '10', '15', '20', '25']

export default function PTMScheduling() {
  const [slots, setSlots] =
    useState<MeetingSlot[]>(initialSlots)

  const [nextSlotId, setNextSlotId] =
    useState(9)

  const [showAddModal, setShowAddModal] =
    useState(false)

  const [showConfirmModal, setShowConfirmModal] =
    useState(false)

  const [selectedSlot, setSelectedSlot] =
    useState<MeetingSlot | null>(null)

  const [selectedHour, setSelectedHour] =
    useState(3)

  const [selectedMinute, setSelectedMinute] =
    useState('00')

  const [period, setPeriod] =
    useState<'AM' | 'PM'>('PM')

  const handleSlotClick = (
    slot: MeetingSlot
  ) => {
    if (slot.status !== 'free') return

    setSelectedSlot(slot)
    setShowConfirmModal(true)
  }

  const confirmBooking = () => {
    if (!selectedSlot) return

    setSlots((currentSlots) =>
      currentSlots.map((slot) =>
        slot.id === selectedSlot.id
          ? {
              ...slot,
              student: 'New booking',
              status: 'booked',
            }
          : slot
      )
    )

    setShowConfirmModal(false)
    setSelectedSlot(null)
  }

  const handleAddSlot = () => {
    const time =
      `${selectedHour}:${selectedMinute} ${period}`

    const alreadyExists = slots.some(
      (slot) => slot.time === time
    )

    if (alreadyExists) {
      alert(
        'This meeting time already exists. Please choose another time.'
      )

      return
    }

    setSlots((currentSlots) => [
      ...currentSlots,
      {
        id: nextSlotId,
        student: 'Open',
        time,
        status: 'free',
      },
    ])

    setNextSlotId(
      (current) => current + 1
    )

    setShowAddModal(false)
  }

  return (
    <section className="page active" id="ptm">
      {/* ================= HEADER ================= */}

      <div className="section-head">
        <div>
          <span className="eyebrow">
            Module 05
          </span>

          <h2>
            PTM scheduling
          </h2>
        </div>

        <button
          className="btn btn-primary"
          type="button"
          onClick={() =>
            setShowAddModal(true)
          }
        >
          + Add slot
        </button>
      </div>

      {/* ================= MEETING SLOTS ================= */}

      <div
        className="card"
        style={{
          padding: '22px',
          marginBottom: '20px',
        }}
      >
        <span className="eyebrow">
          Friday, 14 August
        </span>

        <h2
          style={{
            marginBottom: '14px',
          }}
        >
          Meeting slots
        </h2>

        <div className="slot-grid">
          {slots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              className={`slot ${slot.status}`}
              onClick={() =>
                handleSlotClick(slot)
              }
            >
              <span className="slot-student">
                {slot.student}
              </span>

              <span className="time">
                🕐 {slot.time}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ================= FEEDBACK ================= */}

      <div
        className="card"
        style={{
          padding: '22px',
        }}
      >
        <span className="eyebrow">
          Notes
        </span>

        <h2
          style={{
            marginBottom: '14px',
          }}
        >
          Booked slots &amp; feedback
        </h2>

        <div className="feedback-item">
          <div className="fhead">
            <b>
              Ahmed Bilal — Grade 8A
            </b>

            <span className="pill green">
              Completed
            </span>
          </div>

          <p>
            Strong improvement in Maths; recommended
            extra reading practice at home.
          </p>
        </div>

        <div className="feedback-item">
          <div className="fhead">
            <b>
              Hina Fatima — Grade 8C
            </b>

            <span className="pill gold">
              Scheduled
            </span>
          </div>

          <p>
            Discuss recent dip in Science scores and
            attendance pattern.
          </p>
        </div>

        <div className="feedback-item">
          <div className="fhead">
            <b>
              Zainab Aslam — Grade 8A
            </b>

            <span className="pill gold">
              Scheduled
            </span>
          </div>

          <p>
            Parent requested update on make-up work
            after medical leave.
          </p>
        </div>
      </div>

      {/* ================= ADD SLOT MODAL ================= */}

      {showAddModal && (
        <div
          className="modal-overlay"
          onClick={() =>
            setShowAddModal(false)
          }
        >
          <div
            className="time-picker-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">
                  New meeting
                </span>

                <h2>
                  Choose a time
                </h2>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() =>
                  setShowAddModal(false)
                }
              >
                ✕
              </button>
            </div>

            {/* DIGITAL CLOCK */}

            <div className="selected-time-display">
              <div className="clock-icon">
                🕐
              </div>

              <div className="digital-time">
                <span>
                  {selectedHour}
                </span>

                <b>:</b>

                <span>
                  {selectedMinute}
                </span>

                <small>
                  {period}
                </small>
              </div>
            </div>

            {/* HOUR SELECTOR */}

            <div className="time-picker-section">
              <span className="time-picker-label">
                Select hour
              </span>

              <div className="clock-grid">
                {hours.map((hour) => (
                  <button
                    key={hour}
                    type="button"
                    className={`clock-number ${
                      selectedHour === hour
                        ? 'selected'
                        : ''
                    }`}
                    onClick={() =>
                      setSelectedHour(hour)
                    }
                  >
                    {hour}
                  </button>
                ))}
              </div>
            </div>

            {/* MINUTE SELECTOR */}

            <div className="time-picker-section">
              <span className="time-picker-label">
                Select minutes
              </span>

              <div className="minute-row">
                {minutes.map((minute) => (
                  <button
                    key={minute}
                    type="button"
                    className={`minute-btn ${
                      selectedMinute === minute
                        ? 'selected'
                        : ''
                    }`}
                    onClick={() =>
                      setSelectedMinute(minute)
                    }
                  >
                    {minute}
                  </button>
                ))}
              </div>
            </div>

            {/* AM PM */}

            <div className="period-selector">
              <button
                type="button"
                className={
                  period === 'AM'
                    ? 'selected'
                    : ''
                }
                onClick={() =>
                  setPeriod('AM')
                }
              >
                AM
              </button>

              <button
                type="button"
                className={
                  period === 'PM'
                    ? 'selected'
                    : ''
                }
                onClick={() =>
                  setPeriod('PM')
                }
              >
                PM
              </button>
            </div>

            {/* ACTIONS */}

            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() =>
                  setShowAddModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"
                type="button"
                onClick={handleAddSlot}
              >
                + Add {selectedHour}:
                {selectedMinute} {period}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= BOOKING CONFIRMATION ================= */}

      {showConfirmModal && selectedSlot && (
        <div
          className="modal-overlay"
          onClick={() =>
            setShowConfirmModal(false)
          }
        >
          <div
            className="confirm-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="confirm-icon">
              📅
            </div>

            <span className="eyebrow">
              Confirm booking
            </span>

            <h2>
              Book this meeting?
            </h2>

            <p>
              You are about to book the{' '}
              <b>{selectedSlot.time}</b> PTM
              meeting slot.
            </p>

            <div className="confirm-time">
              🕐 {selectedSlot.time}
            </div>

            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() =>
                  setShowConfirmModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"
                type="button"
                onClick={confirmBooking}
              >
                Confirm booking
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}