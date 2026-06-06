export const initials = (u) =>
  u ? `${u.firstName?.[0] || ""}${u.lastName?.[0] || ""}`.toUpperCase() : "?";

export const propertyImg = (p) => {
  const primary = p?.images?.find((i) => i.isPrimary) || p?.images?.[0];
  return primary?.url || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80";
};

export const fmtPrice  = (n)   => `$${(n || 0).toLocaleString()}`;
export const fmtDate   = (d)   => d ? new Date(d).toLocaleDateString()  : "—";
export const fmtTime   = (d)   => d ? new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—";
export const fmtDateTime = (d) => d ? new Date(d).toLocaleString()       : "—";

export const errMsg = (err) =>
  err?.response?.data?.message || err?.message || "Something went wrong";
