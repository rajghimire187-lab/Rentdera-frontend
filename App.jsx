import { Icon, Chip } from "./UI";
import { propertyImg, fmtPrice } from "../utils/helpers";

export default function PropertyCard({ property: p, onClick, wishlist = [], onToggleWish, showActions, onEdit, onDelete }) {
  const img    = propertyImg(p);
  const inWish = wishlist.includes(p.id);
  const loc    = [p.city, p.state].filter(Boolean).join(", ");

  return (
    <div onClick={onClick}
      style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", overflow:"hidden", cursor: onClick ? "pointer" : "default", transition:"all var(--t)" }}
      onMouseEnter={e => { if (onClick) { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.transform = "translateY(-2px)"; }}}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}
    >
      {/* Image */}
      <div style={{ position:"relative", height:200, overflow:"hidden" }}>
        <img
          src={img}
          alt={p.title}
          onError={e => { e.target.src = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"; }}
          style={{ width:"100%", height:"100%", objectFit:"cover" }}
        />
        <span style={{ position:"absolute", top:12, left:12, padding:"4px 10px", borderRadius:20, fontSize:11, fontWeight:600, background: p.status === "AVAILABLE" ? "var(--sage)" : p.status === "RENTED" ? "var(--rust)" : "var(--gold)", color: p.status === "PENDING" ? "var(--ink)" : "white" }}>
          {(p.status||"").toLowerCase()}
        </span>
        {onToggleWish && (
          <button
            onClick={e => { e.stopPropagation(); onToggleWish(p.id); }}
            style={{ position:"absolute", top:12, right:12, width:32, height:32, background:"white", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", border:"none", cursor:"pointer", boxShadow:"var(--shadow-sm)", color: inWish ? "var(--rust)" : "var(--ink-muted)" }}
          >
            <Icon name={inWish ? "heart-fill" : "heart"} size={15} />
          </button>
        )}
      </div>

      {/* Body */}
      <div style={{ padding:16 }}>
        <div style={{ fontSize:11, fontWeight:600, color:"var(--gold-dark)", textTransform:"uppercase", letterSpacing:".8px", marginBottom:4 }}>{p.type}</div>
        <div style={{ fontSize:17, fontWeight:600, fontFamily:"'Playfair Display',serif", marginBottom:4 }}>{p.title}</div>
        <div style={{ fontSize:13, color:"var(--ink-muted)", display:"flex", alignItems:"center", gap:4, marginBottom:12 }}>
          <Icon name="map-pin" size={13} />{loc || p.address}
        </div>
        <div style={{ display:"flex", gap:16, fontSize:13, color:"var(--ink-light)", marginBottom:12 }}>
          <span style={{ display:"flex", alignItems:"center", gap:5 }}><Icon name="bed"    size={13} />{p.bedrooms} beds</span>
          <span style={{ display:"flex", alignItems:"center", gap:5 }}><Icon name="bath"   size={13} />{p.bathrooms} baths</span>
          <span style={{ display:"flex", alignItems:"center", gap:5 }}><Icon name="square" size={13} />{(p.sqft||0).toLocaleString()} ft²</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", borderTop:"1px solid var(--border)", paddingTop:12 }}>
          <div>
            <span style={{ fontSize:20, fontWeight:700, fontFamily:"'Playfair Display',serif" }}>{fmtPrice(p.price)}</span>
            <span style={{ fontSize:12, color:"var(--ink-muted)" }}>/mo</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            {p.avgRating && (
              <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13, color:"var(--gold-dark)", fontWeight:600 }}>
                <Icon name="star" size={13} />{p.avgRating}
              </span>
            )}
            {showActions && (
              <div style={{ display:"flex", gap:6 }}>
                {onEdit   && <button onClick={e => { e.stopPropagation(); onEdit(p);   }} style={IA}><Icon name="edit"  size={14} /></button>}
                {onDelete && <button onClick={e => { e.stopPropagation(); onDelete(p); }} style={{ ...IA, color:"var(--rust)" }}><Icon name="trash" size={14} /></button>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const IA = { width:32, height:32, borderRadius:"50%", border:"1px solid var(--border)", background:"var(--surface)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"var(--ink-muted)" };
