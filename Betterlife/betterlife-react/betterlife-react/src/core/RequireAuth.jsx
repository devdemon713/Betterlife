import { Navigate, useLocation } from 'react-router-dom';

export function RequireAuth({ children, roles }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const location = useLocation();

  if (!token || !role) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles) {
    const isAdmin = role === 'admin';
    const hasAccess = roles.includes(role);
    if (!hasAccess && !isAdmin) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return children;
}
