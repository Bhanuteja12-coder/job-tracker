import { Navigate, Outlet, useLocation } from "react-router-dom";
export default function ProtectedRoute({ user }) {
  const location = useLocation();
  if (!user) {
    // Remember where they wanted to go
    const from = location.pathname + location.search;
    return <Navigate to="/login" replace state={{ from }} />;
  }
  return <Outlet />;
}
