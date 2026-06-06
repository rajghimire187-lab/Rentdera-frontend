import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { applicationsApi } from "../api";
import { Icon, Modal, Btn, Alert, PageLoader, EmptyState, SectionHeader, Tabs, Chip, Table, Avatar, Card } from "../components/UI";
import { fmtDate, fmtPrice, errMsg, initials } from "../utils/helpers";

const STATUS_TABS = [
  { value:"all",       label:"All" },
  { value:"PENDING",   label:"Pending" },
  { value:"APPROVED",  label:"Approved" },
  { value:"REJECTED",  label:"Rejected" },
  { value:"WITHDRAWN", label:"Withdrawn" },
];

export default function Applications() {
  const { user } = useAuth();
  const [tab,       setTab]       = useState("all");
  const [apps,      setApps]      = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [selected,  setSelected]  = useState(null);
  const [busy,      setBusy]      = useState(false);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState("");

  const load = () => {
    setLoading(true);
    const params = { limit:50 };
    if (tab !== "all") params.status = tab;
    applicationsApi.getAll(params).then(r => setApps(r.data?.data || [])).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [tab]);

  const updateStatus = async (id, status, rejectionReason) => {
    setBusy(true); setError("");
    try {
      await applicationsApi.update(id, { status, ...(rejectionReason ? { rejectionReason } : {}) });
      setSuccess(`Application ${status.toLowerCase()} successfully.`);
      setSelected(null); load();
    } catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const withdraw = async (id) => {
    setBusy(true);
    try { await applicationsApi.withdraw(id); load(); }
    catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const canManage = user?.role !== "TENANT";

  const cols = [
    { label:"Tenant", render: a => (
      <div style={{ display:"flex", gap:10, alignItems:"center" }}>
        <Avatar user={a.tenant} size={32} />
        <div>
          <div style={{ fontWeight:600, fontSize:14 }}>{a.tenant?.firstName} {a.tenant?.lastName}</div>
          <div style={{ fontSize:12, color:"var(--ink-muted)" }}>{a.tenant?.email}</div>
        </div>
      </div>
    )},
    { label:"Property", render: a => <span style={{ fontSize:14 }}>{a.property?.title}</span> },
    { label:"Date",     render: a => <span style={{ color:"var(--ink-muted)", fontSize:13 }}>{fmtDate(a.createdAt)}</span> },
    { label:"Status",   render: a => <Chip status={a.status} /> },
    { label:"Actions",  render: a => (
      <div style={{ display:"flex", gap:6 }}>
        <Btn variant="outline" size="sm" onClick={() => { setSelected(a); setError(""); }}>View</Btn>
        {canManage && a.status === "PENDING" && <>
          <Btn variant="success" size="sm" icon="check-circle" loading={busy} onClick={() => updateStatus(a.id,"APPROVED")}>Approve</Btn>
          <Btn variant="danger"  size="sm" icon="x-circle"     loading={busy} onClick={() => updateStatus(a.id,"REJECTED")}>Reject</Btn>
        </>}
        {!canManage && a.status === "PENDING" && (
          <Btn variant="outline" size="sm" loading={busy} onClick={() => withdraw(a.id)}>Withdraw</Btn>
        )}
      </div>
    )},
  ];

  return (
    <div>
      <SectionHeader title="Applications" subtitle={`${apps.length} application${apps.length !== 1 ? "s" : ""}`} />
      {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}
      {error   && <Alert message={error}                   onClose={() => setError("")} />}

      <Tabs tabs={STATUS_TABS} active={tab} onChange={setTab} />

      {loading ? <PageLoader /> : apps.length === 0
        ? <EmptyState icon="file-text" title="No applications" description="No applications in this category." />
        : <Card pad={false}><Table cols={cols} rows={apps} /></Card>
      }

      {/* Detail Modal */}
      {selected && (
        <Modal title="Application Details" onClose={() => setSelected(null)}
          footer={<>
            {canManage && selected.status === "PENDING" && <>
              <Btn variant="success" icon="check-circle" loading={busy} onClick={() => updateStatus(selected.id,"APPROVED")}>Approve</Btn>
              <Btn variant="danger"  icon="x-circle"     loading={busy} onClick={() => updateStatus(selected.id,"REJECTED")}>Reject</Btn>
            </>}
            <Btn variant="outline" onClick={() => setSelected(null)}>Close</Btn>
          </>}>
          <Alert message={error} onClose={() => setError("")} />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
            {[
              ["Tenant",     `${selected.tenant?.firstName} ${selected.tenant?.lastName}`],
              ["Email",       selected.tenant?.email],
              ["Property",    selected.property?.title],
              ["Rent",        fmtPrice(selected.property?.price) + "/mo"],
              ["Submitted",   fmtDate(selected.createdAt)],
              ["Employment",  selected.employmentStatus || "—"],
              ["Annual Income", selected.annualIncome ? fmtPrice(selected.annualIncome) : "—"],
              ["Move-in Date", fmtDate(selected.moveInDate)],
            ].map(([l,v]) => (
              <div key={l}>
                <div style={{ fontSize:12, fontWeight:600, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".4px", marginBottom:4 }}>{l}</div>
                <div style={{ fontSize:14 }}>{v}</div>
              </div>
            ))}
            <div>
              <div style={{ fontSize:12, fontWeight:600, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".4px", marginBottom:4 }}>Status</div>
              <Chip status={selected.status} />
            </div>
          </div>
          {selected.message && (
            <>
              <div style={{ height:1, background:"var(--border)", margin:"16px 0" }} />
              <div style={{ fontSize:12, fontWeight:600, color:"var(--ink-muted)", textTransform:"uppercase", letterSpacing:".4px", marginBottom:8 }}>Cover Message</div>
              <div style={{ background:"var(--parchment)", borderRadius:"var(--radius)", padding:"14px 16px", fontSize:14, lineHeight:1.7 }}>{selected.message}</div>
            </>
          )}
          {selected.rejectionReason && (
            <>
              <div style={{ height:1, background:"var(--border)", margin:"16px 0" }} />
              <div style={{ fontSize:12, fontWeight:600, color:"var(--rust)", textTransform:"uppercase", letterSpacing:".4px", marginBottom:8 }}>Rejection Reason</div>
              <div style={{ background:"#fee2e2", borderRadius:"var(--radius)", padding:"14px 16px", fontSize:14, color:"#991b1b" }}>{selected.rejectionReason}</div>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
