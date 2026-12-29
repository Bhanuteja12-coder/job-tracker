import { Link, NavLink } from 'react-router-dom'
export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">JobTrail</Link>
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/new">New</NavLink>
        <NavLink to="/jobs" end>View</NavLink>
        <NavLink to="/register">Sign up</NavLink>
      </nav>
    </header>
  )
}