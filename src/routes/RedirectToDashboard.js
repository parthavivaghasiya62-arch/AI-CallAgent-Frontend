import React from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectCurrentToken } from "../redux/auth/slice"

const RedirectToDashboard = () => {
    const token = useSelector(selectCurrentToken)
    const location = useLocation();
    return (
        token ?  <Navigate to="/dashboard" state={{ from: location }} replace /> : <Outlet />
    )
}
export default RedirectToDashboard;