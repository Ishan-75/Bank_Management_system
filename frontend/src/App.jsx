import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CustomerLogin from "./pages/CustomerLogin";
import CustomerDashboard from "./pages/CustomerDashboard"
import RoleLogin from "./pages/RoleLogin"
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" replace />;
}

function App() {
  return(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RoleLogin/>}></Route>
      <Route path="/login/customer" element={<CustomerLogin/>}></Route>
      <Route path="/customer/dashboard" element={<ProtectedRoute><CustomerDashboard role="Customer" /></ProtectedRoute>}></Route>
      <Route path="/login/admin" element={<AdminLogin/>}></Route>
      <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard role="Admin" /></ProtectedRoute>}></Route>
      <Route path="/admin/:section" element={<ProtectedRoute><AdminDashboard role="Admin" /></ProtectedRoute>}></Route>
    </Routes>
  </BrowserRouter>);  
}
export default App;
