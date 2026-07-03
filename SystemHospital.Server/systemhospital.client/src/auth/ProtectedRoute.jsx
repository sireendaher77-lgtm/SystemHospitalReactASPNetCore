import { Navigate } from "react-router-dom";
import TokenService from "./TokenService";

function ProtectedRoute({ children }) {

    if (!TokenService.isAuthenticated()) {
        return <Navigate to="/login" />;
    }

    return children;
}

export default ProtectedRoute;