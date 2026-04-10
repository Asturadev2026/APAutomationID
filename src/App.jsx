import { useState } from "react";

/* ═══════════════════════════════════════════════════════════════
   ASTONOMIQ AP AUTOMATION + INVOICE DISCOUNTING
   Full SaaS Dashboard — United Rubber Industries (India) Pvt Ltd
   ═══════════════════════════════════════════════════════════════ */

// ── Compact SVG Icons ──
const I = ({ n, s = 16, c = "currentColor" }) => {
  const p = {
    dash: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    inv: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
    usr: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/></>,
    pay: <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
    gst: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
    rpt: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    set: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9"/></>,
    chk: <><polyline points="20 6 9 17 4 12"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    alr: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    srch: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    up: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>,
    dn: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    clk: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    shld: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    wf: <><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/></>,
    rs: <><path d="M6 3h12M6 8h12M6 3v5M14 3c0 5.5-8 5.5-8 13"/></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
    disc: <><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/><polyline points="12 8 16 12 12 16"/></>,
    bank: <><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><line x1="6" y1="10" x2="6" y2="21"/><line x1="10" y1="10" x2="10" y2="21"/><line x1="14" y1="10" x2="14" y2="21"/><line x1="18" y1="10" x2="18" y2="21"/></>,
    treds: <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V4a2 2 0 00-4 0v3"/><circle cx="12" cy="15" r="1.5"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {p[n]}
    </svg>
  );
};

// ── Helpers ──
const fmt = (n) => new Intl.NumberFormat("en-IN").format(n);

const Badge = ({ ch, v = "default" }) => {
  const c = {
    default: "bg-gray-100 text-gray-600",
    ok: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    warn: "bg-amber-50 text-amber-700 border border-amber-200",
    err: "bg-red-50 text-red-700 border border-red-200",
    info: "bg-sky-50 text-sky-700 border border-sky-200",
    msme: "bg-orange-50 text-orange-700 border border-orange-200",
    purple: "bg-violet-50 text-violet-700 border border-violet-200",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${c[v]}`}>
      {ch}
    </span>
  );
};

const SB = ({ s }) => {
  const m = {
    Active: "ok", Matched: "ok", Approved: "ok", Paid: "ok",
    Pending: "warn", "Pending OCR": "warn", "Partial Match": "warn", Unpaid: "warn",
    Exception: "err", Overdue: "err", "GST Mismatch": "err", Held: "err",
    Accepted: "ok", Rejected: "err", Offered: "info", "In Progress": "info",
    Financed: "ok", Bidding: "warn", Uploaded: "info",
  };
  return <Badge ch={s} v={m[s] || "default"} />;
};

// ── Data ──
const VENDORS = [
  { id: 1, code: "VND-RM-001", name: "Lanxess India Pvt Ltd", type: "Synthetic Rubber", cat: "A", gstin: "27AAACL4567M1ZQ", msme: false, msmeType: null, pan: "AAACL4567M", score: 98, out: 1845000, days: 45, disc: true },
  { id: 2, code: "VND-RM-002", name: "Kerala State Rubber Cooperative", type: "Natural Rubber", cat: "A", gstin: "32AABCK7890N1ZR", msme: true, msmeType: "Small", pan: "AABCK7890N", score: 95, out: 2340000, days: 30, disc: true },
  { id: 3, code: "VND-CH-003", name: "Birla Carbon India Pvt Ltd", type: "Carbon Black", cat: "A", gstin: "33AAACB1234P1ZS", msme: false, msmeType: null, pan: "AAACB1234P", score: 100, out: 956000, days: 45, disc: true },
  { id: 4, code: "VND-CH-004", name: "Nocil Limited", type: "Rubber Chemicals", cat: "B", gstin: "27AAACN5678Q1ZT", msme: false, msmeType: null, pan: "AAACN5678Q", score: 88, out: 445000, days: 30, disc: true },
  { id: 5, code: "VND-MT-005", name: "Tata Steel BSL Ltd", type: "Metal Components", cat: "A", gstin: "22AAACT9012R1ZU", msme: false, msmeType: null, pan: "AAACT9012R", score: 100, out: 3200000, days: 60, disc: false },
  { id: 6, code: "VND-PK-006", name: "Supreme Industries Ltd", type: "Packaging", cat: "B", gstin: "27AAACS3456S1ZV", msme: true, msmeType: "Micro", pan: "AAACS3456S", score: 92, out: 178000, days: 30, disc: true },
  { id: 7, code: "VND-AD-007", name: "Henkel Adhesive Tech India", type: "Adhesives & Primers", cat: "A", gstin: "27AAACH7890T1ZW", msme: false, msmeType: null, pan: "AAACH7890T", score: 97, out: 890000, days: 45, disc: true },
  { id: 8, code: "VND-TL-008", name: "Precise Tooling Solutions", type: "Moulds & Dies", cat: "B", gstin: "27AABCP1234U1ZX", msme: true, msmeType: "Small", pan: "AABCP1234U", score: 85, out: 560000, days: 30, disc: true },
];

const INVOICES = [
  { id: "INV-2026-0501", vendor: "Lanxess India", vid: 1, amt: 845000, gst: 152100, tds: 845, net: 996255, date: "2026-04-01", due: "2026-05-16", po: "PO-2026-0201", status: "Matched", appr: "Approved", pay: "Unpaid", src: "Email", msme: false, daysEl: 8, match: 100, chk: { p: 50, f: 0, w: 1 } },
  { id: "INV-2026-0502", vendor: "Kerala Rubber Coop", vid: 2, amt: 1340000, gst: 66800, tds: 1340, net: 1405460, date: "2026-04-02", due: "2026-05-02", po: "PO-2026-0203", status: "Matched", appr: "Approved", pay: "Unpaid", src: "Portal", msme: true, daysEl: 7, match: 100, chk: { p: 50, f: 0, w: 0 } },
  { id: "INV-2026-0503", vendor: "Birla Carbon", vid: 3, amt: 456000, gst: 82080, tds: 456, net: 537624, date: "2026-04-03", due: "2026-05-18", po: "PO-2026-0205", status: "Matched", appr: "Pending", pay: "Unpaid", src: "Email", msme: false, daysEl: 6, match: 98, chk: { p: 48, f: 0, w: 2 } },
  { id: "INV-2026-0504", vendor: "Nocil Limited", vid: 4, amt: 245000, gst: 44100, tds: 245, net: 288855, date: "2026-03-28", due: "2026-04-27", po: "PO-2026-0198", status: "Matched", appr: "Approved", pay: "Paid", src: "WhatsApp", msme: false, daysEl: 12, match: 100, chk: { p: 50, f: 0, w: 0 } },
  { id: "INV-2026-0505", vendor: "Tata Steel BSL", vid: 5, amt: 1600000, gst: 288000, tds: 1600, net: 1886400, date: "2026-04-05", due: "2026-06-04", po: "PO-2026-0210", status: "Partial Match", appr: "Exception", pay: "Unpaid", src: "Hard Copy", msme: false, daysEl: 4, match: 72, chk: { p: 42, f: 3, w: 5 } },
  { id: "INV-2026-0506", vendor: "Supreme Industries", vid: 6, amt: 78000, gst: 14040, tds: 78, net: 91962, date: "2026-03-20", due: "2026-04-19", po: "PO-2026-0195", status: "Matched", appr: "Approved", pay: "Unpaid", src: "Email", msme: true, daysEl: 20, match: 100, chk: { p: 50, f: 0, w: 1 } },
  { id: "INV-2026-0507", vendor: "Henkel Adhesive", vid: 7, amt: 390000, gst: 70200, tds: 39000, net: 421200, date: "2026-04-06", due: "2026-05-21", po: "PO-2026-0212", status: "Pending OCR", appr: "Pending", pay: "Unpaid", src: "Email", msme: false, daysEl: 3, match: 0, chk: { p: 0, f: 0, w: 0 } },
  { id: "INV-2026-0508", vendor: "Precise Tooling", vid: 8, amt: 260000, gst: 46800, tds: 260, net: 306540, date: "2026-04-01", due: "2026-05-01", po: "PO-2026-0200", status: "Matched", appr: "Approved", pay: "Unpaid", src: "Portal", msme: true, daysEl: 8, match: 100, chk: { p: 49, f: 0, w: 1 } },
];

const DISC_OFFERS_INIT = [
  { id: "DO-001", invId: "INV-2026-0501", vendor: "Lanxess India", vid: 1, invAmt: 996255, origDue: "2026-05-16", daysLeft: 37, offered: true, status: "Offered", acceptedTier: null, discPct: null, discAmt: null, netPay: null, payDate: null },
  { id: "DO-002", invId: "INV-2026-0502", vendor: "Kerala Rubber Coop", vid: 2, invAmt: 1405460, origDue: "2026-05-02", daysLeft: 23, offered: true, status: "Accepted", acceptedTier: "T+5", discPct: 2.0, discAmt: 28109, netPay: 1377351, payDate: "2026-04-14" },
  { id: "DO-003", invId: "INV-2026-0503", vendor: "Birla Carbon", vid: 3, invAmt: 537624, origDue: "2026-05-18", daysLeft: 39, offered: true, status: "Offered", acceptedTier: null, discPct: null, discAmt: null, netPay: null, payDate: null },
  { id: "DO-004", invId: "INV-2026-0506", vendor: "Supreme Industries", vid: 6, invAmt: 91962, origDue: "2026-04-19", daysLeft: 10, offered: true, status: "Accepted", acceptedTier: "T+3", discPct: 4.0, discAmt: 3678, netPay: 88284, payDate: "2026-04-12" },
  { id: "DO-005", invId: "INV-2026-0508", vendor: "Precise Tooling", vid: 8, invAmt: 306540, origDue: "2026-05-01", daysLeft: 22, offered: true, status: "Rejected", acceptedTier: null, discPct: null, discAmt: null, netPay: null, payDate: null },
  { id: "DO-006", invId: "INV-2026-0507", vendor: "Henkel Adhesive", vid: 7, invAmt: 421200, origDue: "2026-05-21", daysLeft: 42, offered: false, status: "Not Offered", acceptedTier: null, discPct: null, discAmt: null, netPay: null, payDate: null },
];

const TIERS = [
  { name: "T+1", days: 1, pct: 5.0, apr: "~30%", color: "bg-red-500" },
  { name: "T+3", days: 3, pct: 4.0, apr: "~24%", color: "bg-orange-500" },
  { name: "T+4", days: 4, pct: 3.0, apr: "~20%", color: "bg-amber-500" },
  { name: "T+5", days: 5, pct: 2.0, apr: "~16%", color: "bg-teal-500" },
  { name: "T+7", days: 7, pct: 1.0, apr: "~10%", color: "bg-sky-500" },
];

const GST_RECON = [
  { gstin: "27AAACL4567M1ZQ", vendor: "Lanxess India", books: 152100, gstr2b: 152100, var: 0, st: "Matched", itc: true },
  { gstin: "32AABCK7890N1ZR", vendor: "Kerala Rubber Coop", books: 66800, gstr2b: 66800, var: 0, st: "Matched", itc: true },
  { gstin: "33AAACB1234P1ZS", vendor: "Birla Carbon", books: 82080, gstr2b: 0, var: 82080, st: "Not in 2B", itc: false },
  { gstin: "27AAACN5678Q1ZT", vendor: "Nocil Limited", books: 44100, gstr2b: 44100, var: 0, st: "Matched", itc: true },
  { gstin: "22AAACT9012R1ZU", vendor: "Tata Steel BSL", books: 288000, gstr2b: 285400, var: 2600, st: "Mismatch", itc: false },
  { gstin: "27AAACS3456S1ZV", vendor: "Supreme Industries", books: 14040, gstr2b: 14040, var: 0, st: "Matched", itc: true },
  { gstin: "27AAACH7890T1ZW", vendor: "Henkel Adhesive", books: 70200, gstr2b: 70200, var: 0, st: "Matched", itc: true },
  { gstin: "27AABCP1234U1ZX", vendor: "Precise Tooling", books: 46800, gstr2b: 0, var: 46800, st: "Not in 2B", itc: false },
];

// ── Shared Components ──
const Stat = ({ l, v, sub, ic, accent }) => (
  <div className={`rounded-lg border p-3.5 ${accent ? "bg-teal-600 text-white border-teal-600" : "bg-white border-gray-200"}`}>
    <div className="flex items-center justify-between mb-1">
      <span className={`text-[10px] font-medium uppercase tracking-wider ${accent ? "text-teal-100" : "text-gray-400"}`}>{l}</span>
      {ic && <span className={accent ? "text-teal-200" : "text-gray-300"}><I n={ic} s={14} /></span>}
    </div>
    <div className={`text-xl font-bold ${accent ? "" : "text-gray-900"}`}>{v}</div>
    {sub && <div className={`text-[11px] mt-0.5 ${accent ? "text-teal-100" : "text-gray-400"}`}>{sub}</div>}
  </div>
);

const Tabs = ({ tabs, a, set }) => (
  <div className="flex gap-0.5 border-b border-gray-200 mb-3">
    {tabs.map((t) => (
      <button key={t.id} onClick={() => set(t.id)}
        className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors ${a === t.id ? "border-teal-600 text-teal-700" : "border-transparent text-gray-400 hover:text-gray-600"}`}>
        {t.label}
        {t.ct !== undefined && (
          <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] ${a === t.id ? "bg-teal-50 text-teal-700" : "bg-gray-100"}`}>{t.ct}</span>
        )}
      </button>
    ))}
  </div>
);

const Modal = ({ open, close, title, ch, wide }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={close}>
      <div className={`bg-white rounded-xl shadow-2xl ${wide ? "w-[920px]" : "w-[600px]"} max-h-[85vh] overflow-auto`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          <button onClick={close} className="text-gray-400 hover:text-gray-600"><I n="x" s={18} /></button>
        </div>
        <div className="px-5 py-4">{ch}</div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════
export default function App() {
  const [pg, setPg] = useState("dashboard");
  const [sb, setSb] = useState(true);
  const [modal, setModal] = useState(null);
  const [modalData, setMD] = useState(null);
  const [toast, setToast] = useState(null);
  const [invTab, setInvTab] = useState("all");
  const [payTab, setPayTab] = useState("pending");
  const [gstTab, setGstTab] = useState("recon");
  const [discTab, setDiscTab] = useState("overview");
  const [discOffers, setDiscOffers] = useState(DISC_OFFERS_INIT);
  const [searchTerm, setST] = useState("");

  const show = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const nav = [
    { id: "dashboard", l: "Dashboard", ic: "dash" },
    { id: "invoices", l: "Invoices", ic: "inv" },
    { id: "vendors", l: "Vendors", ic: "usr" },
    { id: "matching", l: "3-Way Match", ic: "wf" },
    { id: "approvals", l: "Approvals", ic: "chk" },
    { id: "payments", l: "Payments", ic: "pay" },
    { id: "discounting", l: "Invoice Discounting", ic: "disc" },
    { id: "gst", l: "GST & Compliance", ic: "gst" },
    { id: "tds", l: "TDS Register", ic: "rs" },
    { id: "reports", l: "Reports", ic: "rpt" },
    { id: "settings", l: "Settings", ic: "set" },
  ];

  const filtInv = INVOICES.filter((i) => {
    if (invTab === "pending") return i.appr === "Pending";
    if (invTab === "exception") return i.appr === "Exception";
    if (invTab === "paid") return i.pay === "Paid";
    return true;
  }).filter(
    (i) =>
      !searchTerm ||
      i.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const msmeInv = INVOICES.filter((i) => i.msme && i.pay !== "Paid");

  const acceptDiscount = (offerId, tier) => {
    setDiscOffers((prev) =>
      prev.map((o) => {
        if (o.id !== offerId) return o;
        const discAmt = Math.round(o.invAmt * (tier.pct / 100));
        const payD = new Date();
        payD.setDate(payD.getDate() + tier.days);
        return { ...o, status: "Accepted", acceptedTier: tier.name, discPct: tier.pct, discAmt, netPay: o.invAmt - discAmt, payDate: payD.toISOString().split("T")[0] };
      })
    );
    show(`Discount accepted at ${tier.pct}% (${tier.name}). Payment scheduled.`);
    setModal(null);
  };

  // ── Sidebar ──
  const Sidebar = () => (
    <div className={`${sb ? "w-52" : "w-14"} bg-white border-r border-gray-200 flex flex-col transition-all duration-200 shrink-0`}>
      <div className="h-12 flex items-center px-3 border-b border-gray-100 gap-2">
        <div className="w-6 h-6 rounded bg-teal-600 flex items-center justify-center shrink-0">
          <span className="text-white text-[10px] font-bold">A</span>
        </div>
        {sb && (
          <div>
            <div className="text-xs font-bold text-gray-900 leading-tight">AstonomiQ</div>
            <div className="text-[9px] text-gray-400">AP Automation</div>
          </div>
        )}
      </div>
      <nav className="flex-1 py-1.5 px-1.5 space-y-0.5 overflow-y-auto">
        {nav.map((n) => (
          <button key={n.id} onClick={() => setPg(n.id)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs transition-colors ${pg === n.id ? "bg-teal-50 text-teal-700 font-medium" : "text-gray-500 hover:bg-gray-50"}`}>
            <I n={n.ic} s={15} c={pg === n.id ? "#0d9488" : "#9ca3af"} />
            {sb && <span>{n.l}</span>}
          </button>
        ))}
      </nav>
      <div className="p-2 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-[10px] font-bold shrink-0">SK</div>
          {sb && (
            <div>
              <div className="text-[11px] font-medium text-gray-900">Surjeet Kumar</div>
              <div className="text-[9px] text-gray-400">Finance Admin</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // ── Header ──
  const Header = () => (
    <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        <button onClick={() => setSb(!sb)} className="text-gray-400 hover:text-gray-600">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div>
          <h1 className="text-sm font-semibold text-gray-900">{nav.find((n) => n.id === pg)?.l}</h1>
          <p className="text-[10px] text-gray-400">United Rubber Industries (India) Pvt Ltd | Mumbai, Maharashtra</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <input placeholder="Search..." className="w-52 h-8 pl-8 pr-3 rounded-md border border-gray-200 text-xs bg-gray-50 focus:outline-none focus:ring-1 focus:ring-teal-500"
            value={searchTerm} onChange={(e) => setST(e.target.value)} />
          <span className="absolute left-2.5 top-2"><I n="srch" s={13} c="#9ca3af" /></span>
        </div>
        <button className="relative text-gray-400 hover:text-gray-600" onClick={() => show("3 MSME deadline alerts", "warn")}>
          <I n="bell" s={18} />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 text-white text-[8px] rounded-full flex items-center justify-center">3</span>
        </button>
        <Badge ch="FY 2026-27" v="info" />
      </div>
    </div>
  );

  // ═══ DASHBOARD ═══
  const Dashboard = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-3">
        <Stat l="Invoices This Month" v="84" sub="Rs 1.42 Cr value" ic="inv" />
        <Stat l="Auto-Match Rate" v="91%" sub="76 of 84 matched" ic="chk" />
        <Stat l="Pending Approvals" v="8" sub="Rs 28.4L" ic="clk" />
        <Stat l="Discount Earned (YTD)" v="Rs 4.8L" sub="Treasury-funded program" ic="disc" />
        <Stat l="MSME Alerts" v={String(msmeInv.length)} sub="45-day deadline" ic="shld" accent />
      </div>
      {/* MSME Tracker */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-gray-900">MSME 45-Day Tracker (Sec 43B(h))</h3>
          <Badge ch="MSME Act" v="msme" />
        </div>
        {msmeInv.map((inv) => {
          const pct = (inv.daysEl / 45) * 100;
          const col = pct < 66 ? "bg-emerald-500" : pct < 88 ? "bg-amber-500" : "bg-red-500";
          return (
            <div key={inv.id} className="flex items-center gap-3 mb-2">
              <div className="w-32 text-[11px] text-gray-600 truncate">{inv.vendor}</div>
              <div className="w-24 text-[11px] text-gray-400">{inv.id}</div>
              <div className="flex-1 bg-gray-100 rounded-full h-4 relative overflow-hidden">
                <div className={`h-full rounded-full ${col}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-gray-700">{inv.daysEl}/45d</span>
              </div>
              <div className="w-20 text-[11px] text-right font-medium">Rs {fmt(inv.amt)}</div>
              <button onClick={() => { setMD(inv); setModal("invDetail"); }} className="text-teal-600 text-[10px] hover:underline">View</button>
            </div>
          );
        })}
      </div>
      {/* AP Aging + Discount Performance */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="text-xs font-semibold text-gray-900 mb-3">AP Aging Summary</h3>
          {[
            { b: "0-30 Days", a: 2243000, c: 22, cl: "bg-emerald-500" },
            { b: "30-60 Days", a: 1456000, c: 12, cl: "bg-sky-500" },
            { b: "60-90 Days", a: 896000, c: 5, cl: "bg-amber-500" },
            { b: "90+ Days", a: 340000, c: 3, cl: "bg-red-500" },
          ].map((r) => (
            <div key={r.b} className="flex items-center gap-2 mb-2">
              <div className="w-20 text-[11px] text-gray-500">{r.b}</div>
              <div className="flex-1 bg-gray-100 rounded h-5 relative overflow-hidden">
                <div className={`h-full ${r.cl} rounded`} style={{ width: `${(r.a / 2243000) * 100}%` }} />
              </div>
              <div className="w-20 text-[11px] text-right font-medium">Rs {fmt(r.a)}</div>
              <div className="w-10 text-[10px] text-right text-gray-400">{r.c} inv</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="text-xs font-semibold text-gray-900 mb-3">Invoice Discounting Performance</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-teal-50 rounded-lg p-3 text-center"><div className="text-lg font-bold text-teal-700">Rs 4.8L</div><div className="text-[10px] text-teal-600">Discount earned YTD</div></div>
            <div className="bg-teal-50 rounded-lg p-3 text-center"><div className="text-lg font-bold text-teal-700">18.2%</div><div className="text-[10px] text-teal-600">Annualized return</div></div>
            <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-lg font-bold text-gray-900">42%</div><div className="text-[10px] text-gray-500">Vendor participation</div></div>
            <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-lg font-bold text-gray-900">Rs 2.6 Cr</div><div className="text-[10px] text-gray-500">Treasury deployed</div></div>
          </div>
        </div>
      </div>
    </div>
  );

  // ═══ INVOICES ═══
  const Invoices = () => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Tabs
          tabs={[
            { id: "all", label: "All Invoices", ct: INVOICES.length },
            { id: "pending", label: "Pending", ct: INVOICES.filter((i) => i.appr === "Pending").length },
            { id: "exception", label: "Exceptions", ct: INVOICES.filter((i) => i.appr === "Exception").length },
            { id: "paid", label: "Paid", ct: INVOICES.filter((i) => i.pay === "Paid").length },
          ]}
          a={invTab} set={setInvTab}
        />
        <button onClick={() => setModal("upload")} className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 text-white rounded-md text-xs font-medium hover:bg-teal-700">
          <I n="up" s={14} c="white" /> Upload Invoice
        </button>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b">
              {["Invoice #", "Vendor", "Amount", "GST", "TDS", "Net", "Source", "Match", "Approval", "Payment", ""].map((h) => (
                <th key={h} className="px-3 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtInv.map((inv) => (
              <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer" onClick={() => { setMD(inv); setModal("invDetail"); }}>
                <td className="px-3 py-2 font-medium text-teal-700">{inv.id}</td>
                <td className="px-3 py-2"><div>{inv.vendor}</div>{inv.msme && <Badge ch="MSME" v="msme" />}</td>
                <td className="px-3 py-2 font-medium">Rs {fmt(inv.amt)}</td>
                <td className="px-3 py-2 text-gray-400">Rs {fmt(inv.gst)}</td>
                <td className="px-3 py-2 text-gray-400">Rs {fmt(inv.tds)}</td>
                <td className="px-3 py-2 font-semibold">Rs {fmt(inv.net)}</td>
                <td className="px-3 py-2"><Badge ch={inv.src} /></td>
                <td className="px-3 py-2"><SB s={inv.status} /></td>
                <td className="px-3 py-2"><SB s={inv.appr} /></td>
                <td className="px-3 py-2"><SB s={inv.pay} /></td>
                <td className="px-3 py-2"><button className="text-gray-300 hover:text-teal-600"><I n="eye" s={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ═══ VENDORS ═══
  const Vendors = () => (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-gray-700">{VENDORS.length} Active Vendors</h3>
        <button onClick={() => setModal("addVendor")} className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 text-white rounded-md text-xs font-medium hover:bg-teal-700">
          <I n="plus" s={14} c="white" /> Onboard Vendor
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {VENDORS.map((v) => (
          <div key={v.id} className="bg-white rounded-lg border border-gray-200 p-3.5 hover:shadow-sm transition cursor-pointer" onClick={() => { setMD(v); setModal("vendorDetail"); }}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="text-sm font-semibold text-gray-900">{v.name}</div>
                <div className="text-[10px] text-gray-400">{v.code} | {v.type}</div>
              </div>
              <div className="flex gap-1">
                <Badge ch={`Cat ${v.cat}`} v={v.cat === "A" ? "ok" : "warn"} />
                {v.msme && <Badge ch={`MSME ${v.msmeType}`} v="msme" />}
                {v.disc && <Badge ch="Disc. Eligible" v="purple" />}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 text-[10px]">
              <div><span className="text-gray-400">GSTIN</span><div className="font-mono text-gray-600 mt-0.5">{v.gstin.slice(0, 10)}...</div></div>
              <div><span className="text-gray-400">PAN</span><div className="font-mono text-gray-600 mt-0.5">{v.pan}</div></div>
              <div><span className="text-gray-400">GST Score</span><div className={`font-bold mt-0.5 ${v.score >= 95 ? "text-emerald-600" : v.score >= 80 ? "text-amber-600" : "text-red-600"}`}>{v.score}%</div></div>
              <div><span className="text-gray-400">Outstanding</span><div className="font-medium text-gray-700 mt-0.5">Rs {fmt(v.out)}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ═══ 3-WAY MATCH ═══
  const Matching = () => (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-3">
        <Stat l="Matched" v="76" sub="This month" ic="chk" />
        <Stat l="Match Rate" v="91%" ic="wf" />
        <Stat l="Exceptions" v="5" ic="alr" />
        <Stat l="Avg Time" v="3.8s" ic="clk" />
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b">
              {["Invoice #", "Vendor", "PO #", "Inv Amt", "PO Amt", "Match %", "Price Var", "Result", "Checks"].map((h) => (
                <th key={h} className="px-3 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INVOICES.map((inv) => (
              <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-3 py-2 font-medium text-teal-700">{inv.id}</td>
                <td className="px-3 py-2">{inv.vendor}</td>
                <td className="px-3 py-2 text-gray-400">{inv.po}</td>
                <td className="px-3 py-2">Rs {fmt(inv.amt)}</td>
                <td className="px-3 py-2">Rs {fmt(Math.round(inv.amt * (inv.match / 100)))}</td>
                <td className="px-3 py-2"><span className={`font-bold ${inv.match >= 95 ? "text-emerald-600" : inv.match >= 70 ? "text-amber-600" : "text-red-600"}`}>{inv.match}%</span></td>
                <td className="px-3 py-2">{inv.match >= 95 ? "0%" : inv.match >= 70 ? "2.1%" : "-"}</td>
                <td className="px-3 py-2"><SB s={inv.status} /></td>
                <td className="px-3 py-2">
                  <span className="text-emerald-600 font-medium">{inv.chk.p}P</span>
                  {inv.chk.f > 0 && <span className="text-red-500 ml-1">{inv.chk.f}F</span>}
                  {inv.chk.w > 0 && <span className="text-amber-500 ml-1">{inv.chk.w}W</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ═══ APPROVALS ═══
  const Approvals = () => {
    const pending = INVOICES.filter((i) => i.appr === "Pending" || i.appr === "Exception");
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-3">
          <Stat l="Pending My Approval" v={String(pending.length)} ic="clk" />
          <Stat l="Approved Today" v="4" ic="chk" />
          <Stat l="Avg Time" v="3.6 hrs" ic="wf" />
        </div>
        <div className="bg-white rounded-lg border border-gray-200">
          {pending.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${inv.appr === "Exception" ? "bg-red-50" : "bg-amber-50"}`}>
                  <I n={inv.appr === "Exception" ? "alr" : "clk"} s={16} c={inv.appr === "Exception" ? "#dc2626" : "#d97706"} />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-900">{inv.vendor} — {inv.id}</div>
                  <div className="text-[10px] text-gray-400">PO: {inv.po} | {inv.src} | {inv.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-bold text-gray-900">Rs {fmt(inv.net)}</div>
                  <div className="text-[10px] text-gray-400">Net payable</div>
                </div>
                <button onClick={() => show(`${inv.id} approved`)} className="px-2.5 py-1 bg-emerald-600 text-white text-[11px] rounded-md hover:bg-emerald-700 font-medium">Approve</button>
                <button onClick={() => show(`${inv.id} rejected`, "err")} className="px-2.5 py-1 bg-white text-red-600 text-[11px] rounded-md border border-red-200 hover:bg-red-50 font-medium">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ═══ PAYMENTS ═══
  const Payments = () => (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-3">
        <Stat l="Due This Week" v="Rs 18.4L" ic="rs" />
        <Stat l="MSME Priority" v="3" ic="shld" />
        <Stat l="GST Held" v="Rs 1.3L" ic="alr" />
        <Stat l="TDS (April)" v="Rs 42.5K" ic="rs" />
        <Stat l="Paid (April)" v="Rs 52.1L" ic="chk" accent />
      </div>
      <Tabs tabs={[{ id: "pending", label: "Ready to Pay", ct: 4 }, { id: "batches", label: "Payment Batches", ct: 2 }, { id: "history", label: "History" }]} a={payTab} set={setPayTab} />
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-3 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xs font-semibold text-gray-900">Payment Queue</h3>
          <button onClick={() => show("Payment batch created")} className="px-3 py-1.5 bg-teal-600 text-white rounded-md text-xs font-medium hover:bg-teal-700">Create Batch</button>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b">
              {["", "Invoice", "Vendor", "Gross", "TDS Sec", "TDS", "GST Held", "Net Pay", "Due", "MSME"].map((h) => (
                <th key={h} className="px-2.5 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INVOICES.filter((i) => i.appr === "Approved" && i.pay === "Unpaid").map((inv) => {
              const sec = inv.vid === 7 ? "194J" : inv.vid === 4 ? "194C" : "194Q";
              return (
                <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-2.5 py-2"><input type="checkbox" defaultChecked className="rounded border-gray-300 text-teal-600" /></td>
                  <td className="px-2.5 py-2 font-medium text-teal-700">{inv.id}</td>
                  <td className="px-2.5 py-2">{inv.vendor}</td>
                  <td className="px-2.5 py-2">Rs {fmt(inv.amt + inv.gst)}</td>
                  <td className="px-2.5 py-2"><Badge ch={sec} v="purple" /></td>
                  <td className="px-2.5 py-2 text-red-600">-Rs {fmt(inv.tds)}</td>
                  <td className="px-2.5 py-2">{inv.pay === "Held" ? <span className="text-red-500">Rs {fmt(inv.gst)}</span> : <span className="text-gray-300">-</span>}</td>
                  <td className="px-2.5 py-2 font-bold">Rs {fmt(inv.net)}</td>
                  <td className="px-2.5 py-2 text-gray-400">{inv.due}</td>
                  <td className="px-2.5 py-2">{inv.msme ? <Badge ch={`${inv.daysEl}d/45d`} v="msme" /> : <span className="text-gray-200">-</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ═══ INVOICE DISCOUNTING ═══
  const Discounting = () => {
    const accepted = discOffers.filter((o) => o.status === "Accepted");
    const totalDisc = accepted.reduce((s, o) => s + (o.discAmt || 0), 0);
    const totalDeployed = accepted.reduce((s, o) => s + (o.netPay || 0), 0);

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-5 gap-3">
          <Stat l="Treasury Deployed" v={`Rs ${fmt(totalDeployed)}`} sub="Self-funded early payments" ic="bank" />
          <Stat l="Discount Earned" v={`Rs ${fmt(totalDisc)}`} sub="Cash discount (Other Income)" ic="disc" />
          <Stat l="Annualized Return" v="18.2%" sub="vs 6.5% liquid fund yield" ic="rpt" />
          <Stat l="Vendor Participation" v="42%" sub="5 of 8 eligible vendors" ic="usr" />
          <Stat l="TReDS Invoices" v="3" sub="MSME vendors via M1xchange" ic="treds" accent />
        </div>

        <Tabs tabs={[
          { id: "overview", label: "Program Overview" },
          { id: "offers", label: "Discount Offers", ct: discOffers.length },
          { id: "accepted", label: "Accepted", ct: accepted.length },
          { id: "vendor-flow", label: "Vendor Participation" },
          { id: "treasury", label: "Treasury / Bank Config" },
          { id: "treds", label: "TReDS Tracking" },
        ]} a={discTab} set={setDiscTab} />

        {discTab === "overview" && (
          <div className="space-y-3">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-xs font-semibold text-gray-900 mb-3">Discount Slab Configuration (Active)</h3>
              <div className="grid grid-cols-5 gap-2">
                {TIERS.map((t) => (
                  <div key={t.name} className="border border-gray-200 rounded-lg p-3 text-center hover:border-teal-300 transition">
                    <div className={`w-10 h-10 ${t.color} rounded-full mx-auto flex items-center justify-center text-white text-xs font-bold mb-2`}>{t.name}</div>
                    <div className="text-lg font-bold text-gray-900">{t.pct}%</div>
                    <div className="text-[10px] text-gray-400">flat discount</div>
                    <div className="text-[10px] text-teal-600 font-medium mt-1">{t.apr} annualized</div>
                    <div className="text-[10px] text-gray-400">Pay in {t.days} day{t.days > 1 ? "s" : ""}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-xs font-semibold text-gray-900 mb-3">Treasury Arbitrage Calculator</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { title: "Funding Source: Treasury", rows: [["Liquid fund yield", "6.5% p.a."], ["Avg discount earned", "18.2% p.a."], ["Net arbitrage", "+11.7% p.a."]], accent: false },
                  { title: "Funding Source: Bank CC/OD", rows: [["CC/OD interest rate", "10.25% p.a."], ["Avg discount earned", "18.2% p.a."], ["Net arbitrage", "+7.95% p.a."]], accent: false },
                  { title: "Annual Impact (Est.)", rows: [["Eligible vendor spend", "Rs 18.4 Cr"], ["Participation rate", "42%"], ["Avg discount captured", "2.1%"], ["Annual EBITDA gain", "Rs 16.2L"]], accent: true },
                ].map((box) => (
                  <div key={box.title} className={`${box.accent ? "bg-teal-50" : "bg-gray-50"} rounded-lg p-3`}>
                    <div className={`text-[10px] ${box.accent ? "text-teal-600" : "text-gray-400"} uppercase tracking-wider mb-2`}>{box.title}</div>
                    <div className="space-y-1.5 text-xs">
                      {box.rows.map(([l, v], i) => (
                        <div key={l} className={`flex justify-between ${i === box.rows.length - 1 ? "border-t pt-1.5" : ""}`}>
                          <span className="text-gray-500">{l}</span>
                          <span className={`font-medium ${i === box.rows.length - 1 ? "text-emerald-600 font-bold" : ""}`}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
              <strong>Accounting Treatment:</strong> Cash discounts earned are recorded as "Cash Discount Received" under Other Income (or netted against Purchases per Ind AS 2). Post-supply discounts via financial credit note: no ITC reversal required per CBIC Circular 253/10/2025. No GST on the discount amount.
            </div>
          </div>
        )}

        {discTab === "offers" && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-3 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xs font-semibold text-gray-900">All Discount Offers</h3>
              <button onClick={() => { setDiscOffers((prev) => prev.map((o) => o.status === "Not Offered" ? { ...o, status: "Offered", offered: true } : o)); show("Offers sent to all eligible vendors via WhatsApp + Email"); }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 text-white rounded-md text-xs font-medium hover:bg-teal-700">
                <I n="send" s={13} c="white" /> Send Offers to All
              </button>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 border-b">
                  {["Offer ID", "Invoice", "Vendor", "Invoice Amt", "Due Date", "Days Left", "Status", "Accepted Tier", "Discount", "Net Pay", "Pay Date", "Action"].map((h) => (
                    <th key={h} className="px-2.5 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {discOffers.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-2.5 py-2 text-teal-700 font-medium">{o.id}</td>
                    <td className="px-2.5 py-2 text-gray-600">{o.invId}</td>
                    <td className="px-2.5 py-2">{o.vendor}</td>
                    <td className="px-2.5 py-2 font-medium">Rs {fmt(o.invAmt)}</td>
                    <td className="px-2.5 py-2 text-gray-400">{o.origDue}</td>
                    <td className="px-2.5 py-2"><Badge ch={`${o.daysLeft}d`} v={o.daysLeft < 15 ? "warn" : "default"} /></td>
                    <td className="px-2.5 py-2"><SB s={o.status} /></td>
                    <td className="px-2.5 py-2">{o.acceptedTier ? <Badge ch={o.acceptedTier} v="ok" /> : <span className="text-gray-300">-</span>}</td>
                    <td className="px-2.5 py-2">{o.discAmt ? <span className="text-emerald-600 font-medium">Rs {fmt(o.discAmt)} ({o.discPct}%)</span> : <span className="text-gray-300">-</span>}</td>
                    <td className="px-2.5 py-2 font-medium">{o.netPay ? `Rs ${fmt(o.netPay)}` : "-"}</td>
                    <td className="px-2.5 py-2 text-gray-400">{o.payDate || "-"}</td>
                    <td className="px-2.5 py-2">
                      {o.status === "Offered" && <button onClick={() => { setMD(o); setModal("acceptDisc"); }} className="text-teal-600 text-[10px] font-medium hover:underline">Simulate Accept</button>}
                      {o.status === "Not Offered" && <button onClick={() => { setDiscOffers((prev) => prev.map((x) => x.id === o.id ? { ...x, status: "Offered", offered: true } : x)); show(`Offer sent to ${o.vendor}`); }} className="text-teal-600 text-[10px] font-medium hover:underline">Send Offer</button>}
                      {o.status === "Accepted" && <button onClick={() => show(`Payment advice downloaded for ${o.vendor}`)} className="text-teal-600 text-[10px] font-medium hover:underline">Download Advice</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {discTab === "accepted" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <Stat l="Total Accepted" v={String(accepted.length)} ic="chk" />
              <Stat l="Total Discount" v={`Rs ${fmt(totalDisc)}`} ic="disc" />
              <Stat l="Avg Discount %" v={accepted.length ? `${(accepted.reduce((s, o) => s + o.discPct, 0) / accepted.length).toFixed(1)}%` : "-"} ic="rpt" />
            </div>
            <div className="bg-white rounded-lg border border-gray-200">
              {accepted.map((o) => (
                <div key={o.id} className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
                  <div>
                    <div className="text-xs font-medium text-gray-900">{o.vendor} — {o.invId}</div>
                    <div className="text-[10px] text-gray-400">Accepted at {o.acceptedTier} ({o.discPct}%) | Payment: {o.payDate}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-xs text-gray-400 line-through">Rs {fmt(o.invAmt)}</div>
                      <div className="text-sm font-bold text-emerald-600">Rs {fmt(o.netPay)}</div>
                    </div>
                    <Badge ch={`Saved Rs ${fmt(o.discAmt)}`} v="ok" />
                    <button onClick={() => { const blob = new Blob([`Payment Advice\n${o.vendor}\nInvoice: ${o.invId}\nOriginal: Rs ${fmt(o.invAmt)}\nDiscount: Rs ${fmt(o.discAmt)} (${o.discPct}%)\nNet Payment: Rs ${fmt(o.netPay)}\nPayment Date: ${o.payDate}\nTier: ${o.acceptedTier}`], { type: "text/plain" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `Payment_Advice_${o.invId}.txt`; a.click(); URL.revokeObjectURL(url); show("Payment advice downloaded"); }} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-[10px] rounded hover:bg-gray-200 flex items-center gap-1"><I n="dn" s={12} />Download</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {discTab === "vendor-flow" && (
          <div className="space-y-3">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-xs font-semibold text-gray-900 mb-3">Vendor Participation Workflow</h3>
              <div className="flex items-start gap-2 mb-4">
                {[
                  { s: "1", t: "Offer Created", d: "System generates discount offers for approved invoices based on slab config" },
                  { s: "2", t: "Vendor Notified", d: "WhatsApp + Email + Portal notification sent with sliding scale options" },
                  { s: "3", t: "Vendor Accepts/Rejects", d: "Vendor picks preferred tier (T+1 to T+7) or rejects. One-click via WhatsApp" },
                  { s: "4", t: "Discount Applied", d: "Discount deducted, payment date set, credit note generated" },
                  { s: "5", t: "Payment Executed", d: "Treasury/bank pays discounted amount. UTR recorded. Advice sent." },
                ].map((st, i) => (
                  <div key={st.s} className="flex-1 text-center">
                    <div className="w-8 h-8 rounded-full bg-teal-600 text-white mx-auto flex items-center justify-center text-xs font-bold mb-1.5">{st.s}</div>
                    <div className="text-[11px] font-semibold text-gray-800">{st.t}</div>
                    <div className="text-[9px] text-gray-400 mt-0.5 leading-tight">{st.d}</div>
                    {i < 4 && <div className="text-gray-300 mt-1">→</div>}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    {["Vendor", "Type", "MSME", "Eligible Spend", "Offers Sent", "Accepted", "Avg Disc %", "Channel Pref", "Status"].map((h) => (
                      <th key={h} className="px-3 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {VENDORS.filter((v) => v.disc).map((v) => {
                    const offers = discOffers.filter((o) => o.vid === v.id);
                    const acc = offers.filter((o) => o.status === "Accepted");
                    return (
                      <tr key={v.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-3 py-2 font-medium">{v.name}</td>
                        <td className="px-3 py-2 text-gray-400">{v.type}</td>
                        <td className="px-3 py-2">{v.msme ? <Badge ch="Yes" v="msme" /> : <span className="text-gray-300">No</span>}</td>
                        <td className="px-3 py-2">Rs {fmt(v.out)}</td>
                        <td className="px-3 py-2">{offers.filter((o) => o.offered).length}</td>
                        <td className="px-3 py-2 font-medium text-emerald-600">{acc.length}</td>
                        <td className="px-3 py-2">{acc.length ? `${(acc.reduce((s, o) => s + o.discPct, 0) / acc.length).toFixed(1)}%` : "-"}</td>
                        <td className="px-3 py-2"><Badge ch={v.msme ? "WhatsApp" : "Portal"} v={v.msme ? "ok" : "info"} /></td>
                        <td className="px-3 py-2"><SB s={acc.length > 0 ? "Active" : offers.some((o) => o.status === "Offered") ? "Pending" : "Not Invited"} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {discTab === "treasury" && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
              <h3 className="text-xs font-semibold text-gray-900">Treasury Fund (Self-Funded)</h3>
              <div className="space-y-2">
                {[["Fund Mode", "Self (Treasury Surplus)"], ["Allocated Amount", "Rs 3,00,00,000"], ["Utilized", "Rs 1,46,56,35"], ["Available", "Rs 1,53,43,65"], ["Opportunity Cost", "6.5% p.a. (Liquid Fund Benchmark)"], ["Target APR", "12-20% from vendor discounts"]].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-xs"><span className="text-gray-500">{l}</span><span className="font-medium text-gray-800">{v}</span></div>
                ))}
              </div>
              <button onClick={() => show("Treasury allocation updated")} className="w-full py-2 bg-teal-600 text-white rounded-md text-xs font-medium hover:bg-teal-700 mt-2">Update Treasury Allocation</button>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
              <h3 className="text-xs font-semibold text-gray-900">Bank Credit Line (External)</h3>
              <div className="space-y-2">
                {[["Bank", "HDFC Bank — Working Capital OD"], ["Sanctioned Limit", "Rs 5,00,00,000"], ["Utilized for Disc.", "Rs 0 (Not Active)"], ["Interest Rate", "10.25% p.a. (MCLR + 1.25%)"], ["Available", "Rs 5,00,00,000"], ["Net Benefit (vs 18% disc.)", "7.75% spread"]].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-xs"><span className="text-gray-500">{l}</span><span className="font-medium text-gray-800">{v}</span></div>
                ))}
              </div>
              <button onClick={() => show("Bank line activated for discounting")} className="w-full py-2 bg-white text-teal-600 border border-teal-200 rounded-md text-xs font-medium hover:bg-teal-50 mt-2">Activate Bank Line</button>
            </div>
          </div>
        )}

        {discTab === "treds" && (
          <div className="space-y-3">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-xs font-semibold text-gray-900 mb-3">TReDS Channel (MSME Vendors Only)</h3>
              <div className="text-xs text-gray-500 mb-3">MSME vendors can auction their invoices on RBI-regulated TReDS platforms. The same invoice cannot be discounted on both TReDS and our proprietary program.</div>
              <div className="grid grid-cols-3 gap-3 mb-3">
                <Stat l="TReDS Invoices" v="3" sub="Via M1xchange" ic="treds" />
                <Stat l="TReDS Avg Rate" v="8.2%" sub="Annualized (bank-funded)" ic="bank" />
                <Stat l="Platform" v="M1xchange" sub="Mynd Solutions" ic="shld" />
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b rounded">
                    {["Invoice", "Vendor", "Amount", "TReDS Platform", "Bid Rate", "Status", "Financier"].map((h) => (
                      <th key={h} className="px-3 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { inv: "INV-2026-0502", v: "Kerala Rubber Coop", a: 1405460, plat: "M1xchange", rate: "7.8%", st: "Financed", fin: "SBI" },
                    { inv: "INV-2026-0506", v: "Supreme Industries", a: 91962, plat: "M1xchange", rate: "8.5%", st: "Bidding", fin: "Pending" },
                    { inv: "INV-2026-0508", v: "Precise Tooling", a: 306540, plat: "RXIL", rate: "8.1%", st: "Uploaded", fin: "Pending" },
                  ].map((t) => (
                    <tr key={t.inv} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-3 py-2 font-medium text-teal-700">{t.inv}</td>
                      <td className="px-3 py-2">{t.v}</td>
                      <td className="px-3 py-2">Rs {fmt(t.a)}</td>
                      <td className="px-3 py-2"><Badge ch={t.plat} v="info" /></td>
                      <td className="px-3 py-2 font-medium">{t.rate}</td>
                      <td className="px-3 py-2"><SB s={t.st} /></td>
                      <td className="px-3 py-2">{t.fin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 text-xs text-sky-800">
              <strong>TReDS Compliance Note:</strong> Companies with turnover above Rs 250 Cr must register on TReDS (effective June 30, 2025). MonetaGo blockchain prevents duplicate financing across platforms.
            </div>
          </div>
        )}
      </div>
    );
  };

  // ═══ GST ═══
  const GST = () => (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-3">
        <Stat l="ITC (Books)" v="Rs 7.17L" ic="rs" />
        <Stat l="ITC Matched" v="Rs 4.89L" sub="68%" ic="chk" />
        <Stat l="ITC at Risk" v="Rs 1.29L" ic="alr" />
        <Stat l="Non-Compliant" v="2" ic="usr" accent />
      </div>
      <Tabs tabs={[{ id: "recon", label: "GSTR-2B Recon" }, { id: "itc", label: "ITC Tracker" }, { id: "filing", label: "Filing Status" }]} a={gstTab} set={setGstTab} />
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-3 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h3 className="text-xs font-semibold text-gray-900">GSTR-2B vs Books</h3>
            <p className="text-[10px] text-gray-400">March 2026 | GSTIN: 27AAACURI1234B1Z5</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => show("Follow-up sent to 2 vendors")} className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] rounded border border-amber-200 font-medium">Vendor Follow-up</button>
            <button onClick={() => show("GSTR-2B refreshed")} className="px-2.5 py-1 bg-teal-600 text-white text-[10px] rounded font-medium">Refresh 2B</button>
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b">
              {["GSTIN", "Vendor", "Books", "GSTR-2B", "Variance", "Status", "ITC", "Action"].map((h) => (
                <th key={h} className="px-2.5 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {GST_RECON.map((r, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="px-2.5 py-2 font-mono text-[10px]">{r.gstin.slice(0, 12)}...</td>
                <td className="px-2.5 py-2">{r.vendor}</td>
                <td className="px-2.5 py-2">Rs {fmt(r.books)}</td>
                <td className="px-2.5 py-2">{r.gstr2b > 0 ? `Rs ${fmt(r.gstr2b)}` : <span className="text-red-500">Not Filed</span>}</td>
                <td className="px-2.5 py-2 font-medium">{r.var > 0 ? <span className="text-red-600">Rs {fmt(r.var)}</span> : <span className="text-emerald-600">Rs 0</span>}</td>
                <td className="px-2.5 py-2"><SB s={r.st} /></td>
                <td className="px-2.5 py-2">{r.itc ? <span className="text-emerald-600 font-medium">Yes</span> : <span className="text-red-500 font-medium">Hold</span>}</td>
                <td className="px-2.5 py-2">{!r.itc && <button onClick={() => show(`Notice sent to ${r.vendor}`)} className="text-teal-600 text-[10px] hover:underline">Send Notice</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ═══ TDS ═══
  const TDS = () => (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-3">
        <Stat l="194C (Contractors)" v="Rs 3,245" ic="rs" />
        <Stat l="194J (Professional)" v="Rs 39,000" ic="rs" />
        <Stat l="194Q (Goods > 50L)" v="Rs 4,946" ic="rs" />
        <Stat l="Total TDS (Apr)" v="Rs 47,191" sub="Due: 7 May" ic="rs" accent />
      </div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-3 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-xs font-semibold text-gray-900">TDS Register — April 2026</h3>
          <div className="flex gap-2">
            <button onClick={() => show("Challan generated")} className="px-2.5 py-1 bg-teal-600 text-white text-[10px] rounded font-medium">Generate Challan</button>
            <button onClick={() => { const blob = new Blob(["TDS Register April 2026\nUnited Rubber Industries\n\nTotal TDS: Rs 47,191"], { type: "text/plain" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "TDS_Register_Apr2026.txt"; a.click(); URL.revokeObjectURL(url); show("TDS register exported"); }} className="px-2.5 py-1 bg-white text-gray-600 text-[10px] rounded border border-gray-200 font-medium flex items-center gap-1"><I n="dn" s={12} />Export</button>
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b">
              {["Invoice", "Vendor", "Section", "Nature", "Gross", "Rate", "TDS Amt", "PAN", "Status"].map((h) => (
                <th key={h} className="px-2.5 py-2 text-left text-[10px] font-medium text-gray-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INVOICES.filter((i) => i.tds > 0).map((inv) => {
              const sec = inv.vid === 7 ? "194J" : inv.vid === 4 ? "194C" : "194Q";
              const nat = inv.vid === 7 ? "Professional" : inv.vid === 4 ? "Contractor" : "Goods Purchase";
              const rate = inv.vid === 7 ? "10%" : inv.vid === 4 ? "2%" : "0.1%";
              return (
                <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-2.5 py-2 font-medium text-teal-700">{inv.id}</td>
                  <td className="px-2.5 py-2">{inv.vendor}</td>
                  <td className="px-2.5 py-2"><Badge ch={sec} v="purple" /></td>
                  <td className="px-2.5 py-2 text-gray-400">{nat}</td>
                  <td className="px-2.5 py-2">Rs {fmt(inv.amt)}</td>
                  <td className="px-2.5 py-2 text-gray-400">{rate}</td>
                  <td className="px-2.5 py-2 font-medium text-red-600">Rs {fmt(inv.tds)}</td>
                  <td className="px-2.5 py-2 font-mono text-[10px]">{VENDORS.find((v) => v.id === inv.vid)?.pan}</td>
                  <td className="px-2.5 py-2"><Badge ch="Pending" v="warn" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ═══ REPORTS ═══
  const Reports = () => (
    <div className="grid grid-cols-3 gap-3">
      {[
        { n: "AP Aging Report", d: "Outstanding payables by vendor and age bucket", ic: "rpt" },
        { n: "Vendor Ledger", d: "Transaction history per vendor", ic: "usr" },
        { n: "TDS Register", d: "Section-wise TDS deductions", ic: "rs" },
        { n: "GST Summary", d: "ITC claimed, at-risk, and recovery", ic: "gst" },
        { n: "MSME Compliance", d: "45-day payment tracker", ic: "shld" },
        { n: "Invoice Discounting P&L", d: "Discount earned, ROI, vendor participation", ic: "disc" },
        { n: "Audit Trail", d: "Activity log with timestamps", ic: "eye" },
        { n: "Payment Register", d: "Payments with UTR and bank details", ic: "pay" },
        { n: "Vendor Scorecard", d: "Category A/B/C ranking", ic: "usr" },
      ].map((r) => (
        <div key={r.n} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition cursor-pointer"
          onClick={() => { const blob = new Blob([`${r.n}\nUnited Rubber Industries (India) Pvt Ltd\nGenerated: ${new Date().toLocaleDateString()}\n\nSample report data...`], { type: "text/plain" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `${r.n.replace(/ /g, "_")}.txt`; a.click(); URL.revokeObjectURL(url); show(`${r.n} downloaded`); }}>
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center shrink-0"><I n={r.ic} s={16} c="#0d9488" /></div>
            <div>
              <div className="text-xs font-semibold text-gray-900">{r.n}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{r.d}</div>
              <div className="flex gap-1.5 mt-2">
                <button className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded hover:bg-gray-200">PDF</button>
                <button className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded hover:bg-gray-200">Excel</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // ═══ SETTINGS ═══
  const Settings = () => (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
        <h3 className="text-xs font-semibold text-gray-900">Company Details</h3>
        {[["Company Name", "United Rubber Industries (India) Pvt Ltd"], ["GSTIN", "27AAACURI1234B1Z5"], ["PAN", "AAACURI1234B"], ["Address", "Bhayandar East, Mumbai 401105"], ["Fiscal Year", "April 2026 — March 2027"]].map(([l, v]) => (
          <div key={l}><label className="text-[10px] text-gray-400">{l}</label><input className="w-full mt-0.5 px-2.5 py-1.5 border border-gray-200 rounded text-xs" defaultValue={v} /></div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
        <h3 className="text-xs font-semibold text-gray-900">AP & Discounting Config</h3>
        {[["Price Tolerance (%)", "2"], ["Qty Tolerance (%)", "5"], ["Default Credit Days", "45"], ["MSME Alert (Days)", "30"], ["Auto-Approve Below (Rs)", "25000"], ["Disc. Min Eligible Amt", "50000"]].map(([l, v]) => (
          <div key={l}><label className="text-[10px] text-gray-400">{l}</label><input type="number" className="w-full mt-0.5 px-2.5 py-1.5 border border-gray-200 rounded text-xs" defaultValue={v} /></div>
        ))}
        <button onClick={() => show("Settings saved")} className="w-full py-1.5 bg-teal-600 text-white rounded text-xs font-medium hover:bg-teal-700">Save</button>
      </div>
    </div>
  );

  // ═══ MODALS ═══
  const InvDetailModal = () => {
    if (!modalData || modal !== "invDetail") return null;
    const inv = modalData;
    const v = VENDORS.find((x) => x.id === inv.vid);
    return (
      <Modal open title={`Invoice: ${inv.id}`} close={() => setModal(null)} wide ch={
        <div>
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="bg-gray-50 rounded p-2.5"><div className="text-[10px] text-gray-400">Vendor</div><div className="text-xs font-semibold mt-0.5">{inv.vendor}</div><div className="text-[10px] text-gray-400">{v?.gstin}</div></div>
            <div className="bg-gray-50 rounded p-2.5"><div className="text-[10px] text-gray-400">Net Payable</div><div className="text-base font-bold text-teal-700 mt-0.5">Rs {fmt(inv.net)}</div><div className="text-[10px] text-gray-400">Gross: Rs {fmt(inv.amt)} | GST: Rs {fmt(inv.gst)}</div></div>
            <div className="bg-gray-50 rounded p-2.5 flex gap-1 flex-wrap items-start"><SB s={inv.status} /><SB s={inv.appr} /><SB s={inv.pay} />{inv.msme && <Badge ch={`MSME ${inv.daysEl}d/45d`} v="msme" />}</div>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-3 text-[10px]">
            {[["PO", inv.po], ["Date", inv.date], ["Due", inv.due], ["Source", inv.src], ["Match", `${inv.match}%`], ["Passed", inv.chk.p], ["Failed", inv.chk.f], ["Warnings", inv.chk.w]].map(([l, val]) => (
              <div key={l} className="border border-gray-100 rounded p-1.5"><span className="text-gray-400">{l}</span><div className="font-medium text-gray-700">{val}</div></div>
            ))}
          </div>
          <div className="flex gap-2 justify-end pt-2 border-t">
            {inv.appr !== "Approved" && <button onClick={() => { show(`${inv.id} approved`); setModal(null); }} className="px-3 py-1.5 bg-emerald-600 text-white rounded text-xs font-medium">Approve</button>}
            {inv.pay === "Unpaid" && inv.appr === "Approved" && <button onClick={() => { show(`${inv.id} added to payment`); setModal(null); }} className="px-3 py-1.5 bg-teal-600 text-white rounded text-xs font-medium">Add to Payment</button>}
            <button onClick={() => setModal(null)} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded text-xs font-medium">Close</button>
          </div>
        </div>
      } />
    );
  };

  const VendorDetailModal = () => {
    if (!modalData || modal !== "vendorDetail") return null;
    const v = modalData;
    return (
      <Modal open title={`Vendor: ${v.name}`} close={() => setModal(null)} wide ch={
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-[10px] font-semibold text-gray-400 uppercase mb-2">KYC Status</h4>
            {[["PAN", v.pan, "Verified", "ok"], ["GSTIN", v.gstin, "Active", "ok"], ["MSME", v.msme ? "Registered" : "N/A", v.msme ? "Verified" : "N/A", v.msme ? "ok" : "default"], ["Bank Account", "Penny Drop", "Verified", "ok"]].map(([l, d, s, vr]) => (
              <div key={l} className="flex justify-between py-1.5 border-b border-gray-50">
                <div><div className="text-xs text-gray-700">{l}</div><div className="text-[10px] text-gray-400">{d}</div></div>
                <Badge ch={s} v={vr} />
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-[10px] font-semibold text-gray-400 uppercase mb-2">Performance</h4>
            <div className="grid grid-cols-2 gap-2">
              {[["GST Score", `${v.score}%`], ["Outstanding", `Rs ${fmt(v.out)}`], ["Credit Days", `${v.days}d`], ["Category", v.cat]].map(([l, val]) => (
                <div key={l} className="bg-gray-50 rounded p-2.5 text-center"><div className="text-lg font-bold text-gray-900">{val}</div><div className="text-[10px] text-gray-400">{l}</div></div>
              ))}
            </div>
          </div>
        </div>
      } />
    );
  };

  const AcceptDiscModal = () => {
    if (!modalData || modal !== "acceptDisc") return null;
    const o = modalData;
    return (
      <Modal open title={`Accept Discount — ${o.vendor}`} close={() => setModal(null)} ch={
        <div>
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><span className="text-gray-400">Invoice</span><div className="font-medium">{o.invId}</div></div>
              <div><span className="text-gray-400">Amount</span><div className="font-bold">Rs {fmt(o.invAmt)}</div></div>
              <div><span className="text-gray-400">Original Due</span><div className="font-medium">{o.origDue}</div></div>
              <div><span className="text-gray-400">Days Remaining</span><div className="font-medium">{o.daysLeft} days</div></div>
            </div>
          </div>
          <h4 className="text-xs font-semibold text-gray-900 mb-3">Select Payment Tier (Vendor Perspective)</h4>
          <div className="space-y-2">
            {TIERS.map((t) => {
              const discAmt = Math.round(o.invAmt * (t.pct / 100));
              const netPay = o.invAmt - discAmt;
              return (
                <button key={t.name} onClick={() => acceptDiscount(o.id, t)}
                  className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-teal-400 hover:bg-teal-50 transition text-left">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>{t.name}</div>
                    <div><div className="text-xs font-semibold text-gray-900">Pay in {t.days} day{t.days > 1 ? "s" : ""}</div><div className="text-[10px] text-gray-400">{t.pct}% discount ({t.apr} annualized)</div></div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-red-500 line-through">Rs {fmt(o.invAmt)}</div>
                    <div className="text-sm font-bold text-emerald-600">Rs {fmt(netPay)}</div>
                    <div className="text-[10px] text-emerald-500">Save Rs {fmt(discAmt)}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      } />
    );
  };

  const UploadModal = () => (
    <Modal open={modal === "upload"} close={() => setModal(null)} title="Upload Invoice" ch={
      <div className="space-y-3">
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-teal-400 transition cursor-pointer">
          <I n="up" s={28} c="#9ca3af" />
          <div className="text-xs text-gray-500 mt-1.5">Drag & drop invoice PDF, JPEG, or PNG</div>
        </div>
        <div><label className="text-[10px] text-gray-400">PO Reference</label><input className="w-full mt-0.5 px-2.5 py-1.5 border border-gray-200 rounded text-xs" placeholder="PO-2026-XXXX" /></div>
        <button onClick={() => { setModal(null); show("Invoice uploaded. AI extraction started."); }} className="w-full py-2 bg-teal-600 text-white rounded-md text-xs font-medium hover:bg-teal-700">Upload & Process</button>
      </div>
    } />
  );

  const AddVendorModal = () => (
    <Modal open={modal === "addVendor"} close={() => setModal(null)} title="Onboard Vendor" wide ch={
      <div>
        <div className="grid grid-cols-2 gap-3">
          {[["Legal Name", "text", "Company name"], ["Trade Name", "text", "Trade name"], ["PAN", "text", "XXXXX0000X"], ["GSTIN", "text", "15-digit GSTIN"], ["Vendor Type", "select", ""], ["MSME?", "select", ""], ["Udyam Number", "text", "UDYAM-XX-00-0000000"], ["Bank Acc", "text", "Account number"], ["IFSC", "text", "IFSC code"], ["Credit Days", "number", "45"]].map(([l, t, ph]) => (
            <div key={l}><label className="text-[10px] text-gray-400">{l}</label>
              {t === "select"
                ? <select className="w-full mt-0.5 px-2.5 py-1.5 border border-gray-200 rounded text-xs bg-white"><option>Select...</option><option>Synthetic Rubber</option><option>Natural Rubber</option><option>Carbon Black</option><option>Chemicals</option><option>Metal Components</option><option>Packaging</option><option>Adhesives</option><option>Moulds & Dies</option></select>
                : <input type={t} className="w-full mt-0.5 px-2.5 py-1.5 border border-gray-200 rounded text-xs" placeholder={ph} />}
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-2 mt-3">
          <button onClick={() => setModal(null)} className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded text-xs">Cancel</button>
          <button onClick={() => { setModal(null); show("Vendor onboarded. KYC in progress."); }} className="px-3 py-1.5 bg-teal-600 text-white rounded text-xs font-medium">Submit & Verify</button>
        </div>
      </div>
    } />
  );

  // ═══ ROUTER ═══
  const pages = { dashboard: Dashboard, invoices: Invoices, vendors: Vendors, matching: Matching, approvals: Approvals, payments: Payments, discounting: Discounting, gst: GST, tds: TDS, reports: Reports, settings: Settings };
  const Page = pages[pg] || Dashboard;

  return (
    <div className="h-screen flex bg-gray-50 font-sans text-gray-900 text-sm">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-5"><Page /></main>
      </div>
      <InvDetailModal />
      <VendorDetailModal />
      <AcceptDiscModal />
      <UploadModal />
      <AddVendorModal />
      {toast && (
        <div className={`fixed bottom-5 right-5 px-4 py-2.5 rounded-lg shadow-lg text-xs font-medium text-white z-50 ${toast.type === "success" ? "bg-emerald-600" : toast.type === "warn" ? "bg-amber-500" : "bg-red-500"}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}