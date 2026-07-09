import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CustomerLogin from "./pages/CustomerLogin";
import CustomerDashboard from "./pages/CustomerDashboard"
import RoleLogin from "./pages/RoleLogin"
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RoleLogin/>}></Route>
      <Route path="/login/customer" element={<CustomerLogin/>}></Route>
      <Route path="/customer/dashboard" element={<CustomerDashboard role ="Customer"/>}></Route>
      <Route path="/login/admin" element={<AdminLogin/>}></Route>
      <Route path="/admin/Dashboard" element={<AdminDashboard role = "Admin"/>}></Route>
    </Routes>
  </BrowserRouter>);  
}
export default App;
