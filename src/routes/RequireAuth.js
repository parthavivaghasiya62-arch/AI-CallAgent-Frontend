import React from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectCurrentToken, selectCurrentUser, selectPermissions } from "../redux/auth/slice";
import { hasPermission } from "helpers";

const RequireAuth = (props) => {
    const token = useSelector(selectCurrentToken);
    const user = useSelector(selectCurrentUser);
    const permissions = useSelector(selectPermissions);
    const location = useLocation();

    if (!token || !user) {
        return (
            <Navigate to={{ pathname: "/login", state: { from: props.location } }} replace />
        );
    };

    if (!hasPermission(props.permission, permissions)) {
        const previousPath = location.state?.from || "/";
        return (
            <Navigate to={{ pathname: previousPath, state: { from: props.location } }} replace />
        );
    }

    return (<React.Fragment>
        {props.children}
    </React.Fragment>);
};
export default RequireAuth;