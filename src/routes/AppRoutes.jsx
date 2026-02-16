import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Checkout from "../pages/Checkout";
import Classes from "../pages/Classes";
import Bookings from "../pages/Bookings";
import Profile from "../pages/Profile";
import Dashboard from "../pages/Dashboard";
import StaffDashboard from "../pages/StaffDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import FitnessClassAdd from "../pages/FitnessClassAdd";
import Memberships from "../pages/Memberships";
import ActivateAccount from "../features/profile/ActiveAccount";
import PrivateRoute from "../components/PrivateRoute";
import PublicRoute from "../components/PublicRoute";
import ResetPassword from "../features/profile/ResetPassword";
import ResendActivationForm from "../features/profile/ResendActivationForm";
import ConfirmPassword from "../features/profile/ConfirmPassword";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route path="/memberships" element={<Memberships />} />
        <Route path="/classes" element={<Classes />} />

        <Route
          path="/activate/:uid/:token"
          element={
            <PublicRoute>
              <ActivateAccount />
            </PublicRoute>
          }
        />

        <Route
          path="/reset-password"
          element={
            <PublicRoute>
              <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <ResetPassword />
              </div>
            </PublicRoute>
          }
        />

        <Route
          path="/resend-activation"
          element={
            <PublicRoute>
              <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <ResendActivationForm />
              </div>
            </PublicRoute>
          }
        />

        <Route
          path="/password/reset/confirm/:uid/:token"
          element={
            <PublicRoute>
              <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <ConfirmPassword />
              </div>
            </PublicRoute>
          }
        />

        {/* Private Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route
          path="/bookings"
          element={
            <PrivateRoute>
              <Bookings />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout/:planId"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />

        <Route
          path="/staff/dashboard"
          element={
            <PrivateRoute staffOnly={true}>
              <StaffDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute adminOnly={true}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/staff/add-class"
          element={
            <PrivateRoute staffOnly={true}>
              <FitnessClassAdd />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/add-class"
          element={
            <PrivateRoute adminOnly={true}>
              <FitnessClassAdd />
            </PrivateRoute>
          }
        />

      </Route>

      {/* Catch All */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
