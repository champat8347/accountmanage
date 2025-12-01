import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function loadUsers() {
  try {
    const raw = localStorage.getItem('users')
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

export default function Profile() {
  const navigate = useNavigate()
  const { user: ctxUser, setUser: setCtxUser } = useAuth()
  const [user, setUser] = useState(null)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Prefer context user when available
    const raw = localStorage.getItem('currentUser')
    if (!raw) {
      navigate('/login')
      return
    }
    const u = ctxUser || JSON.parse(raw)
    setUser(u)
    setName(u.name)
    setEmail(u.email)
  }, [])

  function handleSave() {
    const users = loadUsers()
    const idx = users.findIndex(u => u.email === user.email)
    if (idx === -1) {
      setMessage('User not found')
      return
    }

    // Prevent setting email to an address already in use by another account
    if (email !== user.email && users.find(u => u.email === email)) {
      setMessage('Email already in use')
      return
    }

    users[idx] = { ...users[idx], name, email }
    localStorage.setItem('users', JSON.stringify(users))

    const { password, ...safe } = users[idx]
    localStorage.setItem('currentUser', JSON.stringify(safe))
    setUser(safe)
    setCtxUser(safe)
    setEditing(false)
    setMessage('Profile updated')
  }

  if (!user) return null

  return (
    <div className="card form-card">
      <h2>My Account</h2>
      <div className="field">
        <label>Name</label>
        {editing ? (
          <input value={name} onChange={e => setName(e.target.value)} />
        ) : (
          <div className="value">{user.name}</div>
        )}
      </div>

      <div className="field">
        <label>Email</label>
        {editing ? (
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" />
        ) : (
          <div className="value">{user.email}</div>
        )}
      </div>

      {message && <div className="message">{message}</div>}

      <div className="form-actions">
        {editing ? (
          <>
            <button className="btn" onClick={handleSave}>Save</button>
            <button className="btn alt" onClick={() => { setEditing(false); setName(user.name); setEmail(user.email); }}>Cancel</button>
          </>
        ) : (
          <button className="btn" onClick={() => setEditing(true)}>Edit Profile</button>
        )}
      </div>
    </div>
  )
}
