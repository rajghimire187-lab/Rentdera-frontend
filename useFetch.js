import React from "react";

// ─── ICONS ───────────────────────────────────────────────────────────────────
const ICONS = {
  home:            <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  search:          <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
  heart:           <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>,
  "heart-fill":    <path fill="currentColor" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>,
  user:            <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  users:           <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
  bell:            <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
  settings:        <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
  plus:            <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
  edit:            <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
  trash:           <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></>,
  "map-pin":       <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  bed:             <><path d="M2 9V4a1 1 0 011-1h18a1 1 0 011 1v5"/><path d="M2 9h20v9H2z"/><path d="M2 18v3"/><path d="M22 18v3"/></>,
  bath:            <><path d="M9 6L6.5 3.5a1.5 1.5 0 00-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 002 2h12a2 2 0 002-2v-5"/><line x1="4" y1="13" x2="20" y2="13"/></>,
  square:          <rect x="3" y="3" width="18" height="18" rx="2"/>,
  star:            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
  "bar-chart":     <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
  calendar:        <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  "credit-card":   <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
  "message-circle":<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>,
  "file-text":     <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
  "check-circle":  <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
  "x-circle":      <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>,
  clock:           <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  "trending-up":   <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
  building:        <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></>,
  key:             <><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></>,
  "log-out":       <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
  "log-in":        <><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>,
  eye:             <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
  shield:          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  menu:            <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
  x:               <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  filter:          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>,
  "dollar-sign":   <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></>,
  send:            <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  award:           <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
  loader:          <><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></>,
  "alert-circle":  <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
  "chevron-right": <polyline points="9 18 15 12 9 6"/>,
  refresh:         <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></>,
  image:           <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>,
  upload:          <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></>,
};

export function Icon({ name, size = 18, style, className }) {
  const fill = name === "heart-fill" || name === "star" ? "currentColor" : "none";
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display:"inline-flex", flexShrink:0, ...style }}
      className={className}
    >
      {ICONS[name] || null}
    </svg>
  );
}

// ─── SPINNER ─────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, color }) {
  return (
    <span className="spinning" style={{ display:"inline-flex", color: color || "currentColor" }}>
      <Icon name="loader" size={size} />
    </span>
  );
}

// ─── PAGE LOADER ─────────────────────────────────────────────────────────────
export function PageLoader({ message = "Loading…" }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:300, gap:14, color:"var(--ink-muted)" }}>
      <Spinner size={32} />
      <span style={{ fontSize:14 }}>{message}</span>
    </div>
  );
}

// ─── ALERT ───────────────────────────────────────────────────────────────────
export function Alert({ type = "error", message, onClose }) {
  if (!message) return null;
  const colors = {
    error:   { bg:"#fee2e2", color:"#991b1b", border:"#fca5a5" },
    success: { bg:"#d1fae5", color:"#065f46", border:"#6ee7b7" },
    info:    { bg:"#dbeafe", color:"#1e40af", border:"#93c5fd" },
  };
  const s = colors[type] || colors.error;
  return (
    <div style={{ padding:"12px 16px", borderRadius:"var(--radius)", fontSize:14, marginBottom:14, display:"flex", alignItems:"flex-start", gap:8, background:s.bg, color:s.color, border:`1px solid ${s.border}` }}>
      <Icon name={type === "error" ? "alert-circle" : "check-circle"} size={16} style={{ marginTop:1, flexShrink:0 }} />
      <span style={{ flex:1 }}>{message}</span>
      {onClose && <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", opacity:.6, padding:0, display:"flex", color:"inherit" }}><Icon name="x" size={14} /></button>}
    </div>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
export function Modal({ title, onClose, children, footer, wide }) {
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:16, animation:"fadeIn .15s ease" }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"white", borderRadius:"var(--radius-lg)", maxWidth: wide ? 800 : 620, width:"100%", maxHeight:"90vh", overflowY:"auto", boxShadow:"var(--shadow-lg)", animation:"slideUp .2s ease" }}>
        <div style={{ padding:"20px 24px 16px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, background:"white", zIndex:1 }}>
          <h3 style={{ fontSize:20 }}>{title}</h3>
          <button onClick={onClose} style={IB}><Icon name="x" size={16} /></button>
        </div>
        <div style={{ padding:24 }}>{children}</div>
        {footer && <div style={{ padding:"16px 24px", borderTop:"1px solid var(--border)", display:"flex", gap:10, justifyContent:"flex-end" }}>{footer}</div>}
      </div>
    </div>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────────────────────
export function StatCard({ icon, iconBg, label, value, change }) {
  return (
    <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:"20px 24px", display:"flex", flexDirection:"column", gap:8 }}>
      <div style={{ width:40, height:40, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", background:iconBg, marginBottom:4 }}>{icon}</div>
      <div style={{ fontSize:12, fontWeight:500, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".5px" }}>{label}</div>
      <div style={{ fontSize:28, fontWeight:700, fontFamily:"'Playfair Display',serif", lineHeight:1 }}>{value ?? "—"}</div>
      {change && <div style={{ fontSize:12, color:"var(--sage)", fontWeight:500 }}>↑ {change}</div>}
    </div>
  );
}

// ─── CHIP / BADGE ─────────────────────────────────────────────────────────────
const CHIP_COLORS = {
  PENDING:   { bg:"#fff3cd", color:"#856404" },
  pending:   { bg:"#fff3cd", color:"#856404" },
  APPROVED:  { bg:"#d1fae5", color:"#065f46" },
  approved:  { bg:"#d1fae5", color:"#065f46" },
  CONFIRMED: { bg:"#d1fae5", color:"#065f46" },
  confirmed: { bg:"#d1fae5", color:"#065f46" },
  AVAILABLE: { bg:"#d1fae5", color:"#065f46" },
  available: { bg:"#d1fae5", color:"#065f46" },
  REJECTED:  { bg:"#fee2e2", color:"#991b1b" },
  rejected:  { bg:"#fee2e2", color:"#991b1b" },
  CANCELLED: { bg:"#fee2e2", color:"#991b1b" },
  cancelled: { bg:"#fee2e2", color:"#991b1b" },
  RENTED:    { bg:"#fee2e2", color:"#991b1b" },
  rented:    { bg:"#fee2e2", color:"#991b1b" },
  COMPLETED: { bg:"#dbeafe", color:"#1e40af" },
  completed: { bg:"#dbeafe", color:"#1e40af" },
  WITHDRAWN: { bg:"#f3f4f6", color:"#6b7280" },
  withdrawn: { bg:"#f3f4f6", color:"#6b7280" },
  INACTIVE:  { bg:"#f3f4f6", color:"#6b7280" },
  LANDLORD:  { bg:"#dbeafe", color:"#1e40af" },
  TENANT:    { bg:"#d1fae5", color:"#065f46" },
  AGENT:     { bg:"#fce7f3", color:"#9d174d" },
  ADMIN:     { bg:"#fff3cd", color:"#856404" },
  active:    { bg:"#d1fae5", color:"#065f46" },
  suspended: { bg:"#fee2e2", color:"#991b1b" },
};

export function Chip({ status }) {
  const s = CHIP_COLORS[status] || { bg:"#f3f4f6", color:"#6b7280" };
  return (
    <span style={{ display:"inline-flex", alignItems:"center", padding:"3px 10px", borderRadius:20, fontSize:12, fontWeight:600, background:s.bg, color:s.color, textTransform:"capitalize" }}>
      {(status||"").toLowerCase().replace("_"," ")}
    </span>
  );
}

// ─── BUTTON ───────────────────────────────────────────────────────────────────
const BTN_STYLES = {
  primary: { background:"var(--ink)",    color:"white" },
  gold:    { background:"var(--gold)",   color:"var(--ink)" },
  outline: { background:"transparent",   color:"var(--ink-light)", border:"1.5px solid var(--border-dark)" },
  danger:  { background:"var(--rust)",   color:"white" },
  success: { background:"var(--sage)",   color:"white" },
  ghost:   { background:"transparent",   color:"var(--ink-muted)", border:"none" },
};

export function Btn({ variant = "primary", size, icon, loading, disabled, onClick, children, style, type = "button" }) {
  const base = { display:"inline-flex", alignItems:"center", gap:7, borderRadius:"var(--radius)", fontFamily:"'DM Sans',sans-serif", fontWeight:600, cursor:"pointer", border:"none", whiteSpace:"nowrap", transition:"opacity var(--t), background var(--t)", opacity: disabled || loading ? .55 : 1, pointerEvents: disabled || loading ? "none" : "auto", ...BTN_STYLES[variant], ...(size === "sm" ? { padding:"6px 14px", fontSize:13 } : size === "lg" ? { padding:"14px 28px", fontSize:16 } : { padding:"10px 20px", fontSize:14 }), ...style };
  return (
    <button type={type} style={base} onClick={onClick} disabled={disabled || loading}>
      {loading ? <Spinner size={15} /> : icon ? <Icon name={icon} size={size === "sm" ? 14 : 16} /> : null}
      {children}
    </button>
  );
}

// ─── FORM COMPONENTS ──────────────────────────────────────────────────────────
export function Field({ label, error, children, style }) {
  return (
    <div style={{ marginBottom:16, ...style }}>
      {label && <label style={{ display:"block", fontSize:13, fontWeight:600, color:"var(--ink-light)", marginBottom:6 }}>{label}</label>}
      {children}
      {error && <div style={{ fontSize:12, color:"var(--rust)", marginTop:4 }}>{error}</div>}
    </div>
  );
}

const inputBase = { width:"100%", padding:"10px 14px", border:"1.5px solid var(--border)", borderRadius:"var(--radius)", fontSize:14, fontFamily:"'DM Sans',sans-serif", background:"var(--surface)", color:"var(--ink)", outline:"none" };
export const Input    = (props) => <input    style={inputBase}    {...props} />;
export const Select   = ({ children, ...props }) => <select  style={inputBase}    {...props}>{children}</select>;
export const Textarea = (props) => <textarea style={{ ...inputBase, minHeight:90, resize:"vertical" }} {...props} />;

// ─── TABLE ────────────────────────────────────────────────────────────────────
export function Table({ cols, rows, empty = "No records found" }) {
  return (
    <div style={{ overflowX:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:14 }}>
        <thead>
          <tr>{cols.map(c => <th key={c.key||c.label} style={{ fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".8px", color:"var(--ink-muted)", padding:"10px 16px", textAlign:"left", background:"var(--parchment)", borderBottom:"1px solid var(--border)" }}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0
            ? <tr><td colSpan={cols.length} style={{ textAlign:"center", padding:48, color:"var(--ink-muted)" }}>{empty}</td></tr>
            : rows.map((row, i) => (
              <tr key={row.id || i} style={{ cursor: row.onClick ? "pointer" : "default" }} onClick={row.onClick}>
                {cols.map(c => <td key={c.key||c.label} style={{ padding:"13px 16px", borderBottom:"1px solid var(--border)", verticalAlign:"middle" }}>{c.render ? c.render(row) : row[c.key]}</td>)}
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

// ─── AVATAR ───────────────────────────────────────────────────────────────────
export function Avatar({ user, size = 36, style }) {
  const text = user ? `${user.firstName?.[0]||""}${user.lastName?.[0]||""}`.toUpperCase() : "?";
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:"var(--gold)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.36, fontWeight:700, color:"var(--ink)", flexShrink:0, overflow:"hidden", ...style }}>
      {user?.avatar ? <img src={user.avatar} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} /> : text}
    </div>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────
export function EmptyState({ icon = "search", title, description, action }) {
  return (
    <div style={{ textAlign:"center", padding:"60px 20px", color:"var(--ink-muted)" }}>
      <Icon name={icon} size={48} style={{ opacity:.25, margin:"0 auto 16px" }} />
      <h3 style={{ fontSize:18, fontFamily:"'Playfair Display',serif", marginBottom:8, color:"var(--ink-light)" }}>{title}</h3>
      {description && <p style={{ fontSize:14, marginBottom:20 }}>{description}</p>}
      {action}
    </div>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20, flexWrap:"wrap", gap:12 }}>
      <div>
        <h2 style={{ fontSize:22 }}>{title}</h2>
        {subtitle && <p style={{ fontSize:14, color:"var(--ink-muted)", marginTop:3 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display:"flex", gap:4, borderBottom:"2px solid var(--border)", marginBottom:24 }}>
      {tabs.map(t => (
        <button key={t.value||t} onClick={() => onChange(t.value||t)} style={{ padding:"10px 18px", fontSize:14, fontWeight: active===(t.value||t) ? 600 : 500, cursor:"pointer", color: active===(t.value||t) ? "var(--ink)" : "var(--ink-muted)", borderBottom: active===(t.value||t) ? "2px solid var(--gold)" : "2px solid transparent", marginBottom:-2, background:"none", border:"none", borderBottom: active===(t.value||t) ? "2px solid var(--gold)" : "2px solid transparent", fontFamily:"'DM Sans',sans-serif", transition:"color var(--t)" }}>
          {t.label || t}
        </button>
      ))}
    </div>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────────────────
export function Card({ children, pad = true, style }) {
  return (
    <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", ...(pad ? { padding:24 } : {}), ...style }}>
      {children}
    </div>
  );
}

// ─── PAGINATION ───────────────────────────────────────────────────────────────
export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:24 }}>
      <Btn variant="outline" size="sm" icon="chevron-right" style={{ transform:"rotate(180deg)" }} disabled={page <= 1} onClick={() => onChange(page - 1)}>Prev</Btn>
      <span style={{ padding:"6px 14px", fontSize:13, color:"var(--ink-muted)", alignSelf:"center" }}>Page {page} of {totalPages}</span>
      <Btn variant="outline" size="sm" icon="chevron-right" style={{ flexDirection:"row-reverse" }} disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Next</Btn>
    </div>
  );
}

// Shared icon-button style
const IB = { width:38, height:38, borderRadius:"50%", border:"1px solid var(--border)", background:"var(--surface)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"var(--ink-light)" };
export const IconBtn = ({ icon, onClick, style, title, danger }) =>
  <button title={title} style={{ ...IB, color: danger ? "var(--rust)" : "var(--ink-light)", ...style }} onClick={onClick}><Icon name={icon} size={16} /></button>;
