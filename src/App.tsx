import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layout Components (Layout)
import MainLayout from "./components/layout/MainLayout.jsx"; // شامل Sidebar

// Core Components (پایه)
import Login from "./components/modules/Login.jsx";
import ClientForm from "./components/modules/ClientForm.jsx";
import DataFiles from "./components/modules/Reports/DataFiles.jsx"; // صفحه گزارش‌ها
import Dashboard from "./components/modules/Dashboard/Dashboard.jsx"; // صفحه اصلی/داشبورد جدید
import Settings from "./components/modules/Settings.jsx"; // صفحه تنظیمات
import AssetInventory from './components/modules/AssetInventory'; // 👈 صفحه جدید
import Remediation from './components/modules/Remediation';


// Placeholder برای صفحات خصوصی
const PrivateRoute = ({ children, isAuthenticated }) => {
  // اگر کاربر احراز هویت شده باشد، محتوا را داخل MainLayout (با Sidebar) نمایش می‌دهد.
  return isAuthenticated ? (
    <MainLayout>{children}</MainLayout>
  ) : (
    <Navigate to="/login" />
  );
};

const App = () => {
  // Mock State - در برنامه واقعی باید با Context/Redux مدیریت شود
  const [isAuthenticated, setIsAuthenticated] = React.useState(true); // فرض می‌کنیم کاربر لاگین کرده است

  return (
    // فرض می‌کنیم BrowserRouter و NotificationProvider در main.jsx/index.jsx وجود دارد
    <Routes>
      {/* 1. صفحه عمومی */}
      <Route
        path="/login"
        element={<Login onLogin={() => setIsAuthenticated(true)} />}
      />

      {/* 2. صفحات خصوصی (با Sidebar و MainLayout) */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/form"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <ClientForm />
          </PrivateRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <DataFiles />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <Settings />
          </PrivateRoute>
        }
      />
      <Route
        path="/assets"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <AssetInventory />
          </PrivateRoute>
        }
      />

      {/* 👈 روت جدید: Remediation */}
      <Route
        path="/remediation"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <Remediation />
          </PrivateRoute>
        }
      />

      {/* 3. مسیر پیش فرض */}
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />
    </Routes>
  );
};

export default App;
