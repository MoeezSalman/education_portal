'use client'

import { useEffect, useState } from 'react'

type Page =
  | 'dashboard'
  | 'users'
  | 'classes'
  | 'attendance'
  | 'exams'
  | 'announcements'
  | 'analytics'
  | 'settings'

const titles: Record<Page, [string, string]> = {
  dashboard: ['Good morning, Ayesha', 'Thursday, 13 August · Riverdale Campus'],
  users: ['User management', 'Add, edit and manage teachers, parents and students'],
  classes: ['Class & section management', 'Create classes, assign teachers and generate rosters'],
  attendance: ['Attendance overview', 'Daily and monthly analytics, manual correction'],
  exams: ['Exam & result management', 'Create exams, upload datesheets, approve report cards'],
  announcements: ['Announcements', 'Send messages and push notifications to users'],
  analytics: ['Analytics & reports', 'Insights by class, teacher and subject'],
  settings: ['Settings', 'Branding, notifications and integration setup'],
}

const nav: { id: Page; num: string; icon: string; label: string }[] = [
  { id: 'dashboard', num: '01', icon: '◐', label: 'Dashboard' },
  { id: 'users', num: '02', icon: '☺', label: 'User Management' },
  { id: 'classes', num: '03', icon: '▤', label: 'Class & Sections' },
  { id: 'attendance', num: '04', icon: '✓', label: 'Attendance' },
  { id: 'exams', num: '05', icon: '✎', label: 'Exams & Results' },
  { id: 'announcements', num: '06', icon: '📢', label: 'Announcements' },
  { id: 'analytics', num: '07', icon: '▥', label: 'Analytics & Reports' },
  { id: 'settings', num: '08', icon: '⚙', label: 'Settings' },
]

const users = [
  ['SR', 'Sana Rehman', 'Teacher', 'Grade 8A', 'Active', 'Class teacher'],
  ['MB', 'Mudassar Baig', 'Teacher', 'Grade 7B', 'Active', 'Subject teacher'],
  ['AB', 'Ahmed Bilal', 'Student', 'Grade 8A', 'Active', '—'],
  ['ZA', 'Zainab Aslam', 'Parent', 'Guardian of ZA-08', 'Pending', '—'],
  ['UT', 'Usman Tariq', 'Teacher', 'Grade 7 · Front Office', 'Suspended', 'Front desk'],
]

export default function AdminPortalExact() {
  const [page, setPage] = useState<Page>('dashboard')
  const [dark, setDark] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userFilter, setUserFilter] = useState('All (1,412)')
  const [attendanceMode, setAttendanceMode] = useState('Daily')
  const [announcementPush, setAnnouncementPush] = useState(true)
  const [whatsapp, setWhatsapp] = useState(true)
  const [emailDigest, setEmailDigest] = useState(false)
  const [smsFallback, setSmsFallback] = useState(true)

  useEffect(() => {
    document.documentElement.style.background = dark ? '#1B1B18' : '#F7F2E7'
  }, [dark])

  useEffect(() => {
    const href = '/admin-portal.css'
    let link = document.querySelector<HTMLLinkElement>(`link[href="${href}"]`)
    if (!link) {
      link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      document.head.appendChild(link)
    }
    return () => {
      link?.remove()
    }
  }, [])

  const changePage = (next: Page) => {
    setPage(next)
    if (window.innerWidth <= 900) setSidebarOpen(false)
    requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>('.bar .stem').forEach((el) => {
        el.style.height = `${el.dataset.h ?? 0}%`
      })
    })
  }

  const toggleSwitch = (setter: (v: boolean) => void, value: boolean) => setter(!value)

  return (
    <div className="admin-portal" data-theme={dark ? 'dark' : 'light'}>
      <div className="shell">
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-inner">
            <div className="brand">
              <div className="brand-mark">P</div>
              <div className="brand-text"><b>PTMS</b><span>Admin Portal</span></div>
            </div>

            <div className="teacher-chip">
              <div className="avatar">AK</div>
              <div className="who"><b>Ayesha Khan</b><span>Super Admin</span></div>
            </div>

            <nav className="tabs">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tab-btn ${page === item.id ? 'active' : ''}`}
                  onClick={() => changePage(item.id)}
                >
                  <span className="num">{item.num}</span>
                  <span className="ic">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="sidebar-foot">
              <button
                className="theme-toggle"
                type="button"
                onClick={() => setDark(!dark)}
              >
                <span>{dark ? 'Chalkboard dark' : 'Creamy light'}</span>
                <span className="toggle-track">
                  <span className="toggle-knob">{dark ? '☾' : '☀'}</span>
                </span>
              </button>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                className="menu-btn"
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                ☰
              </button>
              <div>
                <h1>{titles[page][0]}</h1>
                <div className="sub">{titles[page][1]}</div>
              </div>
            </div>

            <div className="top-actions">
              <div className="search">⌕ Search teachers, students, classes…</div>
              <button className="bell" type="button">🔔<span className="dot" /></button>
              <div className="avatar" style={{ width: 38, height: 38 }}>AK</div>
            </div>
          </div>

          <div className="content">
            {page === 'dashboard' && (
              <section className="page active">
                <div className="grid grid-4" style={{ marginBottom: 20 }}>
                  {[
                    ['School attendance', '✓', '94%', '▲ 2% vs yesterday', 'up'],
                    ['Active teachers', '☺', '62', '58 online today', 'up'],
                    ['Upcoming PTMs', '◷', '18', '5 today', 'warn'],
                    ['Students enrolled', '▤', '1,284', '+14 this month', 'up'],
                  ].map(([label, icon, val, trend, kind], i) => (
                    <div className="card stat-card fade-up" style={{ animationDelay: `${i * 0.05}s` }} key={label}>
                      <div className="top">
                        <span className="lbl">{label}</span>
                        <span className="icon-badge">{icon}</span>
                      </div>
                      <div className="val">{val}</div>
                      <span className={`trend ${kind}`}>{trend}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-2" style={{ marginBottom: 20 }}>
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">Overview</span>
                    <h2 style={{ marginBottom: 16 }}>Recent activity</h2>
                    {[
                      ['☺', '3 new teachers added to Grade 6', 'HR · 20 min ago'],
                      ['✎', 'Datesheet uploaded for Mid-Term exams', 'Exams desk · 1 hr ago'],
                      ['📢', 'Announcement sent to all parents', 'Admin · 2 hr ago'],
                      ['▤', 'Section 8D roster auto-generated', 'System · 3 hr ago'],
                    ].map(([ic, title, meta]) => (
                      <div className="list-row" key={title}>
                        <span style={{ fontSize: 16 }}>{ic}</span>
                        <div><div className="task-title">{title}</div><div className="task-meta">{meta}</div></div>
                      </div>
                    ))}
                  </div>

                  <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>Attendance %</span>
                    <div className="ring-wrap">
                      <svg width="150" height="150" viewBox="0 0 150 150">
                        <circle className="ring-bg" cx="75" cy="75" r="65" />
                        <circle className="ring-fg" cx="75" cy="75" r="65" />
                      </svg>
                      <div className="ring-center"><b>94%</b><span>Present today</span></div>
                    </div>
                    <div style={{ display: 'flex', gap: 16, marginTop: 16, fontSize: 11.5, color: 'var(--ink-soft)' }}>
                      <span>● 1,207 Present</span>
                      <span style={{ color: 'var(--chalk-coral)' }}>● 77 Absent</span>
                    </div>
                  </div>
                </div>

                <div className="card" style={{ padding: 22 }}>
                  <span className="eyebrow">This week</span>
                  <h2 style={{ marginBottom: 10 }}>Enrollment vs attendance trend</h2>
                  <BarChart values={[70, 82, 76, 90, 94, 60]} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} />
                </div>
              </section>
            )}

            {page === 'users' && (
              <section className="page active">
                <div className="section-head">
                  <div><span className="eyebrow">Module 02</span><h2>User management</h2></div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn btn-ghost" type="button">⇧ Bulk upload</button>
                    <button className="btn btn-primary" type="button">+ Add user</button>
                  </div>
                </div>
                <div className="filter-bar">
                  {['All (1,412)', 'Teachers (62)', 'Students (1,284)', 'Parents (966)'].map((x) => (
                    <button key={x} className={`chip-select ${userFilter === x ? 'active' : ''}`} onClick={() => setUserFilter(x)} type="button">{x}</button>
                  ))}
                </div>
                <div className="card" style={{ padding: '10px 18px', overflowX: 'auto' }}>
                  <table>
                    <thead><tr><th>Name</th><th>Role</th><th>Class / Dept</th><th>Status</th><th>Permissions</th><th /></tr></thead>
                    <tbody>
                      {users.map(([initials, name, role, cls, status, permissions]) => (
                        <tr key={name}>
                          <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}><div className="mini-avatar">{initials}</div><b>{name}</b></td>
                          <td>{role}</td><td>{cls}</td>
                          <td><span className={`pill ${status === 'Active' ? 'green' : status === 'Pending' ? 'gold' : 'coral'}`}>{status}</span></td>
                          <td>{permissions}</td>
                          <td className="row-actions"><button className="icon-btn" type="button">✎</button><button className="icon-btn danger" type="button">✕</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="card upload-drop">⇧ Drop an Excel/CSV file here to bulk-import users, or click to browse</div>
              </section>
            )}

            {page === 'classes' && (
              <section className="page active">
                <div className="section-head"><div><span className="eyebrow">Module 03</span><h2>Class &amp; section management</h2></div><button className="btn btn-primary" type="button">+ New class</button></div>
                <div className="grid grid-3">
                  <ClassCard grade="Grade 8" section="Section A" teacher="Sana Rehman" count="32 students" status="Roster ready" />
                  <ClassCard grade="Grade 8" section="Section C" teacher="Hina Fatima" count="29 students" status="Roster ready" />
                  <ClassCard grade="Grade 7" section="Section B" teacher="Mudassar Baig" count="31 students" status="Roster pending" pending />
                </div>
                <div className="card" style={{ padding: 22, marginTop: 18 }}>
                  <span className="eyebrow">Assignment</span><h2 style={{ marginBottom: 14 }}>Assign teacher &amp; subjects</h2>
                  <div className="grid grid-3">
                    <Field label="Class & section"><select><option>Grade 8 · Section A</option><option>Grade 7 · Section B</option></select></Field>
                    <Field label="Class teacher"><select><option>Sana Rehman</option><option>Hina Fatima</option></select></Field>
                    <Field label="Subjects"><select><option>Maths, Science, English</option></select></Field>
                  </div>
                  <button className="btn btn-primary" type="button">Save assignment</button>
                </div>
              </section>
            )}

            {page === 'attendance' && (
              <section className="page active">
                <div className="section-head">
                  <div><span className="eyebrow">Module 04</span><h2>Attendance overview</h2></div>
                  <div style={{ display: 'flex', background: 'var(--bg-soft)', border: '1px solid var(--rule-strong)', borderRadius: 999, padding: 3 }}>
                    {['Daily', 'Monthly'].map((x) => <button key={x} className={`chip-select ${attendanceMode === x ? 'active' : ''}`} style={{ border: 'none' }} onClick={() => setAttendanceMode(x)} type="button">{x}</button>)}
                  </div>
                </div>
                <div className="grid grid-4" style={{ marginBottom: 18 }}>
                  <Stat label="Present" value="1,207" trend="94% of total" kind="up" />
                  <Stat label="Absent" value="58" trend="4.5%" kind="warn" />
                  <Stat label="Leave" value="19" trend="1.5%" kind="warn" />
                  <Stat label="Not marked" value="3" trend="Needs correction" kind="warn" />
                </div>
                <div className="card" style={{ padding: '10px 18px', overflowX: 'auto' }}>
                  <table>
                    <thead><tr><th>Student</th><th>Class</th><th>Status</th><th>Marked by</th><th /></tr></thead>
                    <tbody>
                      {[
                        ['AB','Ahmed Bilal','Grade 8A','Present','S. Rehman','green'],
                        ['HF','Hina Fatima','Grade 8C','Absent','H. Fatima','coral'],
                        ['ZA','Zainab Aslam','Grade 8A','Leave','S. Rehman','gold'],
                        ['UT','Usman Tariq','Grade 7B','Not marked','—',''],
                      ].map(([i,n,c,s,m,k]) => <tr key={n}><td style={{ display:'flex',gap:10,alignItems:'center' }}><div className="mini-avatar">{i}</div>{n}</td><td>{c}</td><td><span className={`pill ${k}`}>{s}</span></td><td>{m}</td><td className="row-actions"><button className="icon-btn" type="button">✎</button></td></tr>)}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {page === 'exams' && (
              <section className="page active">
                <div className="section-head"><div><span className="eyebrow">Module 05</span><h2>Exam &amp; result management</h2></div><button className="btn btn-primary" type="button">+ Create exam</button></div>
                <div className="grid grid-2" style={{ marginBottom: 18 }}>
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">Setup</span><h2 style={{ marginBottom: 14 }}>Create exam</h2>
                    <Field label="Exam name"><input placeholder="Mid-Term Assessment 2026" /></Field>
                    <Field label="Mark distribution"><input placeholder="Theory 70 · Practical 30" /></Field>
                    <div className="upload-drop">⇧ Upload datesheet (PDF / Excel)</div>
                  </div>
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">Approvals</span><h2 style={{ marginBottom: 14 }}>Report cards awaiting approval</h2>
                    <Approval title="Grade 8A — Term 1 report cards" meta="32 submitted by S. Rehman" status="Pending" />
                    <Approval title="Grade 7B — Term 1 report cards" meta="31 submitted by M. Baig" status="Pending" />
                    <Approval title="Grade 8C — Term 1 report cards" meta="Approved by admin" status="Approved" approved />
                    <button className="btn btn-primary" style={{ marginTop: 8 }} type="button">Approve selected</button>
                  </div>
                </div>
              </section>
            )}

            {page === 'announcements' && (
              <section className="page active">
                <div className="section-head"><div><span className="eyebrow">Module 06</span><h2>Announcements</h2></div></div>
                <div className="grid grid-2">
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">Compose</span><h2 style={{ marginBottom: 14 }}>Send new announcement</h2>
                    <Field label="Audience"><select><option>All users</option><option>Teachers only</option><option>Parents only</option><option>Students only</option></select></Field>
                    <Field label="Message"><input placeholder="Staff meeting moved to 3:30 PM in the main hall." /></Field>
                    <Setting label="Push to teacher & parent apps" description="Sends as an in-app notification" on={announcementPush} setOn={setAnnouncementPush} />
                    <button className="btn btn-primary" type="button">Send announcement</button>
                  </div>
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">History</span><h2 style={{ marginBottom: 14 }}>Recent announcements</h2>
                    <Notice icon="📢" title="Staff meeting rescheduled" text="Moved from 3:00 PM to 3:30 PM in the main hall." time="12 min ago" unread />
                    <Notice icon="📅" title="PTM week reminder" text="Parent-teacher meetings run 14–17 August this term." time="2 hr ago" />
                    <Notice icon="⚠" title="Exam datesheet published" text="Mid-Term datesheet is now visible to all classes." time="1 day ago" />
                  </div>
                </div>
              </section>
            )}

            {page === 'analytics' && (
              <section className="page active">
                <div className="section-head"><div><span className="eyebrow">Module 07</span><h2>Analytics &amp; reports</h2></div><div style={{ display:'flex',gap:10 }}><button className="btn btn-ghost" type="button">⇩ Export PDF</button><button className="btn btn-primary" type="button">⇩ Export Excel</button></div></div>
                <div className="card" style={{ padding: 22, marginBottom: 18 }}>
                  <span className="eyebrow">By class</span><h2 style={{ marginBottom: 10 }}>Average performance</h2>
                  <BarChart values={[82,76,88,71,79]} labels={['8A','8B','8C','7A','7B']} />
                </div>
                <div className="grid grid-3">
                  <InfoCard eyebrow="Teachers" title="Attendance compliance" text="98% of teachers marked attendance on time this week." />
                  <InfoCard eyebrow="Subjects" title="Lowest average" text="Science trails other subjects by 6 points school-wide." />
                  <InfoCard eyebrow="Branches" title="Best performing" text="Riverdale Campus leads with 94% average attendance." />
                </div>
              </section>
            )}

            {page === 'settings' && (
              <section className="page active">
                <div className="section-head"><div><span className="eyebrow">Module 08</span><h2>Settings</h2></div></div>
                <div className="grid grid-2">
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">Branding</span><h2 style={{ marginBottom: 14 }}>School branding</h2>
                    <div style={{ display:'flex',alignItems:'center',gap:14,marginBottom:16 }}><div className="logo-box">P</div><button className="btn btn-ghost" type="button">Upload logo</button></div>
                    <Field label="School name"><input defaultValue="PTMS Riverdale Campus" /></Field>
                    <Field label="Theme accent"><select><option>Chalk coral (default)</option><option>Ink green</option><option>Gold</option></select></Field>
                    <button className="btn btn-primary" type="button">Save branding</button>
                  </div>
                  <div className="card" style={{ padding: 22 }}>
                    <span className="eyebrow">Preferences</span><h2 style={{ marginBottom: 6 }}>Notifications</h2>
                    <Setting label="WhatsApp alerts" description="Absentee & announcement pushes" on={whatsapp} setOn={setWhatsapp} />
                    <Setting label="Email digests" description="Daily summary to admins" on={emailDigest} setOn={setEmailDigest} />
                    <Setting label="SMS fallback" description="Used when WhatsApp fails" on={smsFallback} setOn={setSmsFallback} />
                  </div>
                </div>
                <div className="card" style={{ padding:22, marginTop:18 }}>
                  <span className="eyebrow">Integrations</span><h2 style={{ marginBottom:14 }}>API &amp; integration setup</h2>
                  <div className="grid grid-3">
                    <Field label="SMS gateway key"><input placeholder="sk_live_••••••••" /></Field>
                    <Field label="WhatsApp Business ID"><input placeholder="wa_biz_••••••••" /></Field>
                    <Field label="Email SMTP host"><input placeholder="smtp.ptms-school.com" /></Field>
                  </div>
                  <button className="btn btn-primary" type="button">Save integration settings</button>
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

function BarChart({ values, labels }: { values: number[]; labels: string[] }) {
  return <div className="bar-chart">{values.map((v, i) => <div className="bar" key={labels[i]}><div className="stem" data-h={v} style={{ height: `${v}%` }} /><span>{labels[i]}</span></div>)}</div>
}

function ClassCard({ grade, section, teacher, count, status, pending }: { grade:string; section:string; teacher:string; count:string; status:string; pending?:boolean }) {
  return <div className="card" style={{ padding:18 }}><span className="eyebrow">{grade}</span><h2 style={{ marginBottom:6 }}>{section}</h2><p style={{ fontSize:12.5,color:'var(--ink-soft)',marginBottom:10 }}>Class teacher: {teacher}</p><div style={{ display:'flex',justifyContent:'space-between',fontSize:12,color:'var(--ink-faint)' }}><span>{count}</span><span className={`pill ${pending ? 'gold' : 'green'}`}>{status}</span></div></div>
}

function Field({ label, children }: { label:string; children:React.ReactNode }) {
  return <div className="field"><label>{label}</label>{children}</div>
}

function Stat({ label, value, trend, kind }: { label:string; value:string; trend:string; kind:'up'|'warn' }) {
  return <div className="card stat-card"><div className="lbl">{label}</div><div className="val">{value}</div><span className={`trend ${kind}`}>{trend}</span></div>
}

function Approval({ title, meta, status, approved }: { title:string; meta:string; status:string; approved?:boolean }) {
  return <div className="list-row"><div><div className="task-title">{title}</div><div className="task-meta">{meta}</div></div><span className={`pill ${approved ? 'green' : 'gold'}`} style={{ marginLeft:'auto' }}>{status}</span></div>
}

function Notice({ icon, title, text, time, unread }: { icon:string; title:string; text:string; time:string; unread?:boolean }) {
  return <div className={`notif-item ${unread ? 'unread' : ''}`}><div className="notif-ic">{icon}</div><div style={{ flex:1 }}><h4>{title}</h4><p>{text}</p></div><div className="notif-time">{time}</div></div>
}

function InfoCard({ eyebrow, title, text }: { eyebrow:string; title:string; text:string }) {
  return <div className="card" style={{ padding:18 }}><span className="eyebrow">{eyebrow}</span><h2 style={{ marginBottom:6 }}>{title}</h2><p style={{ fontSize:12.5,color:'var(--ink-soft)' }}>{text}</p></div>
}

function Setting({ label, description, on, setOn }: { label:string; description:string; on:boolean; setOn:(v:boolean)=>void }) {
  return <div className="setting-row"><div><b>{label}</b><span className="d">{description}</span></div><button type="button" className={`switch ${on ? 'on' : ''}`} onClick={() => setOn(!on)} aria-label={`Toggle ${label}`}><span className="knob" /></button></div>
}
