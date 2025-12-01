import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Nav from './components/Nav'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import { useAuth } from './context/AuthContext'

function App() {
  const { user } = useAuth()

  return (
    <div className="app-root">
      <Nav />

      <main className="container">
        <Routes>
          <Route path="/" element={user ? <Navigate to="/profile" /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
