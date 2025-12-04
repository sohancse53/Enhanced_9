import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home";
import GameDetails from "../pages/GameDetails";
import Register from "../pages/Register";
import Login from "../pages/Login";
import AuthLayout from "../layouts/AuthLayout";
import Error from "../components/Error";
import MyProfile from "../pages/MyProfile";
import UpdateProfile from "../pages/UpdateProfile";
import ForgetPassword from "../pages/ForgetPassword";
import PrivateRoute from "./PrivateRoute";
import LoadingSpinner from "../components/LoadingSpinner";
import GameGallery from "../pages/GameGallery";
import AboutUs from "../components/AboutUs";
import SupportSection from "../components/SupportSection";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () => fetch("/games.json"),
        hydrateFallbackElement: <LoadingSpinner />,
      },
        {
        path: "/aboutUs",
        element: <AboutUs />,
      },
        {
        path: "/support",
        element: <SupportSection />,
      },
      {
        path: "/myprofile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/updateprofile",
        element: (
          <PrivateRoute>
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/gameDetails/:id",
        element: <GameDetails />,

        loader: () => fetch("/games.json"),
        hydrateFallbackElement: <LoadingSpinner />,
      },
      {
        path: "/gamegallery",
        element: <GameGallery />,
        loader: () => fetch("/games.json"),
        hydrateFallbackElement: <LoadingSpinner />,
      },
    
    ],
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "/auth/register",
        element: <Register />,
      },
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/forgetpassword",
        element: <ForgetPassword />,
      },
    ],
  },
]);

export default router;
