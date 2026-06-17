import React, { useState, useEffect, useRef } from "react";
import {
  MapPin, Clock, Check, X, ChevronLeft, ChevronRight, User, Phone, Mail,
  Shield, CheckCircle2, AlertCircle, CalendarDays, Stethoscope, ClipboardList,
  Settings, Plus, Search, ArrowRight, CircleDot, Calendar, Trash2,
} from "lucide-react";

/* ============================================================
   Valley View Medical - Booking System Design Prototype
   Patient booking flow + staff confirmation dashboard.
   Design reference for implementation (Claude Code).
   Mock data only; no backend. State held in memory.
   ============================================================ */

const C = {
  bg: "#f5f2ea", ink: "#16241f", sub: "#5d6b63", faint: "#8a958e",
  primary: "#0f5c4d", primaryDark: "#0a463a", primarySoft: "#e4ede8",
  card: "#ffffff", border: "#e5e1d5", borderStrong: "#d6d1c2",
  amber: "#9a6512", amberBg: "#faecca", green: "#11725f", greenBg: "#d6ece3",
  red: "#9c3636", redBg: "#f3dcdc",
};
const DISPLAY = "'Fraunces', Georgia, serif";
const BODY = "'Inter', system-ui, sans-serif";

const LOCATIONS = [
  { id: "lansdowne", name: "Lansdowne Mall", address: "769 Borden Ave, Peterborough, ON", phone: "905-434-1912",
    providers: [{ id: "p1", name: "Dr. A. Okafor", specialty: "Family Medicine" }, { id: "p2", name: "Dr. M. Singh", specialty: "Family Medicine" }] },
  { id: "pharmacy", name: "Peterborough Pharmacy", address: "1774 Lansdowne St, Peterborough, ON", phone: "705-813-8007",
    providers: [{ id: "p3", name: "Dr. L. Tremblay", specialty: "Walk-In & Family" }] },
];
const SERVICES = [
  { id: "newpatient", label: "New patient registration", mins: 30, note: "Join the practice as a new patient" },
  { id: "family", label: "Family medicine visit", mins: 20, note: "Routine appointment with your physician" },
  { id: "followup", label: "Walk-in follow-up", mins: 15, note: "Follow up on a recent walk-in visit" },
];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function buildDays(n) {
  const out = []; const base = new Date();
  for (let i = 0; i < n; i++) { const d = new Date(base); d.setDate(base.getDate() + i); out.push(d); }
  return out;
}
function slotsFor(dayIdx) {
  const all = ["9:00", "9:30", "10:00", "10:30", "11:00", "1:00", "1:30", "2:00", "2:30", "3:30", "4:00"];
  if (dayIdx % 7 === 0) return [];
  const taken = new Set();
  all.forEach((t, i) => { if ((i * 7 + dayIdx * 3) % 5 === 0) taken.add(t); });
  return all.map((t) => ({ time: t, status: taken.has(t) ? "booked" : "open" }));
}

const INITIAL_REQUESTS = [
  { id: "b1", patient: "Marcus Bell", dob: "1991-04-12", hc: "5841 992 118 KT", phone: "705-555-0148", email: "marcus.b@email.com",
    location: "Lansdowne Mall", provider: "Dr. A. Okafor", service: "New patient registration", when: "Tue, 10:00 AM",
    reason: "Establish care, ongoing prescription management.", existing: false, status: "pending" },
  { id: "b2", patient: "Priya Nair", dob: "1986-11-02", hc: "2210 845 663 RM", phone: "705-555-0192", email: "priya.n@email.com",
    location: "Lansdowne Mall", provider: "Dr. M. Singh", service: "Family medicine visit", when: "Wed, 1:30 PM",
    reason: "Annual physical.", existing: true, status: "pending" },
  { id: "b3", patient: "Owen Clarke", dob: "2001-07-25", hc: "9087 332 540 BL", phone: "705-555-0173", email: "owen.c@email.com",
    location: "Peterborough Pharmacy", provider: "Dr. L. Tremblay", service: "Walk-in follow-up", when: "Tue, 3:30 PM",
    reason: "Follow-up on lab results from last week.", existing: false, status: "pending" },
];
const TODAY_APPTS = [
  { id: "t1", patient: "Janet Cole", time: "9:00 AM", provider: "Dr. A. Okafor", service: "Family medicine visit", state: "scheduled" },
  { id: "t2", patient: "Sam Whitfield", time: "9:30 AM", provider: "Dr. A. Okafor", service: "New patient registration", state: "scheduled" },
  { id: "t3", patient: "Dianne Roy", time: "10:30 AM", provider: "Dr. M. Singh", service: "Walk-in follow-up", state: "scheduled" },
];

/* ---------- primitives ---------- */
function Btn({ children, variant = "primary", onClick, disabled, full, size = "md", icon: Icon }) {
  const [hover, setHover] = useState(false);
  const sizes = { md: { padding: "12px 20px", font: 15 }, sm: { padding: "8px 14px", font: 13.5 }, lg: { padding: "15px 26px", font: 16 } };
  const variants = {
    primary: { bg: hover ? C.primaryDark : C.primary, color: "#fff", border: "transparent" },
    ghost: { bg: hover ? C.primarySoft : "transparent", color: C.primary, border: C.borderStrong },
    danger: { bg: hover ? C.redBg : "transparent", color: C.red, border: "#e6c9c9" },
    soft: { bg: hover ? "#dde7e1" : C.primarySoft, color: C.primary, border: "transparent" },
  };
  const v = variants[variant];
  return (
    <button onClick={onClick} disabled={disabled} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition"
      style={{ padding: sizes[size].padding, fontSize: sizes[size].font, fontFamily: BODY,
        background: disabled ? "#dcdcd4" : v.bg, color: disabled ? "#9a9a92" : v.color,
        border: `1px solid ${disabled ? "transparent" : v.border}`, width: full ? "100%" : "auto",
        cursor: disabled ? "not-allowed" : "pointer", letterSpacing: 0.1 }}>
      {Icon && <Icon size={17} strokeWidth={2.1} />}{children}
    </button>
  );
}
function Pill({ kind, children }) {
  const map = { pending: { bg: C.amberBg, color: C.amber }, confirmed: { bg: C.greenBg, color: C.green },
    declined: { bg: C.redBg, color: C.red }, info: { bg: C.primarySoft, color: C.primary }, neutral: { bg: "#ececdf", color: C.sub } };
  const s = map[kind] || map.neutral;
  return <span className="inline-flex items-center gap-1.5 rounded-full font-medium"
    style={{ background: s.bg, color: s.color, fontSize: 12.5, padding: "4px 11px", fontFamily: BODY }}>{children}</span>;
}
function Card({ children, style, onClick, hoverable }) {
  const [hover, setHover] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => hoverable && setHover(true)} onMouseLeave={() => hoverable && setHover(false)}
      className="rounded-2xl transition"
      style={{ background: C.card, border: `1px solid ${hover ? C.primary : C.border}`,
        boxShadow: hover ? "0 6px 22px rgba(15,92,77,0.10)" : "0 1px 2px rgba(20,30,25,0.03)",
        cursor: onClick ? "pointer" : "default", ...style }}>{children}</div>
  );
}
function StepDots({ step, total, labels }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="rounded-full flex items-center justify-center font-medium"
              style={{ width: 26, height: 26, fontSize: 13, background: i <= step ? C.primary : "#e8e4d8",
                color: i <= step ? "#fff" : C.faint, fontFamily: BODY }}>
              {i < step ? <Check size={14} strokeWidth={3} /> : i + 1}
            </div>
            <span style={{ fontSize: 13, color: i <= step ? C.ink : C.faint, fontFamily: BODY, fontWeight: i === step ? 600 : 400 }}>{labels[i]}</span>
          </div>
          {i < total - 1 && <div style={{ width: 22, height: 1, background: C.borderStrong }} />}
        </div>
      ))}
    </div>
  );
}

/* ---------- date picker (calendar popover) ---------- */
function DateField({ label, value, onChange, req, allowFuture, anchorYear }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const init = value ? new Date(value + "T00:00:00") : new Date(anchorYear || 1990, 5, 15);
  const [vY, setVY] = useState(init.getFullYear());
  const [vM, setVM] = useState(init.getMonth());

  useEffect(() => {
    function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const maxY = allowFuture ? today.getFullYear() + 2 : today.getFullYear();
  const minY = allowFuture ? today.getFullYear() : 1920;
  const years = []; for (let y = maxY; y >= minY; y--) years.push(y);

  const firstDow = new Date(vY, vM, 1).getDay();
  const daysIn = new Date(vY, vM + 1, 0).getDate();
  const cells = []; for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysIn; d++) cells.push(d);

  function disabled(d) { const dt = new Date(vY, vM, d); dt.setHours(0,0,0,0);
    return allowFuture ? dt < today : dt > today; }
  function pick(d) { onChange(`${vY}-${String(vM + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`); setOpen(false); }
  function shiftMonth(dir) { let m = vM + dir, y = vY; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } setVM(m); setVY(y); }

  const display = value ? (() => { const dt = new Date(value + "T00:00:00"); return `${dt.getDate()} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`; })() : "";
  const selDay = value ? new Date(value + "T00:00:00") : null;

  return (
    <div style={{ position: "relative" }} ref={ref}>
      <label style={{ fontSize: 13, fontWeight: 500, color: C.ink, display: "block", marginBottom: 6 }}>
        {label} {req && <span style={{ color: C.red }}>*</span>}
      </label>
      <div onClick={() => setOpen(!open)} className="flex items-center rounded-xl"
        style={{ background: "#fff", border: `1.5px solid ${open ? C.primary : C.border}`, padding: "12px 14px", cursor: "pointer" }}>
        <Calendar size={16} color={C.faint} style={{ flexShrink: 0 }} />
        <span style={{ fontSize: 14.5, marginLeft: 10, color: display ? C.ink : C.faint, fontFamily: BODY }}>{display || "Select a date"}</span>
      </div>

      {open && (
        <div className="rounded-2xl" style={{ position: "absolute", top: "100%", left: 0, marginTop: 6, zIndex: 60,
          background: "#fff", border: `1px solid ${C.borderStrong}`, boxShadow: "0 12px 34px rgba(20,30,25,0.18)", padding: 14, width: 290 }}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <button onClick={() => shiftMonth(-1)} className="rounded-lg flex items-center justify-center"
              style={{ width: 30, height: 30, border: `1px solid ${C.border}`, background: "#fff", cursor: "pointer" }}><ChevronLeft size={16} color={C.sub} /></button>
            <div className="flex gap-1.5" style={{ flex: 1 }}>
              <select value={vM} onChange={(e) => setVM(+e.target.value)}
                style={{ flex: 1, fontFamily: BODY, fontSize: 13.5, padding: "6px 8px", borderRadius: 8, border: `1px solid ${C.border}`, background: "#fff", color: C.ink, cursor: "pointer" }}>
                {MONTHS_FULL.map((m, i) => <option key={i} value={i}>{m}</option>)}
              </select>
              <select value={vY} onChange={(e) => setVY(+e.target.value)}
                style={{ fontFamily: BODY, fontSize: 13.5, padding: "6px 8px", borderRadius: 8, border: `1px solid ${C.border}`, background: "#fff", color: C.ink, cursor: "pointer" }}>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <button onClick={() => shiftMonth(1)} className="rounded-lg flex items-center justify-center"
              style={{ width: 30, height: 30, border: `1px solid ${C.border}`, background: "#fff", cursor: "pointer" }}><ChevronRight size={16} color={C.sub} /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-1">
            {["S","M","T","W","T","F","S"].map((d, i) => <div key={i} style={{ textAlign: "center", fontSize: 11, color: C.faint, fontWeight: 600 }}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (d === null) return <div key={i} />;
              const isSel = selDay && selDay.getFullYear() === vY && selDay.getMonth() === vM && selDay.getDate() === d;
              const dis = disabled(d);
              return (
                <button key={i} disabled={dis} onClick={() => pick(d)}
                  className="rounded-lg transition" style={{ height: 32, fontSize: 13.5, fontFamily: BODY, border: "none",
                    background: isSel ? C.primary : "transparent", color: dis ? "#cfccc0" : isSel ? "#fff" : C.ink,
                    cursor: dis ? "not-allowed" : "pointer", fontWeight: isSel ? 600 : 400 }}>{d}</button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ====================== APP ====================== */
export default function App() {
  const [view, setView] = useState("patient");
  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: BODY, color: C.ink }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap');`}</style>
      <div className="flex items-center justify-between" style={{ padding: "16px 28px", borderBottom: `1px solid ${C.border}`, background: "#fff" }}>
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg flex items-center justify-center" style={{ width: 34, height: 34, background: C.primary }}>
            <Stethoscope size={19} color="#fff" strokeWidth={2.2} />
          </div>
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 600, lineHeight: 1 }}>Valley View Medical</div>
            <div style={{ fontSize: 11.5, color: C.faint, marginTop: 2 }}>Peterborough · Booking</div>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full" style={{ background: "#efece2", padding: 4 }}>
          {[["patient", "Patient"], ["staff", "Staff dashboard"]].map(([k, lbl]) => (
            <button key={k} onClick={() => setView(k)} className="rounded-full font-medium transition"
              style={{ padding: "7px 16px", fontSize: 13.5, border: "none", cursor: "pointer", fontFamily: BODY,
                background: view === k ? "#fff" : "transparent", color: view === k ? C.primary : C.sub,
                boxShadow: view === k ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>{lbl}</button>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px 64px" }}>
        {view === "patient" ? <PatientFlow /> : <StaffDashboard />}
      </div>
    </div>
  );
}

/* ====================== PATIENT FLOW ====================== */
function PatientFlow() {
  const [step, setStep] = useState(0);
  const [loc, setLoc] = useState(null);
  const [service, setService] = useState(null);
  const [provider, setProvider] = useState(null);
  const [dayIdx, setDayIdx] = useState(1);
  const [slot, setSlot] = useState(null);
  const [hold, setHold] = useState(600);
  const [form, setForm] = useState({ name: "", dob: "", hc: "", phone: "", email: "", address: "", consent: false });
  const days = buildDays(7);
  const labels = ["Clinic", "Visit", "Time", "Details", "Done"];

  useEffect(() => {
    if ((step === 2 || step === 3) && slot) {
      setHold(600);
      const t = setInterval(() => setHold((h) => (h > 0 ? h - 1 : 0)), 1000);
      return () => clearInterval(t);
    }
  }, [step, slot]);
  const mm = String(Math.floor(hold / 60)).padStart(2, "0");
  const ss = String(hold % 60).padStart(2, "0");
  function reset() { setStep(0); setLoc(null); setService(null); setProvider(null); setSlot(null);
    setForm({ name: "", dob: "", hc: "", phone: "", email: "", address: "", consent: false }); }
  const canSubmit = form.name && form.dob && form.hc && form.phone && form.consent;

  return (
    <div>
      {step < 4 && <div className="mb-7"><StepDots step={step} total={5} labels={labels} /></div>}

      {step === 0 && (
        <div>
          <h1 style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 600, marginBottom: 6 }}>Book your visit</h1>
          <p style={{ color: C.sub, fontSize: 15.5, marginBottom: 26 }}>Choose the Peterborough clinic you'd like to visit.</p>
          <div className="grid grid-cols-2 gap-4">
            {LOCATIONS.map((l) => (
              <Card key={l.id} hoverable onClick={() => { setLoc(l); setProvider(null); setStep(1); }} style={{ padding: 22 }}>
                <div className="flex items-start gap-3">
                  <div className="rounded-xl flex items-center justify-center" style={{ width: 42, height: 42, background: C.primarySoft, flexShrink: 0 }}><MapPin size={20} color={C.primary} /></div>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 19, fontWeight: 600 }}>{l.name}</div>
                    <div style={{ fontSize: 14, color: C.sub, marginTop: 3 }}>{l.address}</div>
                    <div className="flex items-center gap-1.5" style={{ fontSize: 13.5, color: C.primary, marginTop: 10, fontWeight: 500 }}><Phone size={14} /> {l.phone}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between" style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
                  <span style={{ fontSize: 13, color: C.faint }}>{l.providers.length} physician{l.providers.length > 1 ? "s" : ""} accepting bookings</span>
                  <ArrowRight size={17} color={C.primary} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <BackRow onClick={() => setStep(0)} crumb={loc.name} />
          <h2 style={{ fontFamily: DISPLAY, fontSize: 25, fontWeight: 600, marginBottom: 4 }}>What do you need?</h2>
          <p style={{ color: C.sub, fontSize: 15, marginBottom: 20 }}>Pick a visit type, then choose a physician.</p>
          <div className="grid grid-cols-3 gap-3 mb-7">
            {SERVICES.map((s) => {
              const sel = service?.id === s.id;
              return (
                <Card key={s.id} hoverable onClick={() => setService(s)} style={{ padding: 18, border: `1.5px solid ${sel ? C.primary : C.border}`, background: sel ? C.primarySoft : "#fff" }}>
                  <div className="flex items-center justify-between mb-2"><ClipboardList size={19} color={C.primary} />{sel && <CheckCircle2 size={19} color={C.primary} />}</div>
                  <div style={{ fontWeight: 600, fontSize: 15.5 }}>{s.label}</div>
                  <div style={{ fontSize: 13, color: C.sub, marginTop: 4 }}>{s.note}</div>
                  <div style={{ fontSize: 12.5, color: C.faint, marginTop: 10 }}>{s.mins} min</div>
                </Card>
              );
            })}
          </div>
          <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 10 }}>Physician</div>
          <div className="flex flex-col gap-2.5 mb-8">
            <ProviderRow selected={provider === "any"} onClick={() => setProvider("any")} name="First available" sub="Fastest appointment across this clinic" any />
            {loc.providers.map((p) => <ProviderRow key={p.id} selected={provider === p.id} onClick={() => setProvider(p.id)} name={p.name} sub={p.specialty} />)}
          </div>
          <Btn disabled={!service || !provider} onClick={() => setStep(2)} icon={ArrowRight}>Choose a time</Btn>
        </div>
      )}

      {step === 2 && (
        <div>
          <BackRow onClick={() => setStep(1)} crumb={`${loc.name} · ${service.label}`} />
          <h2 style={{ fontFamily: DISPLAY, fontSize: 25, fontWeight: 600, marginBottom: 16 }}>Pick a time</h2>
          <div className="flex gap-2 mb-6" style={{ overflowX: "auto", paddingBottom: 4 }}>
            {days.map((d, i) => {
              const sel = i === dayIdx; const closed = slotsFor(i).length === 0;
              return (
                <button key={i} disabled={closed} onClick={() => { setDayIdx(i); setSlot(null); }} className="rounded-xl flex flex-col items-center transition"
                  style={{ minWidth: 64, padding: "10px 0", border: `1.5px solid ${sel ? C.primary : C.border}`,
                    background: sel ? C.primary : closed ? "#f0eee5" : "#fff", color: sel ? "#fff" : closed ? C.faint : C.ink, cursor: closed ? "not-allowed" : "pointer", fontFamily: BODY }}>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>{DAY_NAMES[d.getDay()]}</span>
                  <span style={{ fontSize: 18, fontWeight: 600, margin: "2px 0" }}>{d.getDate()}</span>
                  <span style={{ fontSize: 11, opacity: 0.7 }}>{MONTHS[d.getMonth()]}</span>
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-4 gap-2.5" style={{ marginBottom: 18 }}>
            {slotsFor(dayIdx).map((s) => {
              const sel = slot === s.time; const open = s.status === "open";
              return (
                <button key={s.time} disabled={!open} onClick={() => setSlot(s.time)} className="rounded-xl font-medium transition"
                  style={{ padding: "13px 0", fontSize: 15, fontFamily: BODY, border: `1.5px solid ${sel ? C.primary : open ? C.borderStrong : "transparent"}`,
                    background: sel ? C.primary : open ? "#fff" : "#f0eee5", color: sel ? "#fff" : open ? C.ink : C.faint,
                    cursor: open ? "pointer" : "not-allowed", textDecoration: open ? "none" : "line-through" }}>{s.time}</button>
              );
            })}
            {slotsFor(dayIdx).length === 0 && <div style={{ gridColumn: "1 / -1", padding: 24, textAlign: "center", color: C.faint, fontSize: 14 }}>No availability this day - try another date.</div>}
          </div>
          {slot && (
            <div className="flex items-center justify-between rounded-xl mb-5" style={{ background: C.amberBg, padding: "12px 16px" }}>
              <div className="flex items-center gap-2" style={{ color: C.amber, fontSize: 14, fontWeight: 500 }}><Clock size={16} /> Holding {days[dayIdx].getDate()} {MONTHS[days[dayIdx].getMonth()]} at {slot} for you</div>
              <span style={{ color: C.amber, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{mm}:{ss}</span>
            </div>
          )}
          <Btn disabled={!slot} onClick={() => setStep(3)} icon={ArrowRight}>Continue to your details</Btn>
        </div>
      )}

      {step === 3 && (
        <div className="grid gap-6" style={{ gridTemplateColumns: "1fr 300px" }}>
          <div>
            <BackRow onClick={() => setStep(2)} crumb="Change time" />
            <h2 style={{ fontFamily: DISPLAY, fontSize: 25, fontWeight: 600, marginBottom: 4 }}>Your details</h2>
            <p style={{ color: C.sub, fontSize: 15, marginBottom: 20 }}>We use this to confirm your booking and verify OHIP coverage.</p>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Full name" req value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="First and last" />
              <DateField label="Date of birth" req value={form.dob} onChange={(v) => setForm({ ...form, dob: v })} anchorYear={1990} />
              <Field label="Health card number" req value={form.hc} onChange={(v) => setForm({ ...form, hc: v })} placeholder="0000 000 000 XX" icon={Shield} span2 />
              <Field label="Phone" req value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="705-000-0000" icon={Phone} />
              <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@email.com" icon={Mail} />
              <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} placeholder="Street, city, postal code" span2 />
            </div>
            <label className="flex items-start gap-3 rounded-xl" style={{ marginTop: 18, padding: "14px 16px", background: "#fff", border: `1px solid ${C.border}`, cursor: "pointer" }}>
              <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} style={{ marginTop: 3, width: 17, height: 17, accentColor: C.primary }} />
              <span style={{ fontSize: 13.5, color: C.sub, lineHeight: 1.5 }}>I consent to Valley View Medical Centre collecting this information to process my appointment, in line with their privacy policy.</span>
            </label>
            <div style={{ marginTop: 22 }}>
              <Btn full size="lg" disabled={!canSubmit} onClick={() => setStep(4)} icon={Check}>Request appointment</Btn>
              <p style={{ fontSize: 12.5, color: C.faint, textAlign: "center", marginTop: 10 }}>Your request is reviewed by clinic staff before it's confirmed.</p>
            </div>
          </div>
          <div>
            <Card style={{ padding: 18, position: "sticky", top: 16 }}>
              <div style={{ fontSize: 12.5, color: C.faint, fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 12 }}>Your booking</div>
              <SummaryLine icon={MapPin} label={loc.name} sub={loc.address} />
              <SummaryLine icon={Stethoscope} label={provider === "any" ? "First available" : loc.providers.find((p) => p.id === provider)?.name} sub={service.label} />
              <SummaryLine icon={CalendarDays} label={`${days[dayIdx].getDate()} ${MONTHS[days[dayIdx].getMonth()]}, ${slot}`} sub={`${service.mins} min`} />
              <div className="flex items-center justify-between rounded-lg" style={{ background: C.amberBg, padding: "9px 12px", marginTop: 6 }}>
                <span style={{ fontSize: 12.5, color: C.amber, fontWeight: 500 }}>Time held</span>
                <span style={{ fontSize: 13, color: C.amber, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{mm}:{ss}</span>
              </div>
            </Card>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col items-center" style={{ textAlign: "center", padding: "30px 0" }}>
          <div className="rounded-full flex items-center justify-center" style={{ width: 66, height: 66, background: C.amberBg, marginBottom: 18 }}><Clock size={30} color={C.amber} /></div>
          <Pill kind="pending"><CircleDot size={12} /> Pending confirmation</Pill>
          <h2 style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 600, margin: "14px 0 6px" }}>Request received</h2>
          <p style={{ color: C.sub, fontSize: 15.5, maxWidth: 440, lineHeight: 1.55 }}>Thanks {form.name.split(" ")[0] || "there"} - your request for <b style={{ color: C.ink }}>{days[dayIdx].getDate()} {MONTHS[days[dayIdx].getMonth()]} at {slot}</b> is with our {loc.name} team. We'll confirm by email and text shortly. This time is not booked until you receive confirmation.</p>
          <Card style={{ padding: 20, marginTop: 24, width: "100%", maxWidth: 440, textAlign: "left" }}>
            <div style={{ fontSize: 12.5, color: C.faint, fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 12 }}>What happens next</div>
            <NextStep n={1} text="Staff review your details and OHIP coverage." />
            <NextStep n={2} text="You get a confirmation email + text with the final time." />
            <NextStep n={3} text="A reminder arrives 24 hours before your visit." last />
          </Card>
          <div style={{ marginTop: 24 }}><Btn variant="ghost" onClick={reset}>Book another appointment</Btn></div>
        </div>
      )}
    </div>
  );
}

function BackRow({ onClick, crumb }) {
  return <button onClick={onClick} className="inline-flex items-center gap-1.5 transition"
    style={{ background: "none", border: "none", cursor: "pointer", color: C.sub, fontSize: 13.5, marginBottom: 14, fontFamily: BODY, padding: 0 }}><ChevronLeft size={16} /> {crumb}</button>;
}
function ProviderRow({ selected, onClick, name, sub, any }) {
  const [hover, setHover] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="flex items-center justify-between rounded-xl transition"
      style={{ padding: "14px 16px", cursor: "pointer", border: `1.5px solid ${selected ? C.primary : hover ? C.borderStrong : C.border}`, background: selected ? C.primarySoft : "#fff" }}>
      <div className="flex items-center gap-3">
        <div className="rounded-full flex items-center justify-center" style={{ width: 38, height: 38, background: any ? C.amberBg : C.primarySoft }}>{any ? <Clock size={18} color={C.amber} /> : <User size={18} color={C.primary} />}</div>
        <div><div style={{ fontWeight: 600, fontSize: 15 }}>{name}</div><div style={{ fontSize: 13, color: C.sub }}>{sub}</div></div>
      </div>
      <div className="rounded-full" style={{ width: 20, height: 20, border: `2px solid ${selected ? C.primary : C.borderStrong}`, background: selected ? C.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>{selected && <Check size={12} color="#fff" strokeWidth={3} />}</div>
    </div>
  );
}
function Field({ label, value, onChange, placeholder, req, icon: Icon, span2 }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ gridColumn: span2 ? "span 2" : "auto" }}>
      <label style={{ fontSize: 13, fontWeight: 500, color: C.ink, display: "block", marginBottom: 6 }}>{label} {req && <span style={{ color: C.red }}>*</span>}</label>
      <div className="flex items-center rounded-xl" style={{ background: "#fff", border: `1.5px solid ${focus ? C.primary : C.border}`, padding: "0 14px" }}>
        {Icon && <Icon size={16} color={C.faint} style={{ flexShrink: 0 }} />}
        <input value={value} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} onChange={(e) => onChange(e.target.value)}
          style={{ border: "none", outline: "none", padding: "12px 0", fontSize: 14.5, width: "100%", fontFamily: BODY, color: C.ink, marginLeft: Icon ? 10 : 0, background: "transparent" }} />
      </div>
    </div>
  );
}
function SummaryLine({ icon: Icon, label, sub }) {
  return <div className="flex items-start gap-2.5" style={{ marginBottom: 12 }}><Icon size={16} color={C.primary} style={{ marginTop: 2, flexShrink: 0 }} /><div><div style={{ fontSize: 14, fontWeight: 500 }}>{label}</div>{sub && <div style={{ fontSize: 12.5, color: C.faint }}>{sub}</div>}</div></div>;
}
function NextStep({ n, text, last }) {
  return <div className="flex items-start gap-3" style={{ marginBottom: last ? 0 : 12 }}><div className="rounded-full flex items-center justify-center" style={{ width: 22, height: 22, background: C.primarySoft, color: C.primary, fontSize: 12, fontWeight: 600, flexShrink: 0 }}>{n}</div><span style={{ fontSize: 14, color: C.sub, lineHeight: 1.5 }}>{text}</span></div>;
}

/* ====================== STAFF DASHBOARD ====================== */
function StaffDashboard() {
  const [tab, setTab] = useState("requests");
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [appts, setAppts] = useState(TODAY_APPTS);
  const [toast, setToast] = useState(null);
  function flash(msg) { setToast(msg); setTimeout(() => setToast(null), 2600); }
  function decide(id, decision) { const r = requests.find((x) => x.id === id); setRequests((rs) => rs.filter((x) => x.id !== id));
    flash(decision === "confirmed" ? `Confirmed - ${r.patient} notified` : `Declined - ${r.patient} notified`); }
  function setApptState(id, state) { setAppts((a) => a.map((x) => (x.id === id ? { ...x, state } : x))); }
  const tabs = [
    { id: "requests", label: "Requests", icon: ClipboardList, count: requests.length },
    { id: "today", label: "Today", icon: CalendarDays },
    { id: "availability", label: "Availability", icon: Settings },
  ];
  return (
    <div>
      <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 600 }}>Front desk</h1>
          <p style={{ color: C.sub, fontSize: 14.5 }}>Lansdowne Mall · {requests.length} requests awaiting review</p>
        </div>
        <div className="flex items-center gap-2 rounded-full" style={{ background: "#fff", border: `1px solid ${C.border}`, padding: "8px 14px" }}><Search size={15} color={C.faint} /><span style={{ fontSize: 13.5, color: C.faint }}>Search patients…</span></div>
      </div>
      <div className="flex gap-1 mb-6" style={{ borderBottom: `1px solid ${C.border}` }}>
        {tabs.map((t) => {
          const sel = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className="inline-flex items-center gap-2 transition"
              style={{ padding: "11px 16px", border: "none", background: "none", cursor: "pointer", fontFamily: BODY, fontSize: 14.5, fontWeight: sel ? 600 : 500, color: sel ? C.primary : C.sub, borderBottom: `2px solid ${sel ? C.primary : "transparent"}`, marginBottom: -1 }}>
              <t.icon size={16} /> {t.label}
              {t.count != null && <span className="rounded-full" style={{ background: sel ? C.primary : "#e8e4d8", color: sel ? "#fff" : C.sub, fontSize: 12, fontWeight: 600, padding: "1px 8px" }}>{t.count}</span>}
            </button>
          );
        })}
      </div>

      {tab === "requests" && (
        <div className="flex flex-col gap-3.5">
          {requests.length === 0 && <Card style={{ padding: 40, textAlign: "center" }}><CheckCircle2 size={32} color={C.green} style={{ margin: "0 auto 10px" }} /><div style={{ fontWeight: 600, fontSize: 16 }}>Queue clear</div><div style={{ color: C.sub, fontSize: 14, marginTop: 3 }}>New requests appear here as patients submit them.</div></Card>}
          {requests.map((r) => (
            <Card key={r.id} style={{ padding: 20 }}>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div style={{ minWidth: 230 }}>
                  <div className="flex items-center gap-2.5 mb-1.5"><span style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 600 }}>{r.patient}</span>{r.existing ? <Pill kind="info"><User size={11} /> Existing patient</Pill> : <Pill kind="neutral">New patient</Pill>}</div>
                  <div style={{ fontSize: 13.5, color: C.sub, lineHeight: 1.8 }}>
                    <div className="flex items-center gap-2"><CalendarDays size={14} color={C.primary} /> {r.when} · {r.provider}</div>
                    <div className="flex items-center gap-2"><ClipboardList size={14} color={C.primary} /> {r.service}</div>
                    <div className="flex items-center gap-2"><Phone size={14} color={C.primary} /> {r.phone} · DOB {r.dob}</div>
                  </div>
                </div>
                <div className="rounded-xl" style={{ background: C.bg, padding: "12px 14px", minWidth: 210 }}>
                  <div className="flex items-center gap-1.5" style={{ fontSize: 12, color: C.faint, fontWeight: 600, marginBottom: 5 }}><Shield size={13} /> HEALTH CARD - VERIFY</div>
                  <div style={{ fontSize: 15, fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: 0.5 }}>{r.hc}</div>
                  <div style={{ fontSize: 12.5, color: C.sub, marginTop: 4, fontStyle: "italic" }}>"{r.reason}"</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5" style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
                <Btn size="sm" icon={Check} onClick={() => decide(r.id, "confirmed")}>Confirm</Btn>
                <Btn size="sm" variant="ghost">Request info</Btn>
                <div style={{ flex: 1 }} />
                <Btn size="sm" variant="danger" icon={X} onClick={() => decide(r.id, "declined")}>Decline</Btn>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "today" && (
        <div className="flex flex-col gap-2.5">
          {appts.map((a) => (
            <Card key={a.id} style={{ padding: "16px 20px" }}>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-4">
                  <div style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 600, width: 78, color: C.primary }}>{a.time}</div>
                  <div><div style={{ fontWeight: 600, fontSize: 15 }}>{a.patient}</div><div style={{ fontSize: 13, color: C.sub }}>{a.service} · {a.provider}</div></div>
                </div>
                <div className="flex items-center gap-2">
                  {a.state === "scheduled" && <><Btn size="sm" variant="soft" onClick={() => setApptState(a.id, "arrived")}>Arrived</Btn><Btn size="sm" variant="danger" onClick={() => setApptState(a.id, "no_show")}>No-show</Btn></>}
                  {a.state === "arrived" && <Pill kind="confirmed"><Check size={12} /> Arrived</Pill>}
                  {a.state === "no_show" && <Pill kind="declined"><X size={12} /> No-show</Pill>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "availability" && <AvailabilityEditor flash={flash} />}

      {toast && <div className="rounded-xl flex items-center gap-2" style={{ position: "fixed", bottom: 26, left: "50%", transform: "translateX(-50%)", background: C.ink, color: "#fff", padding: "12px 20px", fontSize: 14, boxShadow: "0 8px 30px rgba(0,0,0,.25)", zIndex: 50 }}><CheckCircle2 size={16} color={C.greenBg} /> {toast}</div>}
    </div>
  );
}

/* ---------- availability editor ---------- */
const TIMES = []; for (let m = 7 * 60; m <= 18 * 60; m += 30) TIMES.push(m);
function fmtTime(m) { let h = Math.floor(m / 60), mm = m % 60; const ap = h >= 12 ? "PM" : "AM"; let h12 = h % 12; if (h12 === 0) h12 = 12; return `${h12}:${String(mm).padStart(2, "0")} ${ap}`; }
const SLOT_LENGTHS = [10, 15, 20, 30, 45, 60];
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function defaultWeek() {
  return WEEK.map((day, i) => ({
    day,
    on: i < 5,
    start: 9 * 60,
    end: i === 2 ? 12 * 60 : 16 * 60,
    slot: i === 2 ? 20 : 30,
  }));
}

function AvailabilityEditor({ flash }) {
  const PROVIDERS = ["Dr. A. Okafor", "Dr. M. Singh"];
  const [prov, setProv] = useState(PROVIDERS[0]);
  const [config, setConfig] = useState({ "Dr. A. Okafor": defaultWeek(), "Dr. M. Singh": defaultWeek() });
  const [exceptions, setExceptions] = useState([{ id: "e1", date: "", reason: "Statutory holiday" }]);

  const week = config[prov];
  function update(i, patch) { setConfig((c) => ({ ...c, [prov]: c[prov].map((d, j) => (j === i ? { ...d, ...patch } : d)) })); }

  const weekly = week.reduce((sum, d) => sum + (d.on && d.end > d.start ? Math.floor((d.end - d.start) / d.slot) : 0), 0);

  function addException() { setExceptions((e) => [...e, { id: "e" + Date.now(), date: "", reason: "" }]); }
  function removeException(id) { setExceptions((e) => e.filter((x) => x.id !== id)); }
  function updateException(id, patch) { setExceptions((e) => e.map((x) => (x.id === id ? { ...x, ...patch } : x))); }

  return (
    <div>
      {/* how-it-works banner */}
      <div className="flex items-start gap-3 rounded-xl mb-5" style={{ background: C.primarySoft, padding: "14px 16px" }}>
        <Settings size={18} color={C.primary} style={{ marginTop: 1, flexShrink: 0 }} />
        <div style={{ fontSize: 13.5, color: C.primary, lineHeight: 1.5 }}>
          <b>Set your weekly hours once.</b> The system automatically turns them into bookable slots that patients can pick from - you never enter individual appointments. Add exceptions below to close specific days.
        </div>
      </div>

      {/* provider switch + live count */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-1 rounded-full" style={{ background: "#efece2", padding: 4 }}>
          {PROVIDERS.map((p) => (
            <button key={p} onClick={() => setProv(p)} className="rounded-full font-medium transition"
              style={{ padding: "7px 14px", fontSize: 13.5, border: "none", cursor: "pointer", fontFamily: BODY, background: prov === p ? "#fff" : "transparent", color: prov === p ? C.primary : C.sub, boxShadow: prov === p ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>{p}</button>
          ))}
        </div>
        <Pill kind="info"><CalendarDays size={12} /> ≈ {weekly} bookable slots / week</Pill>
      </div>

      {/* weekly grid */}
      <Card style={{ overflow: "visible" }}>
        {week.map((row, i) => (
          <div key={row.day} className="flex items-center gap-4 flex-wrap"
            style={{ padding: "12px 18px", borderBottom: i < week.length - 1 ? `1px solid ${C.border}` : "none", background: row.on ? "#fff" : "#faf8f1" }}>
            {/* toggle + day */}
            <button onClick={() => update(i, { on: !row.on })} className="flex items-center gap-3" style={{ width: 140, border: "none", background: "none", cursor: "pointer", padding: 0 }}>
              <div className="rounded-full" style={{ width: 36, height: 21, background: row.on ? C.primary : "#d8d4c6", position: "relative", flexShrink: 0, transition: "background .15s" }}>
                <div className="rounded-full" style={{ width: 17, height: 17, background: "#fff", position: "absolute", top: 2, left: row.on ? 17 : 2, transition: "left .15s", boxShadow: "0 1px 2px rgba(0,0,0,0.2)" }} />
              </div>
              <span style={{ fontWeight: 500, fontSize: 14.5, color: row.on ? C.ink : C.faint, fontFamily: BODY }}>{row.day}</span>
            </button>

            {row.on ? (
              <div className="flex items-center gap-2 flex-wrap" style={{ flex: 1 }}>
                <Select value={row.start} onChange={(v) => update(i, { start: +v, end: Math.max(+v + 30, row.end) })} options={TIMES.map((m) => ({ value: m, label: fmtTime(m) }))} />
                <span style={{ color: C.faint, fontSize: 13 }}>to</span>
                <Select value={row.end} onChange={(v) => update(i, { end: +v })} options={TIMES.filter((m) => m > row.start).map((m) => ({ value: m, label: fmtTime(m) }))} />
                <span style={{ color: C.faint, fontSize: 13, marginLeft: 4 }}>in</span>
                <Select value={row.slot} onChange={(v) => update(i, { slot: +v })} options={SLOT_LENGTHS.map((s) => ({ value: s, label: `${s} min` }))} />
                <span className="rounded-full" style={{ marginLeft: "auto", background: C.primarySoft, color: C.primary, fontSize: 12, padding: "3px 10px", fontWeight: 600 }}>
                  {row.end > row.start ? Math.floor((row.end - row.start) / row.slot) : 0} slots
                </span>
              </div>
            ) : (
              <span style={{ fontSize: 13.5, color: C.faint, flex: 1 }}>Closed - tap the toggle to open this day</span>
            )}
          </div>
        ))}
      </Card>

      {/* exceptions */}
      <div className="flex items-center justify-between mt-7 mb-3">
        <div>
          <div style={{ fontWeight: 600, fontSize: 16 }}>Exceptions</div>
          <div style={{ fontSize: 13.5, color: C.sub }}>Close specific dates (holidays, time off). These override the weekly hours.</div>
        </div>
        <Btn size="sm" variant="ghost" icon={Plus} onClick={addException}>Add date</Btn>
      </div>
      <div className="flex flex-col gap-2.5">
        {exceptions.length === 0 && <div style={{ fontSize: 13.5, color: C.faint, padding: "8px 2px" }}>No exceptions set.</div>}
        {exceptions.map((ex) => (
          <Card key={ex.id} style={{ padding: 14, overflow: "visible" }}>
            <div className="flex items-end gap-3 flex-wrap">
              <div style={{ width: 200 }}><DateField label="Date to close" value={ex.date} onChange={(v) => updateException(ex.id, { date: v })} allowFuture anchorYear={new Date().getFullYear()} /></div>
              <div style={{ flex: 1, minWidth: 180 }}><Field label="Reason" value={ex.reason} onChange={(v) => updateException(ex.id, { reason: v })} placeholder="e.g. Vacation" /></div>
              <button onClick={() => removeException(ex.id)} className="rounded-xl flex items-center justify-center transition" style={{ width: 44, height: 44, border: `1px solid #e6c9c9`, background: "#fff", cursor: "pointer", color: C.red }}><Trash2 size={17} /></button>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ marginTop: 22 }}>
        <Btn icon={Check} onClick={() => flash(`Schedule saved for ${prov}`)}>Save schedule</Btn>
      </div>
    </div>
  );
}

function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      style={{ fontFamily: BODY, fontSize: 13.5, padding: "8px 10px", borderRadius: 9, border: `1.5px solid ${C.border}`, background: "#fff", color: C.ink, cursor: "pointer" }}>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
