import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";

// Pages
import Auth          from "./pages/Auth";
import Dashboard     from "./pages/Dashboard";
import Properties    from "./pages/Properties";
import MyListings    from "./pages/MyListings";
import Applications  from "./pages/Applications";
import Viewings      from "./pages/Viewings";
import Payments      from "./pages/Payments";
import Messages      from "./pages/Messages";
import Analytics     from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import Wishlist      from "./pages/Wishlist";
import Profile       from "./pages/Profile";
import Users         from "./pages/Users";

// ─── Route Guards ────────────────────────────────────────────────────────────
function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return (
    <div style={{ minHeight:"100vh", background:"var(--ink)", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16 }}>
      <div style={{ width:40, height:40, background:"var(--gold)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
        </svg>
      </div>
      <div style={{ color:"rgba(255,255,255,.5)", fontSize:14 }}>Loading NestIQ…</div>
    </div>
  );
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />;
  return children;
}

function RequireRole({ roles, children }) {
  const { user } = useAuth();
  if (!roles.includes(user?.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

function GuestOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

// ─── App ─────────────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login"    element={<GuestOnly><Auth /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Auth /></GuestOnly>} />

      {/* Protected */}
      <Route path="/" element={<RequireAuth><Layout><Dashboard /></Layout></RequireAuth>} />
      <Route path="/dashboard" element={<RequireAuth><Layout><Dashboard /></Layout></RequireAuth>} />

      <Route path="/properties" element={<RequireAuth><Layout><Properties /></Layout></RequireAuth>} />

      <Route path="/my-listings" element={
        <RequireAuth>
          <RequireRole roles={["LANDLORD","AGENT","ADMIN"]}>
            <Layout><MyListings /></Layout>
          </RequireRole>
        </RequireAuth>
      } />

      <Route path="/applications"  element={<RequireAuth><Layout><Applications /></Layout></RequireAuth>} />
      <Route path="/viewings"      element={<RequireAuth><Layout><Viewings /></Layout></RequireAuth>} />
      <Route path="/payments"      element={<RequireAuth><Layout><Payments /></Layout></RequireAuth>} />
      <Route path="/messages"      element={<RequireAuth><Layout><Messages /></Layout></RequireAuth>} />
      <Route path="/analytics"     element={<RequireAuth><Layout><Analytics /></Layout></RequireAuth>} />
      <Route path="/notifications" element={<RequireAuth><Layout><Notifications /></Layout></RequireAuth>} />
      <Route path="/wishlist"      element={<RequireAuth><Layout><Wishlist /></Layout></RequireAuth>} />
      <Route path="/profile"       element={<RequireAuth><Layout><Profile /></Layout></RequireAuth>} />

      <Route path="/users" element={
        <RequireAuth>
          <RequireRole roles={["ADMIN"]}>
            <Layout><Users /></Layout>
          </RequireRole>
        </RequireAuth>
      } />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
