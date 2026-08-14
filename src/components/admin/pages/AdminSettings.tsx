'use client'

import { useState } from 'react'

export default function AdminSettings() {
  const [schoolName, setSchoolName] = useState('PTMS Riverdale Campus')
  const [themeAccent, setThemeAccent] = useState('Chalk coral (default)')
  const [whatsapp, setWhatsapp] = useState(true)
  const [emailDigest, setEmailDigest] = useState(false)
  const [smsFallback, setSmsFallback] = useState(true)
  const [smsKey, setSmsKey] = useState('')
  const [waId, setWaId] = useState('')
  const [smtpHost, setSmtpHost] = useState('')

  return (
    <section className="page active" id="settings">
      <div className="section-head">
        <div>
          <span className="eyebrow">Module 08</span>
          <h2>Settings</h2>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card" style={{ padding: 22 }}>
          <span className="eyebrow">Branding</span>
          <h2 style={{ marginBottom: 14 }}>School branding</h2>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 16,
            }}
          >
            <div className="logo-box">P</div>
            <button className="btn btn-ghost" type="button">
              Upload logo
            </button>
          </div>

          <div className="field">
            <label>School name</label>
            <input
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Theme accent</label>
            <select
              value={themeAccent}
              onChange={(e) => setThemeAccent(e.target.value)}
            >
              <option>Chalk coral (default)</option>
              <option>Ink green</option>
              <option>Gold</option>
            </select>
          </div>

          <button className="btn btn-primary" type="button">
            Save branding
          </button>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <span className="eyebrow">Preferences</span>
          <h2 style={{ marginBottom: 6 }}>Notifications</h2>

          <div className="setting-row">
            <div>
              <b>WhatsApp alerts</b>
              <span className="d">Absentee &amp; announcement pushes</span>
            </div>
            <div
              className={`switch ${whatsapp ? 'on' : ''}`}
              onClick={() => setWhatsapp(!whatsapp)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setWhatsapp(!whatsapp)
              }}
            >
              <div className="knob" />
            </div>
          </div>

          <div className="setting-row">
            <div>
              <b>Email digests</b>
              <span className="d">Daily summary to admins</span>
            </div>
            <div
              className={`switch ${emailDigest ? 'on' : ''}`}
              onClick={() => setEmailDigest(!emailDigest)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ')
                  setEmailDigest(!emailDigest)
              }}
            >
              <div className="knob" />
            </div>
          </div>

          <div className="setting-row">
            <div>
              <b>SMS fallback</b>
              <span className="d">Used when WhatsApp fails</span>
            </div>
            <div
              className={`switch ${smsFallback ? 'on' : ''}`}
              onClick={() => setSmsFallback(!smsFallback)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ')
                  setSmsFallback(!smsFallback)
              }}
            >
              <div className="knob" />
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 22, marginTop: 18 }}>
        <span className="eyebrow">Integrations</span>
        <h2 style={{ marginBottom: 14 }}>API &amp; integration setup</h2>

        <div className="grid grid-3">
          <div className="field">
            <label>SMS gateway key</label>
            <input
              placeholder="sk_live_••••••••"
              value={smsKey}
              onChange={(e) => setSmsKey(e.target.value)}
            />
          </div>
          <div className="field">
            <label>WhatsApp Business ID</label>
            <input
              placeholder="wa_biz_••••••••"
              value={waId}
              onChange={(e) => setWaId(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Email SMTP host</label>
            <input
              placeholder="smtp.ptms-school.com"
              value={smtpHost}
              onChange={(e) => setSmtpHost(e.target.value)}
            />
          </div>
        </div>

        <button className="btn btn-primary" type="button">
          Save integration settings
        </button>
      </div>
    </section>
  )
}
