import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "../contexts/AuthContext";
import ProtectedRoute from "../components/ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import UserInfoPage from "../pages/UserInfoPage";
import AdminPage from "../pages/AdminPage";
import MemberPage from "../pages/MemberPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Any authenticated user */}
          <Route
            path="/user-info"
            element={
              <ProtectedRoute>
                <UserInfoPage />
              </ProtectedRoute>
            }
          />

          {/* Admin role only */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="Admin">
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* Member role only */}
          <Route
            path="/member"
            element={
              <ProtectedRoute role="Member">
                <MemberPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
