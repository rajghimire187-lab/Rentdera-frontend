import { useState, useEffect } from "react";
import { analyticsApi } from "../api";
import { Icon, StatCard, PageLoader, SectionHeader, Card, Chip } from "../components/UI";
import { fmtPrice } from "../utils/helpers";

export default function Analytics() {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsApi.get().then(r => setData(r.data?.data || null)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  const ov = data?.overview || {};
  const charts = data?.charts || {};
  const props  = data?.properties || [];
  const barData = charts.monthlyRevenue || [];
  const maxBar  = Math.max(...barData.map(d => d.revenue || 0), 1);

  const appsByStatus = charts.applicationsByStatus || ov.applicationsByStatus || [];

  return (
    <div>
      <SectionHeader title="Analytics" subtitle="Performance overview" />

      {/* KPI grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        {ov.totalViews      !== undefined && <StatCard icon={<Icon name="eye"         size={20}/>} iconBg="#fff3cd" label="Total Views"    value={(ov.totalViews||0).toLocaleString()} />}
        {ov.totalApplications!==undefined && <StatCard icon={<Icon name="file-text"  size={20}/>} iconBg="#d1fae5" label="Applications"   value={String(ov.totalApplications||0)} change={`${ov.pendingApplications||0} pending`} />}
        {ov.totalRevenue    !== undefined && <StatCard icon={<Icon name="dollar-sign" size={20}/>} iconBg="#dbeafe" label="Total Revenue"  value={fmtPrice(ov.totalRevenue)} />}
        {ov.monthlyRevenue  !== undefined && <StatCard icon={<Icon name="trending-up" size={20}/>} iconBg="#fce7f3" label="This Month"     value={fmtPrice(ov.monthlyRevenue)} />}
        {ov.totalDeals      !== undefined && <StatCard icon={<Icon name="award"       size={20}/>} iconBg="#fff3cd" label="Total Deals"    value={String(ov.totalDeals||0)} />}
        {ov.closedDeals     !== undefined && <StatCard icon={<Icon name="check-circle"size={20}/>} iconBg="#d1fae5" label="Closed Deals"   value={String(ov.closedDeals||0)} />}
        {ov.totalCommission !== undefined && <StatCard icon={<Icon name="dollar-sign" size={20}/>} iconBg="#d1fae5" label="Commissions"    value={fmtPrice(ov.totalCommission)} />}
        {ov.totalUsers      !== undefined && <StatCard icon={<Icon name="users"       size={20}/>} iconBg="#fff3cd" label="Total Users"    value={(ov.totalUsers||0).toLocaleString()} change={`${ov.newUsersThisMonth||0} new`} />}
        {ov.activeListings  !== undefined && <StatCard icon={<Icon name="building"    size={20}/>} iconBg="#d1fae5" label="Active Listings" value={String(ov.activeListings||0)} />}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        {/* Monthly Revenue Chart */}
        {barData.length > 0 && (
          <Card>
            <div style={{ fontWeight:600, marginBottom:20, fontSize:16 }}>Monthly Revenue</div>
            <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:140 }}>
              {barData.map((d, i) => (
                <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                  <div style={{ height:`${Math.max(4,(d.revenue/maxBar)*130)}px`, background: i === barData.length-1 ? "var(--gold)" : "var(--ink)", borderRadius:"4px 4px 0 0", width:"100%", transition:"height .3s" }} />
                  <div style={{ fontSize:10, color:"var(--ink-muted)", whiteSpace:"nowrap" }}>{(d.month||"").split(" ")[0]}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Applications by Status */}
        {appsByStatus.length > 0 && (
          <Card>
            <div style={{ fontWeight:600, marginBottom:20, fontSize:16 }}>Applications by Status</div>
            {appsByStatus.map(s => {
              const total = appsByStatus.reduce((a,b) => a + b.count, 0);
              const pct   = total ? Math.round((s.count / total) * 100) : 0;
              return (
                <div key={s.status} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                  <Chip status={s.status} />
                  <div style={{ flex:1, height:6, background:"var(--border)", borderRadius:3 }}>
                    <div style={{ height:"100%", background:"var(--gold)", borderRadius:3, width:`${pct}%`, transition:"width .4s" }} />
                  </div>
                  <span style={{ fontSize:13, fontWeight:600, width:50, textAlign:"right" }}>{s.count} ({pct}%)</span>
                </div>
              );
            })}
          </Card>
        )}
      </div>

      {/* Top Properties */}
      {props.length > 0 && (
        <Card>
          <div style={{ fontWeight:600, marginBottom:20, fontSize:16 }}>Properties Performance</div>
          {props.slice(0,6).map((p, i) => (
            <div key={p.id} style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:"var(--cream)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, flexShrink:0, color:"var(--ink-muted)" }}>{i+1}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontWeight:600, fontSize:14, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.title}</div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
                  <div style={{ height:5, background:"var(--gold)", borderRadius:3, width:`${Math.min(100, Math.max(2, (p.viewCount||0)/Math.max(...props.map(x=>x.viewCount||1))*100))}%`, transition:"width .4s" }} />
                  <span style={{ fontSize:12, color:"var(--ink-muted)", flexShrink:0 }}>{p.viewCount||0} views</span>
                </div>
              </div>
              <Chip status={p.status} />
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
