import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import App from "./App.jsx";
import LandingPage from "./pages/Landing/LandingPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import DashboardPage from "./pages/Dashboard/DashboardPage.jsx";
import LoginPage from "./pages/Login/LoginPage.jsx";
import RegisterPage from "./pages/Register/RegisterPage.jsx";
import ProfilePage from "./pages/Profile/ProfilePage.jsx";
import CharacterListPage from "./pages/CharacterList/CharacterListPage.jsx";
import CharacterFormPage from "./pages/CharacterForm/CharacterFormPage.jsx";
import CharacterDetailPage from "./pages/CharacterDetail/CharacterDetailPage.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

import "./styles/main.scss";
import InventorySetupPage from "./pages/InventorySetup/InventorySetupPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <Dashboard />,
            children: [
              { path: "dashboard", element: <DashboardPage /> },
              { path: "dashboard/profile", element: <ProfilePage /> },
              { path: "dashboard/characters", element: <CharacterListPage /> },
              { path: "dashboard/characters/new", element: <CharacterFormPage /> },
              { path: "dashboard/characters/:id", element: <CharacterDetailPage /> },
              { path: "dashboard/characters/:id/inventory-setup", element: <InventorySetupPage /> },
              { path: "dashboard/characters/:id/edit", element: <CharacterFormPage /> },
            ],
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>
);