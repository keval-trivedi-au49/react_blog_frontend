import { Navigate, Outlet } from "react-router-dom"
import { NavBar } from "../Components/NavBar";
import { useAuth } from "../context/AuthContext";

export const ProtectedLayout = () => {
    const { isLoggedIn } = useAuth();

    if (!isLoggedIn) {
        return <Navigate to="/" replace />
    }

    return (
        <div className="app-shell">
            <NavBar />
            <div className="app-shell__content">
                <Outlet />
            </div>
        </div>
    );
}
