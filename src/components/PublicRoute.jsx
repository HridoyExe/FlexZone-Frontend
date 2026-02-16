
import { Navigate } from "react-router-dom";
import useAuthContext from "../hooks/useAuthContext";

const PublicRoute = ({ children }) => {
    const { user, loading } = useAuthContext();

    if (loading) return <div className="flex h-screen items-center justify-center"><span className="loading loading-spinner loading-lg"></span></div>;

    if (user) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default PublicRoute;
