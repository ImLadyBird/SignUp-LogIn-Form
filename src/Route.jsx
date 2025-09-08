import { createBrowserRouter } from "react-router";
import Signup from "./Component/Signup";
import Login from "./Component/Login";
import Dashboard from "./Component/Dashboard";

export const router = createBrowserRouter([
    {
        path : "/",
        element : <Signup/>
    },
    {
        path : "login",
        element : <Login />
    },
    {
        path : "dashboard",
        element : <Dashboard />
    }
])