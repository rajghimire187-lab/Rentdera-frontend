import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { propertiesApi, applicationsApi, viewingsApi, amenitiesApi } from "../api";
import PropertyCard from "../components/PropertyCard";
import { Icon, Modal, Btn, Field, Input, Select, Textarea, Alert, PageLoader, EmptyState, Pagination, Tabs, Chip, Card } from "../components/UI";
import { propertyImg, fmtPrice, fmtDate, errMsg, initials } from "../utils/helpers";

const FALLBACK = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80";

export default function Properties() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({});
  const [amenities,  setAmenities]  = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [page,       setPage]       = useState(1);
  const [wishlist,   setWishlist]   = useState(() => { try { return JSON.parse(localStorage.getItem("nestiq_wish") || "[]"); } catch { return []; } });

  const [q,       setQ]       = useState("");
  const [search,  setSearch]  = useState("");
  const [filters, setFilters] = useState({ type:"", minPrice:"", maxPrice:"", minBeds:"", sortBy:"createdAt", sortOrder:"desc" });

  const [detail,     setDetail]     = useState(null);
  const [detailFull, setDetailFull] = useState(null);
  const [detailTab,  setDetailTab]  = useState("details");
  const [applyModal, setApplyModal] = useState(false);
  const [viewModal,  setViewModal]  = useState(false);

  const [appForm,  setAppForm]  = useState({ message:"", employmentStatus:"EMPLOYED", annualIncome:"", moveInDate:"" });
  const [viewForm, setViewForm] = useState({ date:"", time:"09:00", notes:"" });
  const [busy,     setBusy]     = useState(false);
  const [success,  setSuccess]  = useState("");
  const [error,    setError]    = useState("");

  // Load amenities once
  useEffect(() => {
    amenitiesApi.getAll().then(r => setAmenities(r.data?.data?.amenities || [])).catch(() => {});
  }, []);

  // Load properties
  useEffect(() => {
    setLoading(true);
    const params = { page, limit:12, sortBy: filters.sortBy, sortOrder: filters.sortOrder };
    if (search)           params.search   = search;
    if (filters.type)     params.type     = filters.type;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.minBeds)  params.minBeds  = filters.minBeds;
    propertiesApi.getAll(params)
      .then(r => { setProperties(r.data?.data || []); setPagination(r.data?.pagination || {}); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, search, JSON.stringify(filters)]);

  // Load full detail when a card is clicked
  useEffect(() => {
    if (!detail) { setDetailFull(null); return; }
    propertiesApi.getOne(detail.id)
      .then(r => setDetailFull(r.data?.data?.property || detail))
      .catch(() => setDetailFull(detail));
  }, [detail?.id]);

  const setF = (k, v) => { setFilters(f => ({ ...f, [k]: v })); setPage(1); };
  const clearFilters = () => { setFilters({ type:"", minPrice:"", maxPrice:"", minBeds:"", sortBy:"createdAt", sortOrder:"desc" }); setSearch(""); setQ(""); setPage(1); };

  const toggleWish = (id) => {
    const next = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
    setWishlist(next);
    localStorage.setItem("nestiq_wish", JSON.stringify(next));
  };

  const openDetail = (p) => { setDetail(p); setDetailTab("details"); setError(""); setSuccess(""); };
  const closeDetail = () => { setDetail(null); setDetailFull(null); setApplyModal(false); setViewModal(false); };

  const submitApplication = async () => {
    setBusy(true); setError(""); setSuccess("");
    try {
      await applicationsApi.create({ propertyId: detail.id, ...appForm, annualIncome: appForm.annualIncome ? Number(appForm.annualIncome) : undefined });
      setSuccess("Application submitted! We'll notify you within 2–3 business days.");
      setApplyModal(false);
      setAppForm({ message:"", employmentStatus:"EMPLOYED", annualIncome:"", moveInDate:"" });
    } catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const submitViewing = async () => {
    setBusy(true); setError("");
    try {
      const dt = new Date(`${viewForm.date}T${viewForm.time}:00`).toISOString();
      await viewingsApi.create({ propertyId: detail.id, date: dt, notes: viewForm.notes });
      setSuccess("Viewing scheduled! You will receive a confirmation shortly.");
      setViewModal(false);
      setViewForm({ date:"", time:"09:00", notes:"" });
    } catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const d = detailFull || detail;

  return (
    <div>
      {/* Hero search bar */}
      <div style={{ background:"var(--ink)", borderRadius:"var(--radius-lg)", padding:"40px 48px", color:"white", position:"relative", overflow:"hidden", marginBottom:24 }}>
        <div style={{ position:"absolute", top:-60, right:-60, width:280, height:280, background:"var(--gold)", opacity:.07, borderRadius:"50%", pointerEvents:"none" }} />
        <div style={{ fontSize:12, fontWeight:600, color:"var(--gold)", textTransform:"uppercase", letterSpacing:"1.5px", marginBottom:10 }}>Find Your Perfect Home</div>
        <h1 style={{ fontSize:30, color:"white", marginBottom:20 }}>Browse Premium Listings</h1>
        <div style={{ display:"flex", gap:8, maxWidth:560, background:"white", padding:8, borderRadius:12 }}>
          <Icon name="search" size={18} style={{ color:"var(--ink-muted)", margin:"0 4px", alignSelf:"center" }} />
          <input value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && (setSearch(q), setPage(1))}
            placeholder="City, neighborhood or property name…"
            style={{ flex:1, border:"none", outline:"none", fontSize:14, fontFamily:"'DM Sans',sans-serif", background:"transparent", color:"var(--ink)" }} />
          <button onClick={() => { setSearch(q); setPage(1); }}
            style={{ background:"var(--ink)", color:"white", border:"none", borderRadius:8, padding:"8px 18px", fontWeight:600, cursor:"pointer", fontSize:14, fontFamily:"'DM Sans',sans-serif" }}>
            Search
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:"16px 20px", marginBottom:20, display:"flex", flexWrap:"wrap", gap:12, alignItems:"flex-end" }}>
        {[
          { label:"Type",     key:"type",     opts:["APARTMENT","HOUSE","STUDIO","VILLA","CONDO"] },
          { label:"Min Beds", key:"minBeds",  opts:["1","2","3","4"] },
        ].map(({ label, key, opts }) => (
          <div key={key} style={{ minWidth:130 }}>
            <div style={{ fontSize:13, fontWeight:600, color:"var(--ink-light)", marginBottom:6 }}>{label}</div>
            <Select value={filters[key]} onChange={e => setF(key, e.target.value)} style={{ padding:"8px 12px" }}>
              <option value="">Any</option>
              {opts.map(o => <option key={o} value={o}>{o}</option>)}
            </Select>
          </div>
        ))}
        {[
          { label:"Min Price", key:"minPrice", placeholder:"$0" },
          { label:"Max Price", key:"maxPrice", placeholder:"No limit" },
        ].map(({ label, key, placeholder }) => (
          <div key={key} style={{ minWidth:120 }}>
            <div style={{ fontSize:13, fontWeight:600, color:"var(--ink-light)", marginBottom:6 }}>{label}</div>
            <Input type="number" value={filters[key]} onChange={e => setF(key, e.target.value)} placeholder={placeholder} style={{ padding:"8px 12px" }} />
          </div>
        ))}
        <div style={{ minWidth:160 }}>
          <div style={{ fontSize:13, fontWeight:600, color:"var(--ink-light)", marginBottom:6 }}>Sort By</div>
          <Select value={`${filters.sortBy}:${filters.sortOrder}`}
            onChange={e => { const [by, ord] = e.target.value.split(":"); setF("sortBy", by); setFilters(f => ({ ...f, sortOrder: ord })); }}
            style={{ padding:"8px 12px" }}>
            <option value="createdAt:desc">Newest</option>
            <option value="price:asc">Price ↑</option>
            <option value="price:desc">Price ↓</option>
            <option value="viewCount:desc">Most Viewed</option>
          </Select>
        </div>
        {(search || Object.values(filters).some(v => v && v !== "createdAt" && v !== "desc")) && (
          <button onClick={clearFilters} style={{ alignSelf:"flex-end", display:"inline-flex", alignItems:"center", gap:6, padding:"8px 14px", background:"transparent", border:"1.5px solid var(--border-dark)", borderRadius:"var(--radius)", fontSize:13, fontWeight:600, cursor:"pointer", color:"var(--ink-light)", marginBottom:0 }}>
            <Icon name="x" size={13} /> Clear
          </button>
        )}
      </div>

      {/* Success/error */}
      {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}

      {/* Grid */}
      {loading
        ? <PageLoader />
        : properties.length === 0
          ? <EmptyState icon="search" title="No properties found" description="Try adjusting your filters or search term." action={<Btn variant="outline" onClick={clearFilters} icon="refresh">Clear Filters</Btn>} />
          : <>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
              {properties.map(p => (
                <PropertyCard key={p.id} property={p} onClick={() => openDetail(p)}
                  wishlist={user?.role === "TENANT" ? wishlist : []}
                  onToggleWish={user?.role === "TENANT" ? toggleWish : null} />
              ))}
            </div>
            <Pagination page={page} totalPages={pagination.totalPages || 1} onChange={setPage} />
          </>
      }

      {/* Property Detail Modal */}
      {detail && (
        <Modal title={d?.title || "…"} onClose={closeDetail} wide
          footer={user?.role === "TENANT" ? (
            <div style={{ display:"flex", gap:10 }}>
              {success && <span style={{ fontSize:13, color:"var(--sage)", alignSelf:"center" }}>✓ {success}</span>}
              <Btn variant="outline" icon="calendar" onClick={() => { setViewModal(true); setError(""); }}>Schedule Viewing</Btn>
              <Btn variant="gold"    icon="file-text" onClick={() => { setApplyModal(true); setError(""); }} disabled={d?.status !== "AVAILABLE"}>
                {d?.status !== "AVAILABLE" ? "Not Available" : "Apply Now"}
              </Btn>
            </div>
          ) : null}>

          <img src={propertyImg(d)} alt={d?.title} onError={e => e.target.src = FALLBACK}
            style={{ width:"100%", height:280, objectFit:"cover", borderRadius:"var(--radius-lg)", marginBottom:20 }} />

          {error && <Alert message={error} onClose={() => setError("")} />}

          <Tabs tabs={["details","amenities","reviews"]} active={detailTab} onChange={setDetailTab} />

          {detailTab === "details" && (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:16, marginBottom:20 }}>
                {[
                  ["Location",  `${d?.city}, ${d?.state}`],
                  ["Type",       d?.type],
                  ["Beds/Baths", `${d?.bedrooms} bed · ${d?.bathrooms} bath`],
                  ["Size",       `${(d?.sqft||0).toLocaleString()} ft²`],
                  ["Available",  fmtDate(d?.availableFrom)],
                  ["Deposit",    d?.deposit ? fmtPrice(d.deposit) : "N/A"],
                ].map(([l,v]) => (
                  <div key={l}>
                    <div style={{ fontSize:12, fontWeight:600, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".5px", marginBottom:4 }}>{l}</div>
                    <div style={{ fontSize:14, fontWeight:500 }}>{v}</div>
                  </div>
                ))}
                <div>
                  <div style={{ fontSize:12, fontWeight:600, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".5px", marginBottom:4 }}>Monthly Rent</div>
                  <div style={{ fontSize:22, fontWeight:700, fontFamily:"'Playfair Display',serif", color:"var(--ink)" }}>{fmtPrice(d?.price)}</div>
                </div>
              </div>
              <div style={{ height:1, background:"var(--border)", margin:"16px 0" }} />
              <p style={{ fontSize:14, lineHeight:1.8, color:"var(--ink-light)" }}>{d?.description}</p>
              {d?.landlord && (
                <div style={{ marginTop:20, display:"flex", gap:12, alignItems:"center", padding:"14px 16px", background:"var(--parchment)", borderRadius:"var(--radius)" }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:"var(--gold)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700 }}>
                    {initials(d.landlord)}
                  </div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:14 }}>Landlord: {d.landlord.firstName} {d.landlord.lastName}</div>
                    {d.agent && <div style={{ fontSize:13, color:"var(--ink-muted)" }}>Agent: {d.agent.firstName} {d.agent.lastName}</div>}
                  </div>
                </div>
              )}
            </>
          )}

          {detailTab === "amenities" && (
            <div>
              {(d?.amenities || []).length === 0
                ? <p style={{ color:"var(--ink-muted)", fontSize:14 }}>No amenities listed.</p>
                : (d?.amenities || []).map(a => (
                  <span key={a.amenityId} style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"5px 12px", background:"var(--cream)", border:"1px solid var(--border)", borderRadius:20, fontSize:12, fontWeight:500, margin:4 }}>
                    <Icon name="check-circle" size={13} style={{ color:"var(--sage)" }} />{a.amenity?.name}
                  </span>
                ))
              }
            </div>
          )}

          {detailTab === "reviews" && (
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
                <div style={{ fontSize:40, fontWeight:700, fontFamily:"'Playfair Display',serif" }}>{d?.avgRating || "—"}</div>
                <div>
                  <div style={{ display:"flex", gap:3, color:"var(--gold)", marginBottom:4 }}>
                    {[1,2,3,4,5].map(s => <Icon key={s} name="star" size={16} />)}
                  </div>
                  <div style={{ fontSize:13, color:"var(--ink-muted)" }}>{d?.reviewCount || 0} reviews</div>
                </div>
              </div>
              {(d?.reviews || []).length === 0
                ? <p style={{ color:"var(--ink-muted)", fontSize:14 }}>No reviews yet.</p>
                : (d.reviews).map(r => (
                  <div key={r.id} style={{ border:"1px solid var(--border)", borderRadius:"var(--radius)", padding:16, marginBottom:12 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                      <div style={{ width:34, height:34, borderRadius:"50%", background:"var(--gold)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700 }}>
                        {initials(r.author)}
                      </div>
                      <div>
                        <div style={{ fontWeight:600, fontSize:14 }}>{r.author?.firstName} {r.author?.lastName}</div>
                        <div style={{ display:"flex", gap:2, color:"var(--gold)" }}>
                          {Array.from({length: r.rating}).map((_,i) => <Icon key={i} name="star" size={12} />)}
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize:13, color:"var(--ink-light)", lineHeight:1.6 }}>{r.comment}</p>
                  </div>
                ))
              }
            </div>
          )}
        </Modal>
      )}

      {/* Apply Modal */}
      {applyModal && d && (
        <Modal title="Apply for Rental" onClose={() => { setApplyModal(false); setError(""); }}
          footer={<>
            <Btn variant="outline" onClick={() => setApplyModal(false)}>Cancel</Btn>
            <Btn variant="gold" icon="check-circle" loading={busy} onClick={submitApplication}>Submit Application</Btn>
          </>}>
          <Alert message={error} onClose={() => setError("")} />
          <div style={{ background:"var(--parchment)", borderRadius:"var(--radius)", padding:"12px 16px", marginBottom:20, fontSize:14 }}>
            <strong>{d.title}</strong> · {fmtPrice(d.price)}/mo · {d.city}, {d.state}
          </div>
          <Field label="Employment Status">
            <Select value={appForm.employmentStatus} onChange={e => setAppForm(f => ({ ...f, employmentStatus: e.target.value }))}>
              {["EMPLOYED","SELF_EMPLOYED","UNEMPLOYED","STUDENT","RETIRED"].map(s => <option key={s} value={s}>{s.replace("_"," ")}</option>)}
            </Select>
          </Field>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Field label="Annual Income ($)">
              <Input type="number" value={appForm.annualIncome} onChange={e => setAppForm(f => ({ ...f, annualIncome: e.target.value }))} placeholder="e.g. 120000" />
            </Field>
            <Field label="Desired Move-in Date">
              <Input type="date" value={appForm.moveInDate} onChange={e => setAppForm(f => ({ ...f, moveInDate: e.target.value }))} />
            </Field>
          </div>
          <Field label="Cover Message">
            <Textarea value={appForm.message} onChange={e => setAppForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell the landlord about yourself, your lifestyle, references…" />
          </Field>
        </Modal>
      )}

      {/* Viewing Modal */}
      {viewModal && d && (
        <Modal title="Schedule a Viewing" onClose={() => { setViewModal(false); setError(""); }}
          footer={<>
            <Btn variant="outline" onClick={() => setViewModal(false)}>Cancel</Btn>
            <Btn variant="primary" icon="calendar" loading={busy} onClick={submitViewing}>Confirm Viewing</Btn>
          </>}>
          <Alert message={error} onClose={() => setError("")} />
          <div style={{ background:"var(--parchment)", borderRadius:"var(--radius)", padding:"12px 16px", marginBottom:20, fontSize:14 }}>
            <strong>{d.title}</strong> · {d.city}, {d.state}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Field label="Preferred Date">
              <Input type="date" value={viewForm.date} onChange={e => setViewForm(f => ({ ...f, date: e.target.value }))} min={new Date().toISOString().split("T")[0]} />
            </Field>
            <Field label="Preferred Time">
              <Select value={viewForm.time} onChange={e => setViewForm(f => ({ ...f, time: e.target.value }))}>
                {["09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"].map(t => <option key={t} value={t}>{t}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Notes (optional)">
            <Textarea value={viewForm.notes} onChange={e => setViewForm(f => ({ ...f, notes: e.target.value }))} placeholder="Any special requests or questions…" />
          </Field>
        </Modal>
      )}
    </div>
  );
}
