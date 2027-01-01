import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { getMe, logout } from './api'
import { clearToken, getToken, saveToken } from './auth'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import EditJob from './pages/EditJob'
import Jobs from './pages/Jobs'
import Landing from './pages/Landing'
import Login from './pages/Login'
import NewJob from './pages/NewJob'
import Register from './pages/Register'
export default function App() {
  const [user, setUser] = useState(null);
  // True while we check a saved token after a page refresh
  const [checking, setChecking] = useState(() => Boolean(getToken()));
  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener("auth-expired", onExpired);
    if (getToken()) {
      getMe()
        .then(setUser)
        .catch(() => {})
        .finally(() => setChecking(false));
    }
    return () => window.removeEventListener("auth-expired", onExpired);
  }, []);
  function handleLogin(data) {
    saveToken(data.token);
    setUser(data.user);
  }
  async function handleLogout() {
    try {
      await logout();
    } catch {
      // Even if the server can't be reached, forget the token here
    }
    clearToken();
    setUser(null);
  }
  if (checking) return <p className="container">Loading...</p>;
  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/login"
          element={<Login user={user} onLogin={handleLogin} />}
        />
        {/* Everything inside needs a logged in user */}
        <Route element={<ProtectedRoute user={user} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/new" element={<NewJob />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id/edit" element={<EditJob />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}