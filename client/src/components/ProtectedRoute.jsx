import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap any dashboard route. Pass `roles` (array) to additionally
// restrict access to specific roles, e.g. <ProtectedRoute roles={["admin"]}>
function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();

  if (!user.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
