import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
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

    const user = users.find(u => u.email === email && u.password === password)
    if (!user) {
      setError('Invalid email or password')
      return
    }

    // Save current user (omit password)
    const { password: _p, ...safe } = user
    // update localStorage (AuthProvider will also sync when setUser runs)
    localStorage.setItem('currentUser', JSON.stringify(safe))
    // update context so Nav updates immediately
    auth.setUser(safe)
    navigate('/profile')
  }

  return (
    <div className="card form-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />

        <label>Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button className="btn">Login</button>
          <Link to="/register" className="link">Create an account</Link>
        </div>
      </form>
    </div>
  )
}

