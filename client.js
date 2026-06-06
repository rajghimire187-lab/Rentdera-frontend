import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Icon, Avatar, Spinner } from "./UI";
import useFetch from "../hooks/useFetch";

const NAV = {
  ADMIN:    [
    { path:"/dashboard",    label:"Dashboard",    icon:"home" },
    { path:"/properties",   label:"All Listings", icon:"building" },
    { path:"/users",        label:"Users",        icon:"users" },
    { path:"/applications", label:"Applications", icon:"file-text" },
    { path:"/payments",     label:"Payments",     icon:"credit-card" },
    { path:"/analytics",    label:"Analytics",    icon:"bar-chart" },
    { path:"/messages",     label:"Messages",     icon:"message-circle" },
    { path:"/notifications",label:"Notifications",icon:"bell" },
  ],
  LANDLORD: [
    { path:"/dashboard",    label:"Dashboard",   icon:"home" },
    { path:"/my-listings",  label:"My Listings", icon:"building" },
    { path:"/applications", label:"Applications",icon:"file-text" },
    { path:"/viewings",     label:"Viewings",    icon:"calendar" },
    { path:"/payments",     label:"Payments",    icon:"credit-card" },
    { path:"/analytics",    label:"Analytics",   icon:"bar-chart" },
    { path:"/messages",     label:"Messages",    icon:"message-circle" },
    { path:"/notifications",label:"Notifications",icon:"bell" },
  ],
  TENANT: [
    { path:"/dashboard",    label:"Dashboard",   icon:"home" },
    { path:"/properties",   label:"Search",      icon:"search" },
    { path:"/wishlist",     label:"Wishlist",    icon:"heart" },
    { path:"/applications", label:"Applications",icon:"file-text" },
    { path:"/viewings",     label:"Viewings",    icon:"calendar" },
    { path:"/payments",     label:"Payments",    icon:"credit-card" },
    { path:"/messages",     label:"Messages",    icon:"message-circle" },
    { path:"/notifications",label:"Notifications",icon:"bell" },
  ],
  AGENT: [
    { path:"/dashboard",    label:"Dashboard",   icon:"home" },
    { path:"/my-listings",  label:"My Listings", icon:"building" },
    { path:"/applications", label:"Applications",icon:"file-text" },
    { path:"/viewings",     label:"Viewings",    icon:"calendar" },
    { path:"/analytics",    label:"Analytics",   icon:"bar-chart" },
    { path:"/messages",     label:"Messages",    icon:"message-circle" },
    { path:"/notifications",label:"Notifications",icon:"bell" },
  ],
};

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);

  const { data: notifData, refetch: refetchNotifs } = useFetch("/notifications");
  const { data: wishData } = useFetch(user?.role === "TENANT" ? null : null); // wishlist is client-side
  const unread = notifData?.unreadCount || 0;

  // Poll notifications every 30s
  useEffect(() => {
    const id = setInterval(refetchNotifs, 30000);
    return () => clearInterval(id);
  }, []);

  // Close sidebar on route change (mobile)
  useEffect(() => { setOpen(false); }, [loc.pathname]);

  const items = NAV[user?.role] || NAV.TENANT;
  const pageTitle = items.find(i => i.path === loc.pathname)?.label || "NestIQ";

  const goTo = (path) => { nav(path); setOpen(false); };

  const handleLogout = async () => {
    await logout();
    nav("/login");
  };

  // Inline styles
  const S = {
    sidebar: {
      width: "var(--sidebar-w)", minHeight:"100vh", background:"var(--ink)",
      display:"flex", flexDirection:"column", position:"fixed", top:0, left:0, zIndex:100,
      transition:"transform var(--t)",
    },
    overlay: { display: open ? "block" : "none", position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:90 },
    main:    { marginLeft:"var(--sidebar-w)", flex:1, minHeight:"100vh", display:"flex", flexDirection:"column" },
    header:  { height:"var(--header-h)", background:"var(--surface)", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", padding:"0 24px", gap:16, position:"sticky", top:0, zIndex:50 },
    page:    { padding:28, flex:1 },
    item: (active) => ({
      display:"flex", alignItems:"center", gap:12, padding:"10px 16px", margin:"2px 8px",
      color: active ? "var(--ink)" : "rgba(255,255,255,.6)",
      background: active ? "var(--gold)" : "transparent",
      borderRadius:8, cursor:"pointer", fontSize:14, fontWeight:500, transition:"all var(--t)",
    }),
  };

  const isMobile = window.innerWidth <= 768;

  return (
    <div style={{ display:"flex" }}>
      {/* Overlay */}
      <div style={S.overlay} onClick={() => setOpen(false)} />

      {/* Sidebar */}
      <aside style={{ ...S.sidebar, transform: !open && isMobile ? "translateX(-100%)" : "none" }}>
        {/* Logo */}
        <div style={{ padding:"20px 24px 16px", borderBottom:"1px solid rgba(255,255,255,.08)", display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, background:"var(--gold)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <Icon name="key" size={16} style={{ color:"var(--ink)" }} />
          </div>
          <span style={{ color:"white", fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700 }}>
            Nest<span style={{ color:"var(--gold)" }}>IQ</span>
          </span>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:"16px 0", overflowY:"auto" }}>
          <div style={{ padding:"0 16px 8px", fontSize:10, fontWeight:600, color:"rgba(255,255,255,.3)", letterSpacing:"1.2px", textTransform:"uppercase", marginTop:8 }}>Main Menu</div>
          {items.map(item => {
            const active = loc.pathname === item.path;
            return (
              <div key={item.path} style={S.item(active)} onClick={() => goTo(item.path)}>
                <Icon name={item.icon} size={17} />
                <span style={{ flex:1 }}>{item.label}</span>
                {item.path === "/notifications" && unread > 0 && (
                  <span style={{ background:"var(--rust)", color:"white", borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700 }}>{unread > 9 ? "9+" : unread}</span>
                )}
              </div>
            );
          })}

          <div style={{ padding:"0 16px 8px", fontSize:10, fontWeight:600, color:"rgba(255,255,255,.3)", letterSpacing:"1.2px", textTransform:"uppercase", marginTop:16 }}>Account</div>
          <div style={S.item(loc.pathname === "/profile")} onClick={() => goTo("/profile")}>
            <Icon name="user" size={17} /> Profile
          </div>
          <div style={{ ...S.item(false), color:"rgba(255,100,100,.7)" }} onClick={handleLogout}>
            <Icon name="log-out" size={17} /> Sign Out
          </div>
        </nav>

        {/* Footer */}
        <div style={{ padding:16, borderTop:"1px solid rgba(255,255,255,.08)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 8px", borderRadius:8, cursor:"pointer" }} onClick={() => goTo("/profile")}>
            <Avatar user={user} size={34} />
            <div>
              <div style={{ color:"white", fontSize:13, fontWeight:500 }}>{user?.firstName} {user?.lastName}</div>
              <div style={{ color:"rgba(255,255,255,.4)", fontSize:11, textTransform:"capitalize" }}>{user?.role?.toLowerCase()}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ ...S.main, ...(isMobile ? { marginLeft:0 } : {}) }}>
        {/* Header */}
        <header style={S.header}>
          {isMobile && (
            <button style={{ background:"none", border:"none", cursor:"pointer", display:"flex", color:"var(--ink)" }} onClick={() => setOpen(v => !v)}>
              <Icon name="menu" size={22} />
            </button>
          )}
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, flex:1 }}>{pageTitle}</h1>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <button style={{ width:38, height:38, borderRadius:"50%", border:"1px solid var(--border)", background:"var(--surface)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative", color:"var(--ink-light)" }} onClick={() => goTo("/notifications")}>
              <Icon name="bell" size={18} />
              {unread > 0 && <span style={{ position:"absolute", top:-2, right:-2, width:16, height:16, background:"var(--rust)", borderRadius:"50%", fontSize:10, fontWeight:700, color:"white", display:"flex", alignItems:"center", justifyContent:"center", border:"2px solid white" }}>{unread > 9 ? "9+" : unread}</span>}
            </button>
            <div onClick={() => goTo("/profile")} style={{ cursor:"pointer" }}>
              <Avatar user={user} size={36} />
            </div>
          </div>
        </header>

        {/* Page content */}
        <div style={S.page}>{children}</div>
      </main>
    </div>
  );
}
