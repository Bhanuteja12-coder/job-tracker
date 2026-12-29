import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import EditJob from './pages/EditJob'
import Jobs from './pages/Jobs'
import Landing from './pages/Landing'
import NewJob from './pages/NewJob'
import Register from './pages/Register'
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/new" element={<NewJob />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs/:id/edit" element={<EditJob />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}