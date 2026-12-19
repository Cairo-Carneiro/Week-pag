import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import OnboardingPage from "../pages/OnboardingPage";
import EventoDetailPage from "../pages/EventoDetailPage";
import AdminPage from "../pages/AdminPage";
import LoginPage from "../pages/LoginPage";
import PrivateRoute from "./PrivateRoute";
import RouteError from "./RouteError";

const router = createBrowserRouter([
  {
    errorElement: <RouteError />,
    children: [
    {
        path: "/",
        element: <HomePage />,
    },
    {
        path: "/agenda",
        element: <OnboardingPage />,
    },
    {
        path: "/evento/:id",
        element: <EventoDetailPage />,
    },
    {
        path: "/admin",
        element: <PrivateRoute><AdminPage /></PrivateRoute>,
    },
    {
        path: "/login",
        element: <LoginPage />,
    },
    ],
  },
]);

export default router;
