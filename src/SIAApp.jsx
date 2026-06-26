import { useState, useEffect, useCallback } from "react";

const USERS = [
  { id: 1, username: "ceo",     password: "ceo2025",  nama: "Direktur CEO",     role: "CEO",     avatar: "👔", warna: "from-amber-500 to-orange-600" },
  { id: 2, username: "manager", password: "mgr2025",  nama: "Manajer Keuangan", role: "Manager", avatar: "👩‍💼", warna: "from-blue-500 to-indigo-600" },
  { id: 3, username: "akuntan", password: "akt2025",  nama: "Staff Akuntan",    role: "Akuntan", avatar: "🧾", warna: "from-teal-500 to-emerald-600" },
  { id: 4, username: "staff",   password: "stf2025",  nama: "Staff Umum",       role: "Staff",   avatar: "👤", warna: "from-slate-500 to-slate-600" },
];

const ROLE_ACCESS = {
  CEO:     ["dashboard","coa","jpk","jkk","ju","buku_besar","neraca_saldo","laba_rugi","perubahan_modal","neraca","arus_kas","prediksi","skema_db"],
  Manager: ["dashboard","coa","jpk","jkk","ju","buku_besar","neraca_saldo","laba_rugi","perubahan_modal","neraca","arus_kas","prediksi"],
  Akuntan: ["dashboard","coa","jpk","jkk","ju","buku_besar","neraca_saldo"],
  Staff:   ["dashboard","coa"],
};

const ROLE_LABELS = {
  CEO:     { label: "CEO",     color: "bg-amber-100 text-amber-800" },
  Manager: { label: "Manager", color: "bg-blue-100 text-blue-800" },
  Akuntan: { label: "Akuntan", color: "bg-teal-100 text-teal-800" },
  Staff:   { label: "Staff",   color: "bg-slate-100 text-slate-700" },
};

const initialCOA = [
  { kode: "1-100", nama: "Kas", jenis: "Aset", sub: "Aset Lancar", normal: "Debit", saldo: 50000000 },
  { kode: "1-110", nama: "Bank BCA", jenis: "Aset", sub: "Aset Lancar", normal: "Debit", saldo: 120000000 },
  { kode: "1-120", nama: "Piutang Usaha", jenis: "Aset", sub: "Aset Lancar", normal: "Debit", saldo: 30000000 },
  { kode: "1-130", nama: "Persediaan Barang", jenis: "Aset", sub: "Aset Lancar", normal: "Debit", saldo: 80000000 },
  { kode: "1-140", nama: "Perlengkapan", jenis: "Aset", sub: "Aset Lancar", normal: "Debit", saldo: 5000000 },
  { kode: "1-200", nama: "Peralatan", jenis: "Aset", sub: "Aset Tetap", normal: "Debit", saldo: 100000000 },
  { kode: "1-210", nama: "Akum. Penyusutan Peralatan", jenis: "Aset", sub: "Aset Tetap", normal: "Kredit", saldo: 20000000 },
  { kode: "1-220", nama: "Kendaraan", jenis: "Aset", sub: "Aset Tetap", normal: "Debit", saldo: 200000000 },
  { kode: "1-230", nama: "Akum. Penyusutan Kendaraan", jenis: "Aset", sub: "Aset Tetap", normal: "Kredit", saldo: 40000000 },
  { kode: "2-100", nama: "Hutang Usaha", jenis: "Kewajiban", sub: "Kewajiban Lancar", normal: "Kredit", saldo: 25000000 },
  { kode: "2-110", nama: "Hutang Bank", jenis: "Kewajiban", sub: "Kewajiban Jangka Panjang", normal: "Kredit", saldo: 100000000 },
  { kode: "2-120", nama: "Hutang Gaji", jenis: "Kewajiban", sub: "Kewajiban Lancar", normal: "Kredit", saldo: 8000000 },
  { kode: "3-100", nama: "Modal Pemilik", jenis: "Modal", sub: "Modal", normal: "Kredit", saldo: 350000000 },
  { kode: "3-110", nama: "Prive", jenis: "Modal", sub: "Modal", normal: "Debit", saldo: 0 },
  { kode: "3-120", nama: "Laba Ditahan", jenis: "Modal", sub: "Modal", normal: "Kredit", saldo: 42000000 },
  { kode: "4-100", nama: "Pendapatan Penjualan", jenis: "Pendapatan", sub: "Pendapatan Operasional", normal: "Kredit", saldo: 0 },
  { kode: "4-110", nama: "Pendapatan Jasa", jenis: "Pendapatan", sub: "Pendapatan Operasional", normal: "Kredit", saldo: 0 },
  { kode: "4-120", nama: "Pendapatan Lain-lain", jenis: "Pendapatan", sub: "Pendapatan Non-Operasional", normal: "Kredit", saldo: 0 },
  { kode: "5-100", nama: "Harga Pokok Penjualan", jenis: "Beban", sub: "Beban Pokok", normal: "Debit", saldo: 0 },
  { kode: "5-110", nama: "Beban Gaji", jenis: "Beban", sub: "Beban Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-120", nama: "Beban Sewa", jenis: "Beban", sub: "Beban Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-130", nama: "Beban Listrik & Air", jenis: "Beban", sub: "Beban Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-140", nama: "Beban Penyusutan", jenis: "Beban", sub: "Beban Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-150", nama: "Beban Pemasaran", jenis: "Beban", sub: "Beban Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-160", nama: "Beban Administrasi", jenis: "Beban", sub: "Beban Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-170", nama: "Beban Bunga", jenis: "Beban", sub: "Beban Non-Operasional", normal: "Debit", saldo: 0 },
  { kode: "5-180", nama: "Beban Lain-lain", jenis: "Beban", sub: "Beban Non-Operasional", normal: "Debit", saldo: 0 },
];

const initialJurnalHeaders = [
  { id: 1, nomor: "JPK-2025-001", tanggal: "2025-01-05", jenis: "JPK", keterangan: "Penerimaan pembayaran piutang PT Maju", status: "Posted" },
  { id: 2, nomor: "JKK-2025-001", tanggal: "2025-01-07", jenis: "JKK", keterangan: "Pembayaran beban gaji karyawan Januari", status: "Posted" },
  { id: 3, nomor: "JU-2025-001",  tanggal: "2025-01-10", jenis: "JU",  keterangan: "Penjualan barang dagangan ke CV Sejahtera", status: "Posted" },
  { id: 4, nomor: "JKK-2025-002", tanggal: "2025-01-15", jenis: "JKK", keterangan: "Pembayaran beban sewa gedung", status: "Posted" },
  { id: 5, nomor: "JPK-2025-002", tanggal: "2025-01-20", jenis: "JPK", keterangan: "Penerimaan pendapatan jasa konsultasi", status: "Posted" },
];

const initialJurnalDetails = [
  { id: 1,  idJurnal: 1, kodeAkun: "1-100", keterangan: "Penerimaan kas",           debit: 15000000, kredit: 0 },
  { id: 2,  idJurnal: 1, kodeAkun: "1-120", keterangan: "Pelunasan piutang",         debit: 0, kredit: 15000000 },
  { id: 3,  idJurnal: 2, kodeAkun: "5-110", keterangan: "Beban gaji Januari",        debit: 20000000, kredit: 0 },
  { id: 4,  idJurnal: 2, kodeAkun: "1-100", keterangan: "Pembayaran gaji",           debit: 0, kredit: 20000000 },
  { id: 5,  idJurnal: 3, kodeAkun: "1-100", keterangan: "Penerimaan penjualan",      debit: 85000000, kredit: 0 },
  { id: 6,  idJurnal: 3, kodeAkun: "4-100", keterangan: "Pendapatan penjualan",      debit: 0, kredit: 85000000 },
  { id: 7,  idJurnal: 3, kodeAkun: "5-100", keterangan: "HPP penjualan",             debit: 55000000, kredit: 0 },
  { id: 8,  idJurnal: 3, kodeAkun: "1-130", keterangan: "Pengurangan persediaan",    debit: 0, kredit: 55000000 },
  { id: 9,  idJurnal: 4, kodeAkun: "5-120", keterangan: "Beban sewa gedung",         debit: 8000000,  kredit: 0 },
  { id: 10, idJurnal: 4, kodeAkun: "1-110", keterangan: "Pembayaran via bank",       debit: 0, kredit: 8000000 },
  { id: 11, idJurnal: 5, kodeAkun: "1-110", keterangan: "Penerimaan jasa via bank",  debit: 12000000, kredit: 0 },
  { id: 12, idJurnal: 5, kodeAkun: "4-110", keterangan: "Pendapatan jasa konsultasi",debit: 0, kredit: 12000000 },
];

const historisData = [
  { periode: "2024-10", target: 72000000, realisasi: 75000000, tren: "Naik",  tercapai: true },
  { periode: "2024-11", target: 75000000, realisasi: 78000000, tren: "Naik",  tercapai: true },
  { periode: "2024-12", target: 80000000, realisasi: 76000000, tren: "Stabil",tercapai: false },
  { periode: "2025-01", target: 80000000, realisasi: 82000000, tren: "Naik",  tercapai: true },
  { periode: "2025-02", target: 82000000, realisasi: 79000000, tren: "Turun", tercapai: false },
  { periode: "2025-03", target: 85000000, realisasi: 88000000, tren: "Naik",  tercapai: true },
];

const fmt = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n || 0);
const fmtNum = (n) => new Intl.NumberFormat("id-ID").format(n || 0);

function calculateSaldoAkun(coa, headers, details) {
  const postedIds = headers.filter(h => h.status === "Posted").map(h => h.id);
  const postedDetails = details.filter(d => postedIds.includes(d.idJurnal));
  return coa.map(akun => {
    const txns = postedDetails.filter(d => d.kodeAkun === akun.kode);
    const totalDebit = txns.reduce((s, d) => s + d.debit, 0);
    const totalKredit = txns.reduce((s, d) => s + d.kredit, 0);
    const saldoAkhir = akun.normal === "Debit"
      ? akun.saldo + totalDebit - totalKredit
      : akun.saldo - totalDebit + totalKredit;
    return { ...akun, totalDebit, totalKredit, saldoAkhir };
  });
}

function bayesPredictor(historis, trenBaru, targetBaru) {
  const total = historis.length;
  const sukses = historis.filter(d => d.tercapai).length;
  const gagal = total - sukses;
  const pSukses = sukses / total;
  const pGagal = gagal / total;
  const trenCount = { Naik: { sukses: 0, gagal: 0 }, Stabil: { sukses: 0, gagal: 0 }, Turun: { sukses: 0, gagal: 0 } };
  historis.forEach(d => { trenCount[d.tren][d.tercapai ? "sukses" : "gagal"]++; });
  const pTrenGivenSukses = (trenCount[trenBaru].sukses + 0.5) / (sukses + 1.5);
  const pTrenGivenGagal  = (trenCount[trenBaru].gagal  + 0.5) / (gagal  + 1.5);
  const lastRealisasi = historis[historis.length - 1]?.realisasi || 0;
  const growthRate = lastRealisasi > 0 ? (historis[historis.length-1]?.realisasi - historis[0]?.realisasi) / historis[0]?.realisasi : 0;
  const proyeksiRealisasi = lastRealisasi * (1 + growthRate / historis.length);
  const rasioTarget = targetBaru > 0 ? proyeksiRealisasi / targetBaru : 1;
  const pRasioGivenSukses = rasioTarget >= 1 ? 0.75 : 0.35;
  const pRasioGivenGagal  = rasioTarget >= 1 ? 0.25 : 0.65;
  const numSukses = pSukses * pTrenGivenSukses * pRasioGivenSukses;
  const numGagal  = pGagal  * pTrenGivenGagal  * pRasioGivenGagal;
  const denom = numSukses + numGagal;
  return {
    pSukses: numSukses / denom,
    pGagal:  numGagal  / denom,
    prior: { sukses: pSukses, gagal: pGagal },
    likelihood: { trenSukses: pTrenGivenSukses, trenGagal: pTrenGivenGagal },
    proyeksiRealisasi, rasioTarget,
    detail: { trenCount, totalData: total, totalSukses: sukses, totalGagal: gagal },
  };
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.style.display = "none";
  document.body.appendChild(a); a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 200);
}

function exportToCSV(cols, rows, filename) {
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const content = [cols.map(esc).join(","), ...rows.map(r => r.map(esc).join(","))].join("\r\n");
  triggerDownload(new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" }), filename);
}

function exportToPDF(title, cols, rows) {
  const now = new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>body{font-family:Arial,sans-serif;padding:32px;}h1{font-size:18px;border-bottom:3px solid #3b82f6;padding-bottom:10px;}table{width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;}th{background:#1e3a5f;color:#fff;padding:8px;text-align:left;}td{padding:7px 8px;border-bottom:1px solid #e2e8f0;}tr:nth-child(even)td{background:#f8fafc;}</style></head>
<body><h1>SIA Pro — ${title}</h1><p style="font-size:11px;color:#666;">PT. MAJU BERSAMA | ${now}</p>
<button onclick="window.print()" style="margin:8px 0;padding:8px 16px;background:#1e3a5f;color:#fff;border:none;border-radius:6px;cursor:pointer;">Cetak / Simpan PDF</button>
<table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead>
<tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c??""}</td>`).join("")}</tr>`).join("")}</tbody></table></body></html>`;
  try {
    const w = window.open("","_blank");
    if (w) { w.document.write(html); w.document.close(); return; }
  } catch(_) {}
  triggerDownload(new Blob([html], { type: "text/html;charset=utf-8;" }), title.replace(/\s+/g,"_")+".html");
}

// ── TOAST ──────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  const bg = { success:"bg-emerald-500", error:"bg-red-500", info:"bg-blue-500", warning:"bg-amber-500" }[type];
  const ic = { success:"✓", error:"✕", info:"ℹ", warning:"⚠" }[type];
  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl text-white shadow-2xl ${bg}`}
      style={{animation:"slideIn .3s ease",maxWidth:"320px"}}>
      <span className="font-bold">{ic}</span>
      <span className="text-sm">{message}</span>
      <button onClick={onClose} className="ml-auto opacity-70 hover:opacity-100">✕</button>
    </div>
  );
}

// ── MODAL ──────────────────────────────────────────────────
function Modal({ title, children, onClose, wide }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className={`bg-white rounded-2xl shadow-2xl w-full max-h-[90vh] overflow-y-auto ${wide ? "max-w-4xl" : "max-w-lg"}`}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b">
          <h3 className="font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// ── EXPORT BTN ─────────────────────────────────────────────
function ExportBtn({ onExportCSV, onExportPDF }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-medium">
        ⬇ Export
      </button>
      {open && (
        <div className="absolute right-0 top-10 bg-white rounded-xl shadow-xl border border-slate-100 z-20 min-w-40">
          <button onClick={() => { onExportCSV(); setOpen(false); }} className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">📊 Excel (CSV)</button>
          <button onClick={() => { onExportPDF(); setOpen(false); }} className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">📄 PDF</button>
        </div>
      )}
    </div>
  );
}

// ── LOGIN ──────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleSubmit = () => {
    setError("");
    if (!username || !password) { setError("Username dan password wajib diisi."); return; }
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.username === username && u.password === password);
      if (user) onLogin(user);
      else { setError("Username atau password salah."); setLoading(false); }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div className="w-full max-w-sm" style={{animation:"fadeUp .4s ease"}}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">🏢</div>
          <h1 className="text-2xl font-black text-white">SIA Pro</h1>
          <p className="text-slate-400 text-sm">Sistem Informasi Akuntansi</p>
        </div>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-7 shadow-2xl">
          <h2 className="text-white font-bold text-lg mb-5">Masuk ke Akun Anda</h2>
          <div className="mb-4">
            <label className="text-slate-300 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Username</label>
            <input type="text" value={username} onChange={e => { setUsername(e.target.value); setError(""); }}
              onKeyDown={e => e.key==="Enter" && handleSubmit()} placeholder="Username"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>
          <div className="mb-5 relative">
            <label className="text-slate-300 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Password</label>
            <input type={showPass ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setError(""); }}
              onKeyDown={e => e.key==="Enter" && handleSubmit()} placeholder="Password"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pr-10 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
            <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-9 text-slate-400 hover:text-white text-sm">{showPass?"🙈":"👁"}</button>
          </div>
          {error && <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center gap-2"><span>⚠️</span><p className="text-red-300 text-xs">{error}</p></div>}
          <button onClick={handleSubmit} disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 disabled:opacity-60 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm">
            {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Memverifikasi...</> : "Masuk →"}
          </button>
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">Demo Akun</p>
            <div className="grid grid-cols-2 gap-2">
              {USERS.map(u => (
                <button key={u.id} onClick={() => { setUsername(u.username); setPassword(u.password); setError(""); }}
                  className="text-left bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-2">
                  <div className="text-xs text-white font-semibold">{u.avatar} {u.role}</div>
                  <div className="text-xs text-slate-500 font-mono">{u.username}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="text-center text-slate-600 text-xs mt-5">v2.0 © 2025 SIA Pro — PT. Maju Bersama</p>
      </div>
    </div>
  );
}

// ── SIDEBAR ────────────────────────────────────────────────
const navItems = [
  { id:"dashboard",       icon:"⊞", label:"Dashboard",             group:"Utama" },
  { id:"coa",             icon:"📋",label:"Chart of Accounts",     group:"Utama" },
  { id:"jpk",             icon:"💰",label:"Jurnal Penerimaan Kas", group:"Jurnal" },
  { id:"jkk",             icon:"💸",label:"Jurnal Pengeluaran Kas",group:"Jurnal" },
  { id:"ju",              icon:"📓",label:"Jurnal Umum",           group:"Jurnal" },
  { id:"buku_besar",      icon:"📚",label:"Buku Besar",            group:"Laporan" },
  { id:"neraca_saldo",    icon:"⚖", label:"Neraca Saldo",          group:"Laporan" },
  { id:"laba_rugi",       icon:"📈",label:"Laporan Laba Rugi",     group:"Laporan" },
  { id:"perubahan_modal", icon:"🔄",label:"Perubahan Modal",       group:"Laporan" },
  { id:"neraca",          icon:"🏛", label:"Neraca",                group:"Laporan" },
  { id:"arus_kas",        icon:"🌊",label:"Laporan Arus Kas",      group:"Laporan" },
  { id:"prediksi",        icon:"🔮",label:"Prediksi Bayes",        group:"Analitik" },
  { id:"skema_db",        icon:"🗄", label:"Skema Database",        group:"Admin" },
];

function Sidebar({ active, onNav, collapsed, onToggle, user, onLogout, isMobileDrawer }) {
  const allowed = ROLE_ACCESS[user.role] || [];
  const isExpanded = !collapsed || isMobileDrawer;
  const groups = ["Utama","Jurnal","Laporan","Analitik","Admin"];
  return (
    <aside className={`${isMobileDrawer?"relative":"fixed left-0 top-0"} h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white z-30 flex flex-col transition-all duration-300 ${isExpanded?"w-60":"w-16"}`}>
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700">
        {isExpanded && <div><div className="text-sm font-black tracking-widest text-blue-400">SIA</div><div className="text-xs text-slate-400">Sistem Informasi Akuntansi</div></div>}
        <button onClick={onToggle} className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300 ml-auto">
          {isMobileDrawer ? "✕" : isExpanded ? "◀" : "▶"}
        </button>
      </div>
      {isExpanded ? (
        <div className="px-4 py-3 border-b border-slate-700 bg-slate-800/50 flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${user.warna} flex items-center justify-center text-sm flex-shrink-0`}>{user.avatar}</div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate">{user.nama}</div>
            <span className={`text-xs px-1.5 py-0.5 rounded font-semibold ${ROLE_LABELS[user.role].color}`}>{ROLE_LABELS[user.role].label}</span>
          </div>
        </div>
      ) : (
        <div className="flex justify-center py-3 border-b border-slate-700">
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${user.warna} flex items-center justify-center text-sm`}>{user.avatar}</div>
        </div>
      )}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {groups.map(group => {
          const items = navItems.filter(n => n.group === group && allowed.includes(n.id));
          if (!items.length) return null;
          return (
            <div key={group} className="mb-2">
              {isExpanded && group !== "Utama" && <div className="text-xs font-black text-slate-500 uppercase tracking-widest px-3 mb-1 mt-2">{group}</div>}
              {items.map(item => (
                <button key={item.id} onClick={() => onNav(item.id)} title={!isExpanded ? item.label : ""}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 text-left text-sm transition-all ${
                    active === item.id ? "bg-blue-500 text-white shadow-lg" : "text-slate-400 hover:bg-slate-700 hover:text-white"
                  }`}>
                  <span className="text-base flex-shrink-0">{item.icon}</span>
                  {isExpanded && <span className="font-medium truncate flex-1">{item.label}</span>}
                </button>
              ))}
            </div>
          );
        })}
      </nav>
      <div className="p-3 border-t border-slate-700">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-red-500/20 hover:text-red-400 text-left text-sm">
          <span className="text-base">🚪</span>
          {isExpanded && <span className="font-medium">Keluar</span>}
        </button>
        {isExpanded && <div className="text-xs text-slate-600 text-center mt-2">v2.0 © 2025 SIA Pro</div>}
      </div>
    </aside>
  );
}

// ── DASHBOARD ──────────────────────────────────────────────
function Dashboard({ coa, headers, details, onNav }) {
  const sa = calculateSaldoAkun(coa, headers, details);
  const totalAset = sa.filter(a=>a.jenis==="Aset"&&a.normal==="Debit").reduce((s,a)=>s+a.saldoAkhir,0)
    - sa.filter(a=>a.normal==="Kredit"&&a.jenis==="Aset").reduce((s,a)=>s+a.saldoAkhir,0);
  const totalPend = sa.filter(a=>a.jenis==="Pendapatan").reduce((s,a)=>s+a.saldoAkhir,0);
  const totalBeban = sa.filter(a=>a.jenis==="Beban").reduce((s,a)=>s+a.saldoAkhir,0);
  const laba = totalPend - totalBeban;
  const kas = sa.find(a=>a.kode==="1-100")?.saldoAkhir||0;
  const posted = headers.filter(h=>h.status==="Posted");
  const cards = [
    { label:"Total Aset",       value:fmt(totalAset), icon:"🏢", color:"from-blue-500 to-blue-600" },
    { label:"Total Pendapatan", value:fmt(totalPend),  icon:"📈", color:"from-emerald-500 to-emerald-600" },
    { label:"Laba / Rugi",      value:fmt(laba),       icon:laba>=0?"✅":"⚠", color:laba>=0?"from-teal-500 to-teal-600":"from-red-500 to-red-600" },
    { label:"Saldo Kas",        value:fmt(kas),        icon:"💰", color:"from-violet-500 to-violet-600" },
  ];
  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-black text-slate-800">Dashboard Keuangan</h1><p className="text-slate-500 text-sm mt-1">Ringkasan posisi keuangan perusahaan</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((c,i) => (
          <div key={i} className={`bg-gradient-to-br ${c.color} rounded-2xl p-4 text-white shadow-lg`}>
            <div className="text-2xl mb-2">{c.icon}</div>
            <div className="text-sm font-black leading-tight break-all">{c.value}</div>
            <div className="text-xs opacity-80 mt-1">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4">📓 Jurnal Terakhir</h3>
          <div className="space-y-2">
            {posted.slice(-5).reverse().map(h => (
              <div key={h.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div><div className="text-xs font-bold text-blue-600">{h.nomor}</div><div className="text-xs text-slate-500 truncate max-w-40">{h.keterangan}</div></div>
                <div className="text-right"><span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{h.status}</span><div className="text-xs text-slate-400 mt-1">{h.tanggal}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-4">🎯 Akses Cepat</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              {id:"jpk",label:"Jrn. Penerimaan",icon:"💰",color:"bg-emerald-50 text-emerald-700"},
              {id:"jkk",label:"Jrn. Pengeluaran",icon:"💸",color:"bg-red-50 text-red-700"},
              {id:"ju",label:"Jurnal Umum",icon:"📓",color:"bg-blue-50 text-blue-700"},
              {id:"neraca_saldo",label:"Neraca Saldo",icon:"⚖",color:"bg-violet-50 text-violet-700"},
              {id:"laba_rugi",label:"Laba Rugi",icon:"📈",color:"bg-teal-50 text-teal-700"},
              {id:"prediksi",label:"Prediksi Bayes",icon:"🔮",color:"bg-indigo-50 text-indigo-700"},
            ].map(item => (
              <button key={item.id} onClick={() => onNav(item.id)} className={`${item.color} rounded-xl p-3 text-left hover:opacity-80 transition-opacity`}>
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-semibold">{item.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── COA ────────────────────────────────────────────────────
function COAPage({ coa, onToast }) {
  const [search, setSearch] = useState("");
  const filtered = coa.filter(a => a.kode.includes(search)||a.nama.toLowerCase().includes(search.toLowerCase()));
  const jColors = { Aset:"bg-blue-100 text-blue-700",Kewajiban:"bg-red-100 text-red-700",Modal:"bg-violet-100 text-violet-700",Pendapatan:"bg-emerald-100 text-emerald-700",Beban:"bg-amber-100 text-amber-700" };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Chart of Accounts</h1><p className="text-slate-500 text-sm">Daftar kode akun perusahaan</p></div>
        <ExportBtn
          onExportCSV={() => { exportToCSV(["Kode","Nama","Jenis","Sub","Normal","Saldo"],filtered.map(a=>[a.kode,a.nama,a.jenis,a.sub,a.normal,a.saldo]),"coa.csv"); onToast("Export CSV berhasil!","success"); }}
          onExportPDF={() => { exportToPDF("Chart of Accounts",["Kode","Nama","Jenis","Sub","Normal","Saldo"],filtered.map(a=>[a.kode,a.nama,a.jenis,a.sub,a.normal,fmt(a.saldo)])); onToast("PDF siap!","success"); }}
        />
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari akun..." className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50"><tr>{["Kode","Nama Akun","Jenis","Sub Jenis","Normal","Saldo Awal"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(a=>(
                <tr key={a.kode} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-slate-700">{a.kode}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-800">{a.nama}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${jColors[a.jenis]}`}>{a.jenis}</span></td>
                  <td className="px-4 py-3 text-xs text-slate-500">{a.sub}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full ${a.normal==="Debit"?"bg-blue-50 text-blue-600":"bg-rose-50 text-rose-600"}`}>{a.normal}</span></td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-slate-700">{fmt(a.saldo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t text-xs text-slate-500">{filtered.length} dari {coa.length} akun</div>
      </div>
    </div>
  );
}

// ── JURNAL PAGE ────────────────────────────────────────────
function JurnalPage({ jenis, coa, headers, details, onAddJurnal, onToast }) {
  const jenisLabel = { JPK:"Penerimaan Kas", JKK:"Pengeluaran Kas", JU:"Jurnal Umum" };
  const btnColor = { JPK:"#059669", JKK:"#dc2626", JU:"#2563eb" }[jenis];
  const [formHeader, setFormHeader] = useState({ tanggal:new Date().toISOString().slice(0,10), keterangan:"" });
  const [rows, setRows] = useState([{ kodeAkun:"", keterangan:"", debit:"", kredit:"" }]);
  const [showModal, setShowModal] = useState(false);
  const [selectedJ, setSelectedJ] = useState(null);
  const filtered = headers.filter(h=>h.jenis===jenis).sort((a,b)=>b.id-a.id);
  const totalD = rows.reduce((s,r)=>s+(parseFloat(r.debit)||0),0);
  const totalK = rows.reduce((s,r)=>s+(parseFloat(r.kredit)||0),0);
  const isBalance = Math.abs(totalD-totalK)<0.01;
  const addRow = () => setRows([...rows,{kodeAkun:"",keterangan:"",debit:"",kredit:""}]);
  const removeRow = i => rows.length>1 && setRows(rows.filter((_,idx)=>idx!==i));
  const updateRow = (i,f,v) => setRows(rows.map((r,idx)=>idx===i?{...r,[f]:v}:r));
  const handleSubmit = () => {
    if (!formHeader.tanggal||!formHeader.keterangan) { onToast("Tanggal & keterangan wajib!","error"); return; }
    if (rows.some(r=>!r.kodeAkun)) { onToast("Pilih kode akun semua baris!","error"); return; }
    if (!isBalance) { onToast("Jurnal tidak balance!","error"); return; }
    if (totalD===0) { onToast("Jurnal tidak boleh nol!","error"); return; }
    const n = String(headers.filter(h=>h.jenis===jenis).length+1).padStart(3,"0");
    const nomor = `${jenis}-2025-${n}`;
    const newH = { id:headers.length+1, nomor, tanggal:formHeader.tanggal, jenis, keterangan:formHeader.keterangan, status:"Posted" };
    const newD = rows.filter(r=>r.kodeAkun).map((r,i)=>({ id:details.length+i+1, idJurnal:newH.id, kodeAkun:r.kodeAkun, keterangan:r.keterangan, debit:parseFloat(r.debit)||0, kredit:parseFloat(r.kredit)||0 }));
    onAddJurnal(newH, newD);
    setFormHeader({ tanggal:new Date().toISOString().slice(0,10), keterangan:"" });
    setRows([{kodeAkun:"",keterangan:"",debit:"",kredit:""}]);
    onToast(`Jurnal ${nomor} berhasil diposting!`,"success");
  };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Jurnal {jenisLabel[jenis]}</h1><p className="text-slate-500 text-sm">Input dan posting transaksi</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["No","Tanggal","Keterangan","Status"],filtered.map(h=>[h.nomor,h.tanggal,h.keterangan,h.status]),`jurnal_${jenis}.csv`);onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF(`Jurnal ${jenisLabel[jenis]}`,["No","Tanggal","Keterangan","Status"],filtered.map(h=>[h.nomor,h.tanggal,h.keterangan,h.status]));onToast("PDF siap!","success");}}
        />
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
        <h3 className="font-bold text-slate-700 mb-4">✏️ Input Jurnal Baru</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1 block">Tanggal *</label>
            <input type="date" value={formHeader.tanggal} onChange={e=>setFormHeader({...formHeader,tanggal:e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-500 mb-1 block">Keterangan *</label>
            <input value={formHeader.keterangan} onChange={e=>setFormHeader({...formHeader,keterangan:e.target.value})} placeholder="Deskripsi transaksi..." className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
        </div>
        <div className="space-y-3 mb-4">
          {rows.map((row,i) => (
            <div key={i} className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500">Baris {i+1}</span>
                <button onClick={()=>removeRow(i)} className="text-red-400 hover:text-red-600 w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center">✕</button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="col-span-2">
                  <select value={row.kodeAkun} onChange={e=>updateRow(i,"kodeAkun",e.target.value)} className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                    <option value="">-- Pilih Akun --</option>
                    {coa.map(a=><option key={a.kode} value={a.kode}>{a.kode} - {a.nama}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <input value={row.keterangan} onChange={e=>updateRow(i,"keterangan",e.target.value)} placeholder="Keterangan baris..." className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"/>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Debit (Rp)</label>
                  <input type="number" value={row.debit} onChange={e=>updateRow(i,"debit",e.target.value)} placeholder="0" className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs text-right focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"/>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Kredit (Rp)</label>
                  <input type="number" value={row.kredit} onChange={e=>updateRow(i,"kredit",e.target.value)} placeholder="0" className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs text-right focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"/>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-between text-xs font-bold text-slate-600 px-1">
            <span>Total D: <span className="text-emerald-700">{fmtNum(totalD)}</span></span>
            <span>Total K: <span className="text-red-600">{fmtNum(totalK)}</span></span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <button onClick={addRow} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium">+ Tambah Baris</button>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-medium ${isBalance?"text-emerald-600":"text-red-600"}`}>{isBalance?"✓ Balance":`⚠ Selisih ${fmt(Math.abs(totalD-totalK))}`}</span>
            <button onClick={handleSubmit} className="px-5 py-2 text-white rounded-xl text-sm font-bold shadow-lg" style={{backgroundColor:btnColor}}>⬆ Posting</button>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b"><h3 className="font-bold text-slate-700">Riwayat ({filtered.length})</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50"><tr>{["No Jurnal","Tanggal","Keterangan","Status","Aksi"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-500">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(h=>(
                <tr key={h.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-blue-600">{h.nomor}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{h.tanggal}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{h.keterangan}</td>
                  <td className="px-4 py-3"><span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{h.status}</span></td>
                  <td className="px-4 py-3"><button onClick={()=>{setSelectedJ(h);setShowModal(true);}} className="text-xs text-blue-600 hover:text-blue-800 font-medium">Detail</button></td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400 text-sm">Belum ada data</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && selectedJ && (
        <Modal title={`Detail ${selectedJ.nomor}`} onClose={()=>setShowModal(false)} wide>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-slate-500">Nomor:</span> <span className="font-bold">{selectedJ.nomor}</span></div>
              <div><span className="text-slate-500">Tanggal:</span> <span className="font-bold">{selectedJ.tanggal}</span></div>
              <div className="col-span-2"><span className="text-slate-500">Keterangan:</span> <span className="font-bold">{selectedJ.keterangan}</span></div>
            </div>
            <table className="w-full text-xs">
              <thead className="bg-slate-50"><tr>{["Kode","Nama","Keterangan","Debit","Kredit"].map(h=><th key={h} className="px-3 py-2 text-left font-bold text-slate-500">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {details.filter(d=>d.idJurnal===selectedJ.id).map((d,i)=>{
                  const akun = coa.find(a=>a.kode===d.kodeAkun);
                  return <tr key={i}><td className="px-3 py-2 font-mono font-bold text-blue-600">{d.kodeAkun}</td><td className="px-3 py-2">{akun?.nama}</td><td className="px-3 py-2 text-slate-500">{d.keterangan}</td><td className="px-3 py-2 text-right font-mono">{d.debit>0?fmt(d.debit):"-"}</td><td className="px-3 py-2 text-right font-mono">{d.kredit>0?fmt(d.kredit):"-"}</td></tr>;
                })}
              </tbody>
            </table>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── BUKU BESAR ─────────────────────────────────────────────
function BukuBesarPage({ coa, headers, details, onToast }) {
  const [sel, setSel] = useState(coa[0]?.kode||"");
  const postedIds = headers.filter(h=>h.status==="Posted").map(h=>h.id);
  const akun = coa.find(a=>a.kode===sel);
  const txns = details.filter(d=>d.kodeAkun===sel&&postedIds.includes(d.idJurnal));
  let saldo = akun?.saldo||0;
  const rows = txns.map(d=>{
    const hdr = headers.find(h=>h.id===d.idJurnal);
    saldo = akun?.normal==="Debit" ? saldo+d.debit-d.kredit : saldo-d.debit+d.kredit;
    return {...d,hdr,saldoBerjalan:saldo};
  });
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Buku Besar</h1><p className="text-slate-500 text-sm">Rekap mutasi per akun</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["Tgl","No Jurnal","Ket","Debit","Kredit","Saldo"],rows.map(r=>[r.hdr?.tanggal,r.hdr?.nomor,r.keterangan,r.debit||0,r.kredit||0,r.saldoBerjalan]),`bb_${sel}.csv`);onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF(`Buku Besar - ${akun?.nama}`,["Tgl","No Jurnal","Ket","Debit","Kredit","Saldo"],rows.map(r=>[r.hdr?.tanggal,r.hdr?.nomor,r.keterangan,fmt(r.debit),fmt(r.kredit),fmt(r.saldoBerjalan)]));onToast("PDF siap!","success");}}
        />
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-5">
        <select value={sel} onChange={e=>setSel(e.target.value)} className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-72">
          {coa.map(a=><option key={a.kode} value={a.kode}>{a.kode} - {a.nama}</option>)}
        </select>
        {akun && <div className="mt-4 flex gap-3 flex-wrap">
          <div className="bg-blue-50 rounded-xl px-4 py-3"><div className="text-xs text-blue-500">Saldo Awal</div><div className="text-sm font-black text-blue-800">{fmt(akun.saldo)}</div></div>
          <div className="bg-violet-50 rounded-xl px-4 py-3"><div className="text-xs text-violet-500">Saldo Akhir</div><div className="text-sm font-black text-violet-800">{fmt(rows.length>0?rows[rows.length-1].saldoBerjalan:akun.saldo)}</div></div>
          <div className="bg-emerald-50 rounded-xl px-4 py-3"><div className="text-xs text-emerald-500">Transaksi</div><div className="text-sm font-black text-emerald-800">{rows.length}</div></div>
        </div>}
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50"><tr>{["Tanggal","No Jurnal","Keterangan","Debit","Kredit","Saldo"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-500">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-50">
              <tr className="bg-blue-50"><td colSpan={5} className="px-4 py-2.5 text-xs font-bold text-blue-700">Saldo Awal</td><td className="px-4 py-2.5 text-right text-xs font-bold font-mono text-blue-700">{fmt(akun?.saldo)}</td></tr>
              {rows.map((r,i)=>(
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-xs text-slate-600">{r.hdr?.tanggal}</td>
                  <td className="px-4 py-3 font-mono text-xs font-bold text-blue-600">{r.hdr?.nomor}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{r.keterangan}</td>
                  <td className="px-4 py-3 text-right text-xs font-mono text-emerald-700">{r.debit>0?fmt(r.debit):"-"}</td>
                  <td className="px-4 py-3 text-right text-xs font-mono text-red-600">{r.kredit>0?fmt(r.kredit):"-"}</td>
                  <td className="px-4 py-3 text-right text-xs font-mono font-bold text-slate-800">{fmt(r.saldoBerjalan)}</td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400 text-sm">Belum ada transaksi</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── NERACA SALDO ───────────────────────────────────────────
function NeracaSaldoPage({ coa, headers, details, onToast }) {
  const sa = calculateSaldoAkun(coa, headers, details);
  const totD = sa.filter(a=>a.normal==="Debit").reduce((s,a)=>s+(a.saldoAkhir>0?a.saldoAkhir:0),0);
  const totK = sa.filter(a=>a.normal==="Kredit").reduce((s,a)=>s+(a.saldoAkhir>0?a.saldoAkhir:0),0);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Neraca Saldo</h1><p className="text-slate-500 text-sm">Trial Balance</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["Kode","Nama","Jenis","Normal","Debit","Kredit","Saldo"],sa.map(a=>[a.kode,a.nama,a.jenis,a.normal,a.totalDebit,a.totalKredit,a.saldoAkhir]),"neraca_saldo.csv");onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF("Neraca Saldo",["Kode","Nama","Jenis","Debit","Kredit","Saldo"],sa.map(a=>[a.kode,a.nama,a.jenis,fmt(a.totalDebit),fmt(a.totalKredit),fmt(a.saldoAkhir)]));onToast("PDF siap!","success");}}
        />
      </div>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"><div className="text-xs text-slate-500 mb-1">Total Debit</div><div className="text-xl font-black text-blue-600">{fmt(totD)}</div></div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"><div className="text-xs text-slate-500 mb-1">Total Kredit</div><div className="text-xl font-black text-red-600">{fmt(totK)}</div></div>
      </div>
      {Math.abs(totD-totK)<1 && <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-5 text-sm text-emerald-700 font-medium">✅ Neraca Saldo Balance</div>}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800 text-white"><tr>{["Kode","Nama Akun","Jenis","Normal","Total Debit","Total Kredit","Saldo Akhir"].map(h=><th key={h} className="px-4 py-3 text-left text-xs font-bold">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-50">
              {sa.map(a=>(
                <tr key={a.kode} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-blue-600">{a.kode}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{a.nama}</td>
                  <td className="px-4 py-3 text-xs"><span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{a.jenis}</span></td>
                  <td className="px-4 py-3 text-xs text-slate-500">{a.normal}</td>
                  <td className="px-4 py-3 text-right text-xs font-mono text-emerald-700">{a.totalDebit>0?fmt(a.totalDebit):"-"}</td>
                  <td className="px-4 py-3 text-right text-xs font-mono text-red-600">{a.totalKredit>0?fmt(a.totalKredit):"-"}</td>
                  <td className="px-4 py-3 text-right text-xs font-mono font-black text-slate-800">{fmt(Math.abs(a.saldoAkhir))}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-800 text-white"><tr><td colSpan={4} className="px-4 py-3 text-xs font-bold">TOTAL</td><td className="px-4 py-3 text-right text-xs font-bold font-mono">{fmt(totD)}</td><td className="px-4 py-3 text-right text-xs font-bold font-mono">{fmt(totK)}</td><td></td></tr></tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── LABA RUGI ──────────────────────────────────────────────
function LabaRugiPage({ coa, headers, details, onToast }) {
  const sa = calculateSaldoAkun(coa, headers, details);
  const pendOp   = sa.filter(a=>a.jenis==="Pendapatan"&&a.sub==="Pendapatan Operasional");
  const bebanPok = sa.filter(a=>a.jenis==="Beban"&&a.sub==="Beban Pokok");
  const bebanOp  = sa.filter(a=>a.jenis==="Beban"&&a.sub==="Beban Operasional");
  const pendNon  = sa.filter(a=>a.jenis==="Pendapatan"&&a.sub==="Pendapatan Non-Operasional");
  const bebanNon = sa.filter(a=>a.jenis==="Beban"&&a.sub==="Beban Non-Operasional");
  const totPend  = pendOp.reduce((s,a)=>s+a.saldoAkhir,0);
  const totHPP   = bebanPok.reduce((s,a)=>s+a.saldoAkhir,0);
  const labaKotor= totPend - totHPP;
  const totBOp   = bebanOp.reduce((s,a)=>s+a.saldoAkhir,0);
  const labaOp   = labaKotor - totBOp;
  const labaBersih = labaOp + pendNon.reduce((s,a)=>s+a.saldoAkhir,0) - bebanNon.reduce((s,a)=>s+a.saldoAkhir,0);
  const Row = ({label,value,indent,bold,isTotal,isSub}) => (
    <div className={`flex justify-between py-2 px-4 ${isTotal?"bg-slate-800 text-white rounded-lg":isSub?"bg-slate-50 border-t border-slate-200":""}`}>
      <span className={`text-sm ${indent?"pl-4 text-slate-600":bold?"font-bold text-slate-800":""} ${isTotal?"text-white font-black":""}`}>{label}</span>
      <span className={`text-sm font-mono ${bold||isTotal?"font-black":""} ${value<0?"text-red-600":isTotal?"text-white":"text-slate-800"}`}>{value!==undefined?fmt(value):""}</span>
    </div>
  );
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Laporan Laba Rugi</h1><p className="text-slate-500 text-sm">Periode Januari 2025</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["Uraian","Jumlah"],[["Total Pendapatan Op",totPend],["Total HPP",totHPP],["Laba Kotor",labaKotor],["Total Beban Op",totBOp],["Laba Operasional",labaOp],["Laba Bersih",labaBersih]],"laba_rugi.csv");onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF("Laporan Laba Rugi",["Uraian","Jumlah"],[...pendOp.map(a=>[a.nama,fmt(a.saldoAkhir)]),["Total Pendapatan",fmt(totPend)],["HPP",fmt(totHPP)],["Laba Kotor",fmt(labaKotor)],...bebanOp.filter(a=>a.saldoAkhir>0).map(a=>[a.nama,fmt(a.saldoAkhir)]),["Laba Operasional",fmt(labaOp)],["LABA BERSIH",fmt(labaBersih)]]);onToast("PDF siap!","success");}}
        />
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="bg-slate-800 text-white text-center py-6"><div className="font-black text-lg">PT. MAJU BERSAMA</div><div className="text-slate-300 text-sm">LAPORAN LABA RUGI</div><div className="text-slate-400 text-xs mt-1">Periode 31 Januari 2025</div></div>
        <div className="p-5 space-y-4">
          <div><div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2 px-4">Pendapatan Operasional</div>{pendOp.map(a=><Row key={a.kode} label={a.nama} value={a.saldoAkhir} indent/>)}<Row label="Total Pendapatan" value={totPend} bold isSub/></div>
          <div><div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2 px-4">HPP</div>{bebanPok.map(a=><Row key={a.kode} label={a.nama} value={a.saldoAkhir} indent/>)}<div className="bg-blue-50 rounded-xl"><Row label="LABA KOTOR" value={labaKotor} bold/></div></div>
          <div><div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2 px-4">Beban Operasional</div>{bebanOp.filter(a=>a.saldoAkhir>0).map(a=><Row key={a.kode} label={a.nama} value={a.saldoAkhir} indent/>)}<div className="bg-emerald-50 rounded-xl mt-2"><Row label="LABA USAHA" value={labaOp} bold/></div></div>
          <Row label="LABA BERSIH" value={labaBersih} isTotal/>
        </div>
      </div>
    </div>
  );
}

// ── PERUBAHAN MODAL ────────────────────────────────────────
function PerubahanModalPage({ coa, headers, details, onToast }) {
  const sa = calculateSaldoAkun(coa, headers, details);
  const modal = sa.find(a=>a.kode==="3-100");
  const laba_d= sa.find(a=>a.kode==="3-120");
  const prive = sa.find(a=>a.kode==="3-110");
  const pend  = sa.filter(a=>a.jenis==="Pendapatan").reduce((s,a)=>s+a.saldoAkhir,0);
  const beban = sa.filter(a=>a.jenis==="Beban").reduce((s,a)=>s+a.saldoAkhir,0);
  const labaBersih = pend - beban;
  const modalAwal  = (modal?.saldo||0) + (laba_d?.saldo||0);
  const modalAkhir = modalAwal + labaBersih - (prive?.saldoAkhir||0);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Laporan Perubahan Modal</h1><p className="text-slate-500 text-sm">Statement of Changes in Equity</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["Uraian","Jumlah"],[["Modal Awal",modalAwal],["Laba Bersih",labaBersih],["Prive",prive?.saldoAkhir||0],["Modal Akhir",modalAkhir]],"perubahan_modal.csv");onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF("Perubahan Modal",["Uraian","Jumlah"],[["Modal Awal",fmt(modalAwal)],["+Laba Bersih",fmt(labaBersih)],["-Prive",fmt(prive?.saldoAkhir||0)],["MODAL AKHIR",fmt(modalAkhir)]]);onToast("PDF siap!","success");}}
        />
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="bg-slate-800 text-white text-center py-6"><div className="font-black text-lg">PT. MAJU BERSAMA</div><div className="text-slate-300 text-sm">LAPORAN PERUBAHAN MODAL</div><div className="text-slate-400 text-xs mt-1">Periode 31 Januari 2025</div></div>
        <div className="p-8 max-w-lg mx-auto space-y-4">
          {[{label:"Modal Awal Periode",value:modalAwal,note:"Per 1 Januari 2025"},{label:"+ Laba Bersih",value:labaBersih,note:"Dari Laporan Laba Rugi"},{label:"- Prive / Penarikan",value:-(prive?.saldoAkhir||0),note:"Penarikan oleh pemilik"}].map((item,i)=>(
            <div key={i} className="flex items-center justify-between border-b border-dashed border-slate-200 pb-3">
              <div><div className="text-sm font-semibold text-slate-700">{item.label}</div><div className="text-xs text-slate-400">{item.note}</div></div>
              <div className={`text-sm font-black font-mono ${item.value<0?"text-red-600":"text-slate-800"}`}>{fmt(Math.abs(item.value))}</div>
            </div>
          ))}
          <div className="flex items-center justify-between bg-slate-800 text-white rounded-xl px-4 py-4">
            <div className="text-sm font-black">MODAL AKHIR</div>
            <div className="text-lg font-black font-mono">{fmt(modalAkhir)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── NERACA ─────────────────────────────────────────────────
function NeracaPage({ coa, headers, details, onToast }) {
  const sa = calculateSaldoAkun(coa, headers, details);
  const aL = sa.filter(a=>a.jenis==="Aset"&&a.sub==="Aset Lancar");
  const aT = sa.filter(a=>a.jenis==="Aset"&&a.sub==="Aset Tetap");
  const kL = sa.filter(a=>a.jenis==="Kewajiban"&&a.sub==="Kewajiban Lancar");
  const kP = sa.filter(a=>a.jenis==="Kewajiban"&&a.sub==="Kewajiban Jangka Panjang");
  const mL = sa.filter(a=>a.jenis==="Modal");
  const pend = sa.filter(a=>a.jenis==="Pendapatan").reduce((s,a)=>s+a.saldoAkhir,0);
  const bebn = sa.filter(a=>a.jenis==="Beban").reduce((s,a)=>s+a.saldoAkhir,0);
  const labaBersih = pend - bebn;
  const totAL = aL.reduce((s,a)=>s+a.saldoAkhir,0);
  const totAT = aT.reduce((s,a)=>s+(a.normal==="Debit"?a.saldoAkhir:-a.saldoAkhir),0);
  const totAset = totAL + totAT;
  const totKL = kL.reduce((s,a)=>s+a.saldoAkhir,0);
  const totKP = kP.reduce((s,a)=>s+a.saldoAkhir,0);
  const totModal = mL.reduce((s,a)=>s+(a.normal==="Kredit"?a.saldoAkhir:-a.saldoAkhir),0) + labaBersih;
  const totKM = totKL + totKP + totModal;
  const Sec = ({title,items,total}) => (
    <div className="mb-4">
      <div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2">{title}</div>
      {items.map(a=>(
        <div key={a.kode} className="flex justify-between py-1.5 px-2 hover:bg-slate-50 rounded-lg">
          <span className="text-sm text-slate-600 pl-3">{a.nama}</span>
          <span className={`text-sm font-mono ${a.sub?.includes("Akum")?"text-red-500":"text-slate-700"}`}>{a.sub?.includes("Akum")?`(${fmt(a.saldoAkhir)})`:fmt(a.saldoAkhir)}</span>
        </div>
      ))}
      <div className="flex justify-between py-2 px-2 border-t border-slate-200 mt-1">
        <span className="text-sm font-bold text-slate-700">Total {title}</span>
        <span className="text-sm font-black font-mono text-slate-800">{fmt(total)}</span>
      </div>
    </div>
  );
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Neraca</h1><p className="text-slate-500 text-sm">Balance Sheet — 31 Januari 2025</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["Kelompok","Uraian","Jumlah"],[...aL.map(a=>["Aset Lancar",a.nama,a.saldoAkhir]),["","Total Aset Lancar",totAL],["","Total Aset Tetap",totAT],["","TOTAL ASET",totAset],...kL.map(a=>["Kew Lancar",a.nama,a.saldoAkhir]),["","TOTAL KEW & MODAL",totKM]],"neraca.csv");onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF("Neraca",["Uraian","Jumlah"],[["Total Aset Lancar",fmt(totAL)],["Total Aset Tetap",fmt(totAT)],["TOTAL ASET",fmt(totAset)],["Total Kew Lancar",fmt(totKL)],["Total Kew JP",fmt(totKP)],["Total Modal",fmt(totModal)],["TOTAL KEW & MODAL",fmt(totKM)]]);onToast("PDF siap!","success");}}
        />
      </div>
      {Math.abs(totAset-totKM)<10&&<div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-5 text-sm text-emerald-700 font-medium">✅ Neraca Balance — Total Aset = Total Kewajiban + Modal</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="text-center font-black text-slate-700 mb-4 pb-3 border-b">ASET</div>
          <Sec title="Aset Lancar" items={aL} total={totAL}/>
          <Sec title="Aset Tetap"  items={aT} total={totAT}/>
          <div className="flex justify-between py-3 px-2 bg-slate-800 text-white rounded-xl mt-2">
            <span className="text-sm font-black">TOTAL ASET</span><span className="text-sm font-black font-mono">{fmt(totAset)}</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="text-center font-black text-slate-700 mb-4 pb-3 border-b">KEWAJIBAN & MODAL</div>
          <Sec title="Kewajiban Lancar"       items={kL} total={totKL}/>
          <Sec title="Kewajiban Jangka Panjang" items={kP} total={totKP}/>
          <div className="mb-4">
            <div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Modal</div>
            {mL.map(a=><div key={a.kode} className="flex justify-between py-1.5 px-2"><span className="text-sm text-slate-600 pl-3">{a.nama}</span><span className="text-sm font-mono text-slate-700">{fmt(a.saldoAkhir)}</span></div>)}
            <div className="flex justify-between py-1.5 px-2"><span className="text-sm text-slate-600 pl-3">Laba Bersih</span><span className="text-sm font-mono text-emerald-700">{fmt(labaBersih)}</span></div>
            <div className="flex justify-between py-2 px-2 border-t border-slate-200"><span className="text-sm font-bold text-slate-700">Total Modal</span><span className="text-sm font-black font-mono">{fmt(totModal)}</span></div>
          </div>
          <div className="flex justify-between py-3 px-2 bg-slate-800 text-white rounded-xl mt-2">
            <span className="text-sm font-black">TOTAL KEW & MODAL</span><span className="text-sm font-black font-mono">{fmt(totKM)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ARUS KAS ───────────────────────────────────────────────
function ArusKasPage({ coa, headers, details, onToast }) {
  const sa = calculateSaldoAkun(coa, headers, details);
  const kas  = sa.find(a=>a.kode==="1-100");
  const bank = sa.find(a=>a.kode==="1-110");
  const jpkH = headers.filter(h=>h.jenis==="JPK"&&h.status==="Posted");
  const jkkH = headers.filter(h=>h.jenis==="JKK"&&h.status==="Posted");
  const totalPen = jpkH.reduce((s,h)=>s+details.filter(d=>d.idJurnal===h.id&&(d.kodeAkun==="1-100"||d.kodeAkun==="1-110")).reduce((a,d)=>a+d.debit,0),0);
  const totalKel = jkkH.reduce((s,h)=>s+details.filter(d=>d.idJurnal===h.id&&(d.kodeAkun==="1-100"||d.kodeAkun==="1-110")).reduce((a,d)=>a+d.kredit,0),0);
  const netOp = totalPen - totalKel;
  const kasAwal = (kas?.saldo||0)+(bank?.saldo||0);
  const kasAkhir= kasAwal + netOp;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Laporan Arus Kas</h1><p className="text-slate-500 text-sm">Cash Flow Statement — Januari 2025</p></div>
        <ExportBtn
          onExportCSV={()=>{exportToCSV(["Uraian","Jumlah"],[["Total Penerimaan",totalPen],["Total Pengeluaran",totalKel],["Arus Kas Bersih",netOp],["Saldo Kas Awal",kasAwal],["Saldo Kas Akhir",kasAkhir]],"arus_kas.csv");onToast("CSV berhasil!","success");}}
          onExportPDF={()=>{exportToPDF("Laporan Arus Kas",["Uraian","Jumlah"],[["Total Penerimaan",fmt(totalPen)],["Total Pengeluaran",fmt(totalKel)],["Arus Kas Bersih",fmt(netOp)],["Saldo Kas Awal",fmt(kasAwal)],["SALDO KAS AKHIR",fmt(kasAkhir)]]);onToast("PDF siap!","success");}}
        />
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="bg-slate-800 text-white text-center py-6"><div className="font-black text-lg">PT. MAJU BERSAMA</div><div className="text-slate-300 text-sm">LAPORAN ARUS KAS — JANUARI 2025</div></div>
        <div className="p-6 max-w-2xl mx-auto space-y-6">
          <div>
            <div className="text-xs font-black text-slate-500 uppercase tracking-wider mb-3">I. Aktivitas Operasional</div>
            {jpkH.map(h=>{const amt=details.filter(d=>d.idJurnal===h.id&&(d.kodeAkun==="1-100"||d.kodeAkun==="1-110")).reduce((s,d)=>s+d.debit,0);return amt>0?(<div key={h.id} className="flex justify-between py-2 px-4 hover:bg-slate-50 rounded-lg"><span className="text-sm text-slate-600 pl-3">{h.keterangan}</span><span className="text-sm font-mono text-emerald-700">+{fmt(amt)}</span></div>):null;})}
            {jkkH.map(h=>{const amt=details.filter(d=>d.idJurnal===h.id&&(d.kodeAkun==="1-100"||d.kodeAkun==="1-110")).reduce((s,d)=>s+d.kredit,0);return amt>0?(<div key={h.id} className="flex justify-between py-2 px-4 hover:bg-slate-50 rounded-lg"><span className="text-sm text-slate-600 pl-3">{h.keterangan}</span><span className="text-sm font-mono text-red-600">-{fmt(amt)}</span></div>):null;})}
            <div className={`flex justify-between py-3 px-4 rounded-xl mt-2 ${netOp>=0?"bg-emerald-50":"bg-red-50"}`}>
              <span className="text-sm font-bold">Arus Kas Bersih Operasional</span>
              <span className={`text-sm font-black font-mono ${netOp>=0?"text-emerald-700":"text-red-700"}`}>{netOp>=0?"+":""}{fmt(netOp)}</span>
            </div>
          </div>
          <div className="border-t-2 border-slate-200 pt-4 space-y-2">
            <div className="flex justify-between py-2 px-4"><span className="text-sm text-slate-600">Saldo Kas & Bank Awal</span><span className="text-sm font-mono font-bold">{fmt(kasAwal)}</span></div>
            <div className="flex justify-between py-3 px-4 bg-slate-800 text-white rounded-xl">
              <span className="text-sm font-black">SALDO KAS AKHIR</span><span className="text-sm font-black font-mono">{fmt(kasAkhir)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── PREDIKSI BAYES ─────────────────────────────────────────
function PrediksiPage({ onToast }) {
  const [tren, setTren] = useState("Naik");
  const [target, setTarget] = useState(90000000);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const hitung = useCallback(async () => {
    setLoading(true);
    await new Promise(r=>setTimeout(r,500));
    setResult(bayesPredictor(historisData, tren, target));
    setLoading(false);
  },[tren,target]);
  const probBg = result ? (result.pSukses>0.65?"from-emerald-500 to-emerald-600":result.pSukses>0.45?"from-amber-500 to-amber-600":"from-red-500 to-red-600") : "";
  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-black text-slate-800">Prediksi — Teorema Bayes</h1><p className="text-slate-500 text-sm">Probabilitas ketercapaian target penjualan</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h3 className="font-bold text-slate-700 mb-4">⚙️ Parameter</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-2 block">Target Penjualan (Rp)</label>
              <input type="number" value={target} onChange={e=>setTarget(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"/>
              <div className="text-xs text-slate-400 mt-1">= {fmt(target)}</div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-2 block">Tren Pasar</label>
              <div className="grid grid-cols-3 gap-2">
                {["Naik","Stabil","Turun"].map(t=>(
                  <button key={t} onClick={()=>setTren(t)} className={`py-3 rounded-xl text-sm font-bold transition-all ${tren===t?(t==="Naik"?"bg-emerald-500 text-white":t==="Stabil"?"bg-blue-500 text-white":"bg-red-500 text-white"):"bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                    {t==="Naik"?"📈":t==="Stabil"?"📊":"📉"} {t}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={hitung} disabled={loading} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm disabled:opacity-50">
              {loading?"🔄 Menghitung...":"🔮 Hitung Prediksi"}
            </button>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h3 className="font-bold text-slate-700 mb-4">📊 Data Historis</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {historisData.map(d=>(
              <div key={d.periode} className={`flex items-center justify-between p-2.5 rounded-xl ${d.tercapai?"bg-emerald-50":"bg-red-50"}`}>
                <div><div className="text-xs font-bold text-slate-700">{d.periode}</div><div className="text-xs text-slate-500">T:{fmt(d.target)} R:{fmt(d.realisasi)}</div></div>
                <div className="flex items-center gap-2"><span className={`text-xs px-2 py-0.5 rounded-full font-bold ${d.tren==="Naik"?"bg-emerald-100 text-emerald-700":d.tren==="Stabil"?"bg-blue-100 text-blue-700":"bg-red-100 text-red-700"}`}>{d.tren}</span><span>{d.tercapai?"✅":"❌"}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {result && (
        <div className="space-y-5">
          <div className={`bg-gradient-to-r ${probBg} rounded-2xl p-6 text-white`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm opacity-80 mb-1">Probabilitas Sukses</div>
                <div className="text-5xl font-black">{(result.pSukses*100).toFixed(1)}%</div>
                <div className="text-sm opacity-80 mt-2">{result.pSukses>0.65?"✅ Target kemungkinan TERCAPAI":result.pSukses>0.45?"⚠️ Perlu upaya ekstra":"❌ Risiko gagal tinggi"}</div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-70 mb-1">Probabilitas Gagal</div>
                <div className="text-3xl font-black">{(result.pGagal*100).toFixed(1)}%</div>
                <div className="mt-3 text-sm opacity-70">Proyeksi</div>
                <div className="text-lg font-bold">{fmt(Math.round(result.proyeksiRealisasi))}</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"><div className="text-xs text-slate-500 mb-1">Prior P(Sukses)</div><div className="text-xl font-black text-blue-600">{(result.prior.sukses*100).toFixed(1)}%</div><div className="text-xs text-slate-400">{result.detail.totalSukses}/{result.detail.totalData} bulan</div></div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"><div className="text-xs text-slate-500 mb-1">Likelihood Tren</div><div className="text-xl font-black text-violet-600">{(result.likelihood.trenSukses*100).toFixed(1)}%</div><div className="text-xs text-slate-400">P(Tren|Sukses)</div></div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"><div className="text-xs text-slate-500 mb-1">Rasio Target</div><div className={`text-xl font-black ${result.rasioTarget>=1?"text-emerald-600":"text-red-600"}`}>{(result.rasioTarget*100).toFixed(0)}%</div><div className="text-xs text-slate-400">Proyeksi vs Target</div></div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-700 mb-3">🔮 Formula Bayes</h3>
            <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300 space-y-1.5">
              <div className="text-emerald-400"># P(Sukses|Data) = P(Data|Sukses)×P(Sukses) / P(Data)</div>
              <div><span className="text-yellow-300">P(Sukses)</span> = {result.detail.totalSukses}/{result.detail.totalData} = {result.prior.sukses.toFixed(4)}</div>
              <div><span className="text-yellow-300">P(Tren={tren}|Sukses)</span> = {result.likelihood.trenSukses.toFixed(4)}</div>
              <div><span className="text-emerald-300 font-bold">P(Sukses|Data)</span> = {(result.pSukses*100).toFixed(2)}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── SKEMA DB ───────────────────────────────────────────────
function SkemaDBPage({ onToast }) {
  const tables = [
    {nama:"chart_of_accounts",desc:"Daftar akun keuangan (COA)",cols:["kode_akun PK","nama_akun","jenis_akun","sub_jenis","saldo_normal","saldo_awal","aktif"]},
    {nama:"jurnal_header",desc:"Header tiap transaksi jurnal",cols:["id_jurnal PK","nomor_jurnal","tanggal","jenis_jurnal","keterangan","status","dibuat_oleh"]},
    {nama:"jurnal_detail",desc:"Baris debit/kredit transaksi",cols:["id_detail PK","id_jurnal FK","kode_akun FK","keterangan","debit","kredit"]},
    {nama:"historis_penjualan",desc:"Data historis prediksi Bayes",cols:["id PK","periode","target_penjualan","realisasi","tren_pasar","tercapai"]},
  ];
  const views = ["v_buku_besar — JOIN jurnal_detail + header + COA","v_neraca_saldo — Agregasi saldo per akun"];
  const [copied,setCopied] = useState(false);
  const sqlSnippet = `CREATE DATABASE sia_db;\nCREATE TABLE chart_of_accounts (kode_akun VARCHAR(10) PRIMARY KEY, ...);\nCREATE TABLE jurnal_header (id_jurnal INT AUTO_INCREMENT PRIMARY KEY, ...);\nCREATE TABLE jurnal_detail (id_detail INT AUTO_INCREMENT PRIMARY KEY, id_jurnal INT FK, kode_akun VARCHAR(10) FK, ...);`;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
        <div><h1 className="text-2xl font-black text-slate-800">Skema Database MySQL</h1><p className="text-slate-500 text-sm">Struktur tabel, view, dan stored procedure</p></div>
        <button onClick={()=>{navigator.clipboard.writeText(sqlSnippet);setCopied(true);onToast("SQL disalin!","success");setTimeout(()=>setCopied(false),2000);}} className="px-4 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-xl text-sm font-medium">
          {copied?"✓ Tersalin":"📋 Salin SQL"}
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {tables.map(t=>(
          <div key={t.nama} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-slate-800 text-white px-4 py-3"><div className="font-black font-mono text-sm">🗄 {t.nama}</div><div className="text-xs text-slate-400">{t.desc}</div></div>
            <div className="p-4 space-y-1.5">
              {t.cols.map(c=>{const isPK=c.includes("PK"),isFK=c.includes("FK");return <div key={c} className="flex items-center gap-2 text-xs"><span className={`w-2 h-2 rounded-full flex-shrink-0 ${isPK?"bg-yellow-400":isFK?"bg-blue-400":"bg-slate-300"}`}/><span className="font-mono text-slate-700">{c.replace(" PK","").replace(" FK","")}</span>{isPK&&<span className="text-yellow-600 font-bold text-xs">PK</span>}{isFK&&<span className="text-blue-600 font-bold text-xs">FK</span>}</div>;})}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4">
        <h3 className="font-bold text-slate-700 mb-3">👁 Views</h3>
        <div className="space-y-2">
          {views.map(v=><div key={v} className="bg-violet-50 border border-violet-100 rounded-xl p-3 text-sm font-mono text-violet-800">{v}</div>)}
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h3 className="font-bold text-slate-700 mb-3">⚙ Stored Procedure</h3>
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm font-mono text-emerald-800">sp_posting_jurnal(p_id_jurnal) — Validasi balance D=K lalu POST jurnal</div>
        <div className="mt-4 bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300">
          <div className="text-slate-500">{`-- ERD`}</div>
          <div><span className="text-blue-400">chart_of_accounts</span> <span className="text-slate-500">1:N</span></div>
          <div className="pl-4">└─ <span className="text-violet-400">jurnal_detail</span> <span className="text-slate-500">N:1</span></div>
          <div className="pl-8">└─ <span className="text-emerald-400">jurnal_header</span></div>
        </div>
      </div>
    </div>
  );
}

// ── ACCESS DENIED ──────────────────────────────────────────
function AccessDenied({ role }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
      <div className="text-6xl mb-4">🚫</div>
      <h2 className="text-xl font-black text-slate-800 mb-2">Akses Ditolak</h2>
      <p className="text-slate-500 text-sm max-w-xs">Role <span className="font-bold text-slate-700">{role}</span> tidak memiliki akses ke halaman ini.</p>
    </div>
  );
}

// ── MOBILE TOP BAR ─────────────────────────────────────────
function MobileTopBar({ user, onOpen, activePage }) {
  const cur = navItems.find(n=>n.id===activePage);
  return (
    <div className="fixed top-0 left-0 right-0 z-30 bg-slate-900 text-white flex items-center gap-3 px-4 py-3 shadow-lg md:hidden">
      <button onClick={onOpen} className="w-9 h-9 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center">☰</button>
      <div className="flex-1 min-w-0"><div className="text-xs font-black text-blue-400">SIA Pro</div><div className="text-xs text-slate-400 truncate">{cur?.label||"Dashboard"}</div></div>
      <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${user.warna} flex items-center justify-center text-xs`}>{user.avatar}</div>
    </div>
  );
}

// ── MAIN APP ───────────────────────────────────────────────
export default function SIAApp() {
  const [user, setUser]       = useState(null);
  const [page, setPage]       = useState("dashboard");
  const [collapsed, setCol]   = useState(false);
  const [mobileOpen, setMob]  = useState(false);
  const [coa]                 = useState(initialCOA);
  const [headers, setHeaders] = useState(initialJurnalHeaders);
  const [details, setDetails] = useState(initialJurnalDetails);
  const [toast, setToast]     = useState(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const showToast = useCallback((msg, type="info") => setToast({ msg, type, k: Date.now() }), []);
  const addJurnal = useCallback((h, d) => { setHeaders(p=>[...p,h]); setDetails(p=>[...p,...d]); }, []);

  const nav = (id) => {
    const allowed = ROLE_ACCESS[user?.role]||[];
    if (allowed.includes(id)) { setPage(id); setMob(false); }
    else showToast("Akses ditolak untuk role Anda.","error");
  };

  if (!user) return <LoginPage onLogin={u=>{setUser(u);setPage("dashboard");}}/>;

  const allowed = ROLE_ACCESS[user.role]||[];
  const sw = collapsed ? 64 : 240;

  const renderPage = () => {
    if (!allowed.includes(page)) return <AccessDenied role={user.role}/>;
    const p = { coa, headers, details, onToast:showToast };
    switch(page) {
      case "dashboard":       return <Dashboard {...p} onNav={nav}/>;
      case "coa":             return <COAPage coa={coa} onToast={showToast}/>;
      case "jpk":             return <JurnalPage jenis="JPK" {...p} onAddJurnal={addJurnal}/>;
      case "jkk":             return <JurnalPage jenis="JKK" {...p} onAddJurnal={addJurnal}/>;
      case "ju":              return <JurnalPage jenis="JU"  {...p} onAddJurnal={addJurnal}/>;
      case "buku_besar":      return <BukuBesarPage {...p}/>;
      case "neraca_saldo":    return <NeracaSaldoPage {...p}/>;
      case "laba_rugi":       return <LabaRugiPage {...p}/>;
      case "perubahan_modal": return <PerubahanModalPage {...p}/>;
      case "neraca":          return <NeracaPage {...p}/>;
      case "arus_kas":        return <ArusKasPage {...p}/>;
      case "prediksi":        return <PrediksiPage onToast={showToast}/>;
      case "skema_db":        return <SkemaDBPage onToast={showToast}/>;
      default:                return <Dashboard {...p} onNav={nav}/>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <style>{`
        @keyframes slideIn{from{transform:translateX(80px);opacity:0}to{transform:translateX(0);opacity:1}}
        @keyframes slideInLeft{from{transform:translateX(-100%);opacity:0}to{transform:translateX(0);opacity:1}}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:#f1f5f9}
        ::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:10px}
      `}</style>

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar active={page} onNav={nav} collapsed={collapsed} onToggle={()=>setCol(!collapsed)} user={user} onLogout={()=>setUser(null)}/>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <MobileTopBar user={user} onOpen={()=>setMob(true)} activePage={page}/>
      </div>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden" onClick={()=>setMob(false)}>
          <div style={{animation:"slideInLeft .25s ease"}} onClick={e=>e.stopPropagation()}>
            <Sidebar active={page} onNav={nav} collapsed={false} onToggle={()=>setMob(false)} user={user} onLogout={()=>{setUser(null);setMob(false);}} isMobileDrawer/>
          </div>
          <div className="flex-1 bg-black/50"/>
        </div>
      )}

      {/* Main */}
      <main className="flex-1 min-h-screen overflow-y-auto" style={{marginLeft: isDesktop ? sw : 0}}>
        <div className="max-w-7xl mx-auto p-4 md:p-6 pt-16 md:pt-6">
          {renderPage()}
        </div>
      </main>

      {toast && <Toast key={toast.k} message={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
    </div>
  );
}
