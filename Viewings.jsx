import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usersApi } from "../api";
import { Icon, Btn, Field, Input, Alert, SectionHeader, Card, Chip, Avatar } from "../components/UI";
import { errMsg } from "../utils/helpers";

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [form,   setForm]   = useState({ firstName: user?.firstName||"", lastName: user?.lastName||"", phone: user?.phone||"" });
  const [pwForm, setPwForm] = useState({ currentPassword:"", newPassword:"", confirmPassword:"" });
  const [saving,   setSaving]   = useState(false);
  const [savingPw, setSavingPw] = useState(false);
  const [msg,   setMsg]   = useState("");
  const [error, setError] = useState("");
  const [pwMsg,   setPwMsg]   = useState("");
  const [pwError, setPwError] = useState("");

  const setF  = (k) => (e) => setForm(f  => ({ ...f,  [k]: e.target.value }));
  const setPF = (k) => (e) => setPwForm(f => ({ ...f,  [k]: e.target.value }));

  const saveProfile = async () => {
    setSaving(true); setMsg(""); setError("");
    try {
      await usersApi.updateProfile(form);
      await refreshUser();
      setMsg("Profile updated successfully!");
    } catch (e) { setError(errMsg(e)); }
    setSaving(false);
  };

  const savePassword = async () => {
    setPwMsg(""); setPwError("");
    if (pwForm.newPassword !== pwForm.confirmPassword) { setPwError("Passwords do not match"); return; }
    setSavingPw(true);
    try {
      await usersApi.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      setPwMsg("Password changed successfully!");
      setPwForm({ currentPassword:"", newPassword:"", confirmPassword:"" });
    } catch (e) { setPwError(errMsg(e)); }
    setSavingPw(false);
  };

  return (
    <div>
      <SectionHeader title="My Profile" />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>

        {/* Profile */}
        <Card>
          <div style={{ display:"flex", gap:16, alignItems:"center", marginBottom:24 }}>
            <Avatar user={user} size={64} />
            <div>
              <div style={{ fontSize:20, fontWeight:700, fontFamily:"'Playfair Display',serif" }}>{user?.firstName} {user?.lastName}</div>
              <div style={{ fontSize:14, color:"var(--ink-muted)", marginBottom:6 }}>{user?.email}</div>
              <Chip status={user?.role} />
            </div>
          </div>
          <div style={{ height:1, background:"var(--border)", marginBottom:20 }} />

          {msg   && <Alert type="success" message={msg}   onClose={() => setMsg("")} />}
          {error && <Alert message={error}                onClose={() => setError("")} />}

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Field label="First Name"><Input value={form.firstName} onChange={setF("firstName")} /></Field>
            <Field label="Last Name"> <Input value={form.lastName}  onChange={setF("lastName")}  /></Field>
          </div>
          <Field label="Email">
            <Input value={user?.email || ""} disabled style={{ opacity:.6, cursor:"not-allowed" }} />
          </Field>
          <Field label="Phone">
            <Input value={form.phone} onChange={setF("phone")} placeholder="+1 (555) 000-0000" />
          </Field>
          <Btn variant="gold" icon="check-circle" loading={saving} onClick={saveProfile}>Save Changes</Btn>
        </Card>

        {/* Password + Info */}
        <div>
          <Card style={{ marginBottom:20 }}>
            <div style={{ fontWeight:600, fontSize:16, marginBottom:16 }}>Change Password</div>

            {pwMsg   && <Alert type="success" message={pwMsg}   onClose={() => setPwMsg("")} />}
            {pwError && <Alert message={pwError}                onClose={() => setPwError("")} />}

            <Field label="Current Password">
              <Input type="password" value={pwForm.currentPassword} onChange={setPF("currentPassword")} placeholder="••••••••" />
            </Field>
            <Field label="New Password">
              <Input type="password" value={pwForm.newPassword} onChange={setPF("newPassword")} placeholder="Min 8 chars, uppercase + number" />
            </Field>
            <Field label="Confirm New Password">
              <Input type="password" value={pwForm.confirmPassword} onChange={setPF("confirmPassword")} placeholder="••••••••" />
            </Field>
            <Btn variant="primary" icon="shield" loading={savingPw} onClick={savePassword}>Update Password</Btn>
          </Card>

          <Card>
            <div style={{ fontWeight:600, fontSize:16, marginBottom:16 }}>Account Info</div>
            {[
              ["Account ID",   user?.id?.slice(0,12) + "…"],
              ["Role",         user?.role],
              ["Verified",     user?.isVerified ? "✓ Verified" : "Not verified"],
              ["Member Since", user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"],
            ].map(([l,v]) => (
              <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--border)", fontSize:14 }}>
                <span style={{ color:"var(--ink-muted)", fontWeight:500 }}>{l}</span>
                <span style={{ fontWeight:500 }}>{v}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
