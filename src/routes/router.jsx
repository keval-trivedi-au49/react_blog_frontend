import { createBrowserRouter } from 'react-router-dom';
import Login from '../Components/Auth/Login';
import { Dashboard } from '../Components/Dashboard';
import { ProtectedLayout } from './ProtectedRoute';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Login />
    },
    {
        element: <ProtectedLayout />,
        children: [
            {
                path: "/dashboard",
                element: <Dashboard />
            }
        ]
    }
])