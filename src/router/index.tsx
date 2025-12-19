import { createBrowserRouter } from "react-router-dom";
import { Home } from "../pages/home";


export const router = createBrowserRouter ([
    {
        path: import.meta.env.VITE_ROUTE_HOME ,
        element: <Home />,
    },
])