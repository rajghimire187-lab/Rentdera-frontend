import { useState, useEffect } from "react";
import { paymentsApi } from "../api";
import { Icon, StatCard, PageLoader, EmptyState, SectionHeader, Chip, Table, Card } from "../components/UI";
import { fmtPrice, fmtDate } from "../utils/helpers";

const TYPE_ICONS = { RENT:"home", DEPOSIT:"key", SUBSCRIPTION:"credit-card", REFUND:"refresh" };

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [summary,  setSummary]  = useState({});
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    Promise.all([
      paymentsApi.getAll({ limit:50 }),
      paymentsApi.getSummary(),
    ]).then(([pRes, sRes]) => {
      setPayments(pRes.data?.data || []);
      setSummary(sRes.data?.data  || {});
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cols = [
    { label:"Type",     render: p => (
      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
        <Icon name={TYPE_ICONS[p.type] || "credit-card"} size={14} />
        <span style={{ fontSize:14 }}>{p.type}</span>
      </div>
    )},
    { label:"Property",    render: p => <span style={{ fontSize:14 }}>{p.property?.title || "—"}</span> },
    { label:"Amount",      render: p => <span style={{ fontWeight:600, fontSize:14 }}>{fmtPrice(p.amount)}</span> },
    { label:"Date",        render: p => <span style={{ fontSize:13, color:"var(--ink-muted)" }}>{fmtDate(p.createdAt)}</span> },
    { label:"Due Date",    render: p => <span style={{ fontSize:13, color: p.status === "PENDING" ? "var(--rust)" : "var(--ink-muted)" }}>{p.dueDate ? fmtDate(p.dueDate) : "—"}</span> },
    { label:"Status",      render: p => <Chip status={p.status} /> },
  ];

  return (
    <div>
      <SectionHeader title="Payments" />

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        <StatCard icon={<Icon name="dollar-sign" size={20}/>} iconBg="#d1fae5" label="Total Paid"    value={fmtPrice(summary.totalPaid)} />
        <StatCard icon={<Icon name="clock"       size={20}/>} iconBg="#fff3cd" label="Pending"       value={fmtPrice(summary.pendingAmount)} />
        <StatCard icon={<Icon name="credit-card" size={20}/>} iconBg="#dbeafe" label="Transactions"  value={payments.length.toString()} />
      </div>

      {loading ? <PageLoader /> : payments.length === 0
        ? <EmptyState icon="credit-card" title="No payments yet" description="Your payment history will appear here." />
        : <Card pad={false}><Table cols={cols} rows={payments} /></Card>
      }
    </div>
  );
}
