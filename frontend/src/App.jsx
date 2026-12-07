import React from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Marketplace from "./pages/Marketplace";
import Buyers from "./pages/Buyers";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import MyListings from "./pages/MyListings";

function MarketplaceLayout() {
  return (
    <>
      <Navbar />
      <main><Outlet /></main>
    </>
  );
}

function RequireSeller() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <p role="status">Checking your session…</p>;
  return user
    ? <Outlet />
    : <Navigate to="/login" state={{ returnTo: location.pathname }} replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<MarketplaceLayout />}>
            <Route index element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/buyers" element={<Buyers />} />
            <Route element={<RequireSeller />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/my-listings" element={<MyListings />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
