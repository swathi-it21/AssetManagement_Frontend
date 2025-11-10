// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage1 from "./components/AuthPage1";
import LoginPage from "./components/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardHome from "./pages/common/DashboardHome";

//  Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AssetRequestList from "./pages/admin/AssetRequestList";
import ReturnRequestList from "./pages/admin/ReturnRequestList";
import AuditRequestList from "./pages/admin/AuditRequestList";
import AdminServiceRequests from "./pages/admin/AdminServiceRequests";
import EmployeeList from "./pages/admin/EmployeeList";


//  Category Management
import CategoryList from "./pages/categories/CategoryList";
import AddCategory from "./pages/categories/AddCategory";
import EditCategory from "./pages/categories/EditCategory";

//  Asset Management
import AssetList from "./pages/assets/AssetList";
import AddAsset from "./pages/assets/AddAsset";
import EditAsset from "./pages/assets/EditAsset";

//  Employee Pages
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EmployeeCategoryList from "./pages/employee/EmployeeCategoryList";
import EmployeeAssetList from "./pages/employee/EmployeeAssetList";
import EmployeeRequestList from "./pages/employee/EmployeeRequestList";
import EmployeeAssignedAssets from "./pages/employee/EmployeeAssignedAssets";
import EmployeeReturnAsset from "./pages/employee/EmployeeReturnAsset";
import EmployeeAuditVerify from "./pages/employee/EmployeeAuditVerify";
import EmployeeServiceRequest from "./pages/employee/EmployeeServiceRequest";

//  Error Boundary
function ErrorBoundary({ children }) {
  try {
    return children;
  } catch (err) {
    console.error("Error caught by ErrorBoundary:", err);
    return (
      <div className="text-center text-red-600 mt-10">
        <h2>⚠ Something went wrong on this page.</h2>
        <p>{err.message}</p>
      </div>
    );
  }
}

// App Component
function App() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  
  return (
    <Router>
      <ErrorBoundary>
        <Routes>
          {/* 🔹 Public Routes */}
          <Route path="/" element={<DashboardHome />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth" element={<AuthPage1 />} />

          {/*  Admin Protected Routes */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/categories"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <CategoryList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-category"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AddCategory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-category/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <EditCategory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/assets"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AssetList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-asset"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AddAsset />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-asset/:id"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <EditAsset />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/asset-requests"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AssetRequestList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/returns"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <ReturnRequestList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/audit-requests"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AuditRequestList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/service-requests"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminServiceRequests />
              </ProtectedRoute>
            }
          />
         <Route
            path="/admin/employees"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
              <EmployeeList />
              </ProtectedRoute>
            }
          />

         {/*  Employee Protected Routes */}
          <Route
            path="/employee-dashboard"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee-categories"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeCategoryList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee-assets"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeAssetList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee-requests"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeRequestList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee-return"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeReturnAsset />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee-assigned-assets"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeAssignedAssets />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/audit-verify"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeAuditVerify />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/service-request"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <EmployeeServiceRequest />
              </ProtectedRoute>
            }
          />

          {/*  404 Page */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center h-screen text-center">
                <h1 className="text-3xl font-bold text-red-600 mb-4">404</h1>
                <p className="text-lg text-gray-600 mb-4">
                  Page not found. Please go back to login or dashboard.
                </p>
                <a
                  href="/"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  Back to Home
                </a>
              </div>
            }
          />
        </Routes>
      </ErrorBoundary>
    </Router>
  );
}

export default App;