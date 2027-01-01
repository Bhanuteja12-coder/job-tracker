import { Link, NavLink } from "react-router-dom";
export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        JobTrail
      </Link>
      <nav>
        {user ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/new">New</NavLink>
            <NavLink to="/jobs" end>
              View
            </NavLink>
            <button
              className="logout"
              onClick={onLogout}
              title={`Logged in as ${user.username}`}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
