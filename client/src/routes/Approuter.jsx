import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/Mainlayout";
import LoginPage from "../pages/LoginPage";
import DashBoardPage from "../pages/DashBoardPage";
import SignUpPage from "../pages/SignUpPage";
import { AuthRedirect, ProtectedRoute } from "../utils/AuthRedirect";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: (
          <AuthRedirect>
            <DashBoardPage />
          </AuthRedirect>
        ),
      },
      {
        path: "/login",
        element: (
          <ProtectedRoute>
            <LoginPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/signup",
        element: (
          <ProtectedRoute>
            <SignUpPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
export default function AppRouter() {
  return <RouterProvider router={router} />;
}
