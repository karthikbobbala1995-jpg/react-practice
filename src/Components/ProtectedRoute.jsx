import { useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "../Context/UserContext";

function ProtectedRoute({ children }) {

    const userData = useContext(UserContext);

    console.log('[ProtectedRoute]', userData);


    if (!userData.userInfo.isLogged) {
        return <Navigate to="/login" />
    }

    return children;
}

export default ProtectedRoute;