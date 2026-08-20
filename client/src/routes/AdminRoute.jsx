import ProtectedRoute from "../components/ProtectedRoute";

// Convenience wrapper: only an authenticated admin may pass through
const AdminRoute = ({ children }) => (
  <ProtectedRoute roles={["admin"]}>{children}</ProtectedRoute>
);

export default AdminRoute;
