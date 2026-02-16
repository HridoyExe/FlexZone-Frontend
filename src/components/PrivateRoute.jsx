import { Navigate } from "react-router-dom";
import useAuthContext from "../hooks/useAuthContext";
import { isAdmin, isStaff, isStaffOrAdmin, getDashboardRoute } from "../utils/permissions";

const PrivateRoute = ({ children, adminOnly = false, staffOnly = false }) => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin(user)) {
    return <Navigate to={getDashboardRoute(user)} replace />;
  }

  if (staffOnly && !isStaff(user)) {
    return <Navigate to={getDashboardRoute(user)} replace />;
  }

  return children;
};

export default PrivateRoute;
