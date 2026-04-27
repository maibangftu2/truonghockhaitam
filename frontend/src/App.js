import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import Method from "@/pages/Method";
import Membership from "@/pages/Membership";
import Coaches from "@/pages/Coaches";
import About from "@/pages/About";
import Journal from "@/pages/Journal";
import JournalDetail from "@/pages/JournalDetail";
import NotFound from "@/pages/NotFound";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminInbox from "@/pages/admin/AdminInbox";
import AdminJournal from "@/pages/admin/AdminJournal";
import AdminCoaches from "@/pages/admin/AdminCoaches";
import StickyNav from "@/components/StickyNav";
import Footer from "@/components/Footer";
import { isAuthed } from "@/lib/auth";

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <StickyNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function ProtectedAdmin({ children }) {
  if (!isAuthed()) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors closeButton />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/method" element={<Method />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/coaches" element={<Coaches />} />
          <Route path="/about" element={<About />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalDetail />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminLayout />
            </ProtectedAdmin>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="inbox/:kind" element={<AdminInbox />} />
          <Route path="journal" element={<AdminJournal />} />
          <Route path="coaches" element={<AdminCoaches />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
