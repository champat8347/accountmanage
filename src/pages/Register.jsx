import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const auth = useAuth()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const raw = localStorage.getItem('users')
    const users = raw ? JSON.parse(raw) : []

    if (users.find(u => u.email === email)) {
      setError('Email already registered')
      return
    }

    const newUser = { id: Date.now(), name, email, password }
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))

    const { password: _p, ...safe } = newUser
    localStorage.setItem('currentUser', JSON.stringify(safe))
    // update context so Nav updates immediately
    auth.setUser(safe)
    navigate('/profile')
  }

  return (
    <div className="card form-card">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>Full name</label>
        <input value={name} onChange={e => setName(e.target.value)} required />

        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />

        <label>Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button className="btn">Create account</button>
          <Link to="/login" className="link">Already have an account?</Link>
        </div>
      </form>
    </div>
  )
}
