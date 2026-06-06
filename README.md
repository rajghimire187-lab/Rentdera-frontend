import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { viewingsApi, propertiesApi } from "../api";
import { Icon, Modal, Btn, Field, Input, Select, Textarea, Alert, PageLoader, EmptyState, SectionHeader, Chip, Table, Avatar, Card } from "../components/UI";
import { fmtDate, errMsg } from "../utils/helpers";

export default function Viewings() {
  const { user } = useAuth();
  const [viewings,  setViewings]  = useState([]);
  const [myProps,   setMyProps]   = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [newModal,  setNewModal]  = useState(false);
  const [form,  setForm]  = useState({ propertyId:"", date:"", time:"09:00", notes:"" });
  const [busy,  setBusy]  = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    viewingsApi.getAll({ limit:50 }).then(r => setViewings(r.data?.data || [])).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    if (user?.role !== "TENANT") {
      propertiesApi.getMy().then(r => setMyProps(r.data?.data || [])).catch(() => {});
    }
  }, []);

  const updateStatus = async (id, status) => {
    setBusy(true);
    try { await viewingsApi.update(id, { status }); load(); }
    catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const schedule = async () => {
    setBusy(true); setError("");
    try {
      const dt = new Date(`${form.date}T${form.time}:00`).toISOString();
      await viewingsApi.create({ propertyId: form.propertyId, date: dt, notes: form.notes });
      load(); setNewModal(false); setForm({ propertyId:"", date:"", time:"09:00", notes:"" });
    } catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const cols = [
    { label:"Property", render: v => <span style={{ fontWeight:500, fontSize:14 }}>{v.property?.title}</span> },
    { label:"Guest",    render: v => (
      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
        <Avatar user={v.guest} size={30} />
        <span style={{ fontSize:14 }}>{v.guest?.firstName} {v.guest?.lastName}</span>
      </div>
    )},
    { label:"Date & Time", render: v => <span style={{ fontSize:13, color:"var(--ink-muted)" }}>{new Date(v.date).toLocaleString()}</span> },
    { label:"Status",  render: v => <Chip status={v.status} /> },
    { label:"Actions", render: v => (
      <div style={{ display:"flex", gap:6 }}>
        {user?.role !== "TENANT" && v.status === "PENDING" && <>
          <Btn variant="success" size="sm" loading={busy} onClick={() => updateStatus(v.id,"CONFIRMED")}>Confirm</Btn>
          <Btn variant="danger"  size="sm" loading={busy} onClick={() => updateStatus(v.id,"CANCELLED")}>Cancel</Btn>
        </>}
        {v.status === "CONFIRMED" && user?.role !== "TENANT" && (
          <Btn variant="outline" size="sm" loading={busy} onClick={() => updateStatus(v.id,"COMPLETED")}>Mark Done</Btn>
        )}
        {user?.role === "TENANT" && v.status === "PENDING" && (
          <Btn variant="danger" size="sm" loading={busy} onClick={() => updateStatus(v.id,"CANCELLED")}>Cancel</Btn>
        )}
        {["COMPLETED","CANCELLED"].includes(v.status) && <span style={{ fontSize:13, color:"var(--ink-muted)" }}>—</span>}
      </div>
    )},
  ];

  return (
    <div>
      <SectionHeader
        title="Viewings"
        subtitle="Scheduled property visits"
        action={user?.role !== "TENANT" && myProps.length > 0 && (
          <Btn variant="gold" icon="plus" onClick={() => { setNewModal(true); setError(""); }}>Schedule Viewing</Btn>
        )}
      />
      {error && <Alert message={error} onClose={() => setError("")} />}

      {loading ? <PageLoader /> : viewings.length === 0
        ? <EmptyState icon="calendar" title="No viewings scheduled" description="Viewings will appear here once booked." />
        : <Card pad={false}><Table cols={cols} rows={viewings} /></Card>
      }

      {newModal && (
        <Modal title="Schedule Viewing" onClose={() => setNewModal(false)}
          footer={<>
            <Btn variant="outline" onClick={() => setNewModal(false)}>Cancel</Btn>
            <Btn variant="primary" icon="calendar" loading={busy} onClick={schedule}>Confirm Viewing</Btn>
          </>}>
          <Alert message={error} onClose={() => setError("")} />
          <Field label="Property">
            <Select value={form.propertyId} onChange={e => setForm(f => ({ ...f, propertyId: e.target.value }))}>
              <option value="">Select a property…</option>
              {myProps.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            </Select>
          </Field>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Field label="Date">
              <Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} min={new Date().toISOString().split("T")[0]} />
            </Field>
            <Field label="Time">
              <Select value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}>
                {["09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"].map(t => <option key={t} value={t}>{t}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Notes (optional)">
            <Textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Access instructions, special requirements…" />
          </Field>
        </Modal>
      )}
    </div>
  );
}
