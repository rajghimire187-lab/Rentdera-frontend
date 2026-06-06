import { useState, useEffect } from "react";
import { adminApi } from "../api";
import { Icon, Btn, Alert, PageLoader, EmptyState, SectionHeader, Tabs, Chip, Table, Avatar, Card } from "../components/UI";
import { fmtDate, errMsg } from "../utils/helpers";

const ROLE_TABS = [
  { value:"all",      label:"All" },
  { value:"LANDLORD", label:"Landlords" },
  { value:"TENANT",   label:"Tenants" },
  { value:"AGENT",    label:"Agents" },
];

export default function Users() {
  const [tab,     setTab]     = useState("all");
  const [users,   setUsers]   = useState([]);
  const [total,   setTotal]   = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy,    setBusy]    = useState(false);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");

  const load = () => {
    setLoading(true);
    const params = { limit:100 };
    if (tab !== "all") params.role = tab;
    adminApi.getUsers(params)
      .then(r => { setUsers(r.data?.data || []); setTotal(r.data?.pagination?.total || 0); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [tab]);

  const toggleStatus = async (u) => {
    setBusy(true); setError("");
    try {
      await adminApi.toggleUserStatus(u.id);
      setSuccess(`User ${u.isActive ? "suspended" : "activated"} successfully.`);
      load();
    } catch (e) { setError(errMsg(e)); }
    setBusy(false);
  };

  const cols = [
    { label:"User", render: u => (
      <div style={{ display:"flex", gap:10, alignItems:"center" }}>
        <Avatar user={u} size={32} />
        <div>
          <div style={{ fontWeight:600, fontSize:14 }}>{u.firstName} {u.lastName}</div>
          <div style={{ fontSize:12, color:"var(--ink-muted)" }}>{u.email}</div>
        </div>
      </div>
    )},
    { label:"Role",    render: u => <Chip status={u.role} /> },
    { label:"Joined",  render: u => <span style={{ fontSize:13, color:"var(--ink-muted)" }}>{fmtDate(u.createdAt)}</span> },
    { label:"Properties", render: u => <span style={{ fontSize:13 }}>{u._count?.ownedProperties || 0}</span> },
    { label:"Status",  render: u => <Chip status={u.isActive ? "active" : "suspended"} /> },
    { label:"Actions", render: u => (
      <Btn variant={u.isActive ? "danger" : "success"} size="sm" loading={busy} onClick={() => toggleStatus(u)}>
        {u.isActive ? "Suspend" : "Activate"}
      </Btn>
    )},
  ];

  return (
    <div>
      <SectionHeader title="User Management" subtitle={`${total} total users`} />
      {success && <Alert type="success" message={success} onClose={() => setSuccess("")} />}
      {error   && <Alert message={error}                   onClose={() => setError("")} />}

      <Tabs tabs={ROLE_TABS} active={tab} onChange={setTab} />

      {loading ? <PageLoader /> : users.length === 0
        ? <EmptyState icon="users" title="No users found" />
        : <Card pad={false}><Table cols={cols} rows={users} /></Card>
      }
    </div>
  );
}
