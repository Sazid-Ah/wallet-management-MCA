import { Navigate, Outlet } from "react-router-dom"

const AdminProtectedRoutes = () => {

    // ✅ Get admin from localStorage (not user)
    const admin = JSON.parse(localStorage.getItem("admin"))

    console.log("AdminProtectedRoutes admin:", admin)

    if (!admin) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

export default AdminProtectedRoutes
