/* Lhůtník: clickable demo engine, a static copy of the real app's demo (Base44: src/components/demo/*).
   Each page sets window.DEMO = { company: {name, industry}, people, assets, obligations } in the app's own data model;
   an obligation's `d` is its next deadline in days from today (null = no date yet). Nothing is saved or sent. */
(() => {
  const APP = "https://lhutnik-term-flow.base44.app";
  const D = window.DEMO;
  const embed = new URLSearchParams(location.search).has("embed");

  // lucide icons, as the app uses them
  const P = {
    calendarClock: '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
    flask: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    dash: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    calDays: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
    clip: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    boxes: '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3"/><path d="m17 16.5 4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15"/><path d="m12 8 4.74-2.85"/><path d="M12 13.5V8"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    dashed: '<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  };
  const ic = (k, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // dates (the app's src/lib/cz.js)
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const today = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
  const inDays = n => { const d = today(); d.setDate(d.getDate() + n); return iso(d); };
  const addMonths = (s, m) => { const d = parse(s), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + m); const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last)); return iso(d); };
  const daysUntil = s => s ? Math.round((parse(s) - today()) / 864e5) : null;
  const fmt = s => { if (!s) return "—"; const d = parse(s); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`; };
  const SOON = 30;
  const status = s => {
    if (!s) return { key: "todo", label: "Doplnit datum" };
    const n = daysUntil(s);
    return n < 0 ? { key: "overdue", label: "Po lhůtě" } : n <= SOON ? { key: "soon", label: "Blíží se" } : { key: "ok", label: "V pořádku" };
  };
  const badge = s => { const st = status(s); return `<span class="badge st-${st.key}"><i></i>${st.label}</span>`; };
  const CAT = { "Školení": "#0ea5e9", "Lékařská prohlídka": "#10b981", "Řidičské oprávnění": "#6366f1", "Vozidlo": "#f59e0b", "Revize zařízení": "#f97316",
    "Požární ochrana": "#ef4444", "Pojištění": "#8b5cf6", "Smlouva": "#64748b", "Jiné": "#14b8a6" };
  const catColor = c => CAT[c] || "#94a3b8";
  const CATEGORIES = Object.keys(CAT), PERSON_TYPES = ["HPP", "DPP", "DPČ", "Brigádník", "OSVČ"], ASSET_CATEGORIES = ["Vozidlo", "Stroj", "Požární technika", "IT", "Jiné"];
  const INTERVALS = [["0", "Bez opakování"], ["3", "Každé 3 měsíce"], ["6", "Každých 6 měsíců"], ["12", "Každý rok"], ["24", "Každé 2 roky"], ["60", "Každých 5 let"]];

  // state
  let uid = 100;
  const S = {
    company: D.company,
    people: D.people.map(p => ({ active: true, ...p })),
    assets: D.assets.map(a => ({ active: true, ...a })),
    obligations: D.obligations.map(o => ({ ...o, next_due_date: o.d == null ? null : inDays(o.d) })),
  };
  const NAV = [["prehled", "Přehled", "dash"], ["kalendar", "Kalendář", "calDays"], ["povinnosti", "Povinnosti", "clip"], ["lide", "Lidé", "users"], ["majetek", "Majetek", "boxes"]];
  let view = (location.hash.slice(1) || "prehled"), filter = "all", month = (() => { const d = today(); d.setDate(1); return d; })(), selected = null;
  if (!NAV.some(n => n[0] === view)) view = "prehled";

  const complete = id => { const o = S.obligations.find(x => x.id === id); if (!o) return; const base = o.next_due_date || iso(today()); o.last_done_date = iso(today()); o.next_due_date = o.interval_months ? addMonths(base, o.interval_months) : null; render(); };
  const remove = (list, id) => { S[list] = S[list].filter(x => x.id !== id); render(); };

  // pages
  const overview = () => {
    const c = { overdue: 0, soon: 0, ok: 0, todo: 0 };
    S.obligations.forEach(o => { c[status(o.next_due_date).key]++; });
    const cards = [["overdue", "Po lhůtě", "alert", "c-red"], ["soon", "Blíží se", "clock", "c-amber"], ["ok", "V pořádku", "checkCircle", "c-em"], ["todo", "Doplnit datum", "dashed", "c-slate"]];
    const up = S.obligations.filter(o => o.next_due_date).sort((a, b) => a.next_due_date.localeCompare(b.next_due_date)).slice(0, 6);
    return `<div class="stack lg">
      <div class="ph"><div><h1>Přehled</h1><p>Ukázková firma ${esc(S.company.name)} · ${esc(S.company.industry)}</p></div></div>
      <div class="stats">${cards.map(([k, l, i, cl]) => `<div class="card stat"><div class="ic ${cl}">${ic(i, "s5")}</div><div class="n">${c[k]}</div><div class="l">${l}</div></div>`).join("")}</div>
      <div class="card list-card"><div class="lc-head"><h2>Nejbližší lhůty</h2><button class="link" data-go="povinnosti">Všechny povinnosti ${ic("arrowRight", "s35")}</button></div>
        ${up.length ? `<ul class="rows hover">${up.map(o => { const d = daysUntil(o.next_due_date); return `<li>
          <div class="grow"><div class="ttl">${esc(o.title)}</div><div class="meta"><span class="cat"><span class="dot" style="background:${catColor(o.category)}"></span>${esc(o.category)}</span>${o.responsible_user ? `<span class="hide-sm">${esc(o.responsible_user)}</span>` : ""}</div></div>
          <div class="when"><div class="d">${fmt(o.next_due_date)}</div><div class="r">${d < 0 ? `přes ${-d} dní` : `za ${d} dní`}</div></div>
          <div class="hide-sm">${badge(o.next_due_date)}</div>
          <button class="btn btn-outline" data-done="${o.id}" title="Označit jako splněné">${ic("check", "s35")}Splněno</button></li>`; }).join("")}</ul>`
          : `<div class="empty"><div class="ei">${ic("dashed", "s5")}</div><h3>Zatím žádné lhůty</h3><p>Přidejte povinnost v sekci Povinnosti.</p></div>`}</div>
      <div class="tip"><div class="h">${ic("sparkles", "s4")}<h2>Co si v demu vyzkoušet</h2></div><ul>
        <li>Klikněte na „Splněno“ a termín se posune o další interval.</li><li>Přidejte si vlastní povinnost s termínem a odpovědnou osobou.</li><li>Upravte lidi a majetek, ať vidíte, jak jdou dohromady.</li></ul></div></div>`;
  };

  const obligations = () => {
    const F = [["all", "Vše"], ["overdue", "Po lhůtě"], ["soon", "Blíží se"], ["ok", "V pořádku"], ["todo", "Bez data"]];
    const vis = S.obligations.filter(o => filter === "all" || status(o.next_due_date).key === filter).sort((a, b) => (a.next_due_date || "9999").localeCompare(b.next_due_date || "9999"));
    return `<div class="stack">
      <div class="ph"><div><h1>Povinnosti</h1><p>Lhůty ukázkové firmy. Zkuste přidat nebo splnit libovolnou položku.</p></div><button class="btn btn-primary" data-new="o">${ic("plus", "s4")}Přidat povinnost</button></div>
      <div class="filters">${F.map(([k, l]) => `<button data-filter="${k}" class="${filter === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <div class="card list-card">${vis.length ? `<ul class="rows">${vis.map(o => `<li>
        <div class="grow"><div class="ttl">${esc(o.title)}</div><div class="meta"><span class="cat"><span class="dot" style="background:${catColor(o.category)}"></span>${esc(o.category)}</span>${o.responsible_user ? `<span class="hide-sm">${esc(o.responsible_user)}</span>` : ""}<span>${fmt(o.next_due_date)}</span></div></div>
        ${badge(o.next_due_date)}
        <div class="acts"><button class="btn btn-outline" data-done="${o.id}">${ic("check", "s35")}Splnit</button><button class="btn btn-ghost" data-edit="o:${o.id}" aria-label="Upravit">${ic("pencil", "s4")}</button><button class="btn btn-ghost del" data-del="obligations:${o.id}" aria-label="Smazat">${ic("trash", "s4")}</button></div></li>`).join("")}</ul>`
        : `<div class="empty"><div class="ei">${ic("check", "s5")}</div><h3>Nic tu není</h3><p>V tomto filtru nemáte žádné povinnosti.</p></div>`}</div></div>`;
  };

  const people = () => `<div class="stack">
    <div class="ph"><div><h1>Lidé</h1><p>Zaměstnanci a brigádníci ukázkové firmy.</p></div><button class="btn btn-primary" data-new="p">${ic("plus", "s4")}Přidat osobu</button></div>
    ${S.people.length ? `<div class="grid3">${S.people.map(p => { const n = S.obligations.filter(o => (o.linked_person_ids || []).includes(p.id)).length; return `<div class="card pcard">
      <div class="top"><div class="ava">${esc(p.full_name.slice(0, 1))}</div><div class="grow"><div class="nm">${esc(p.full_name)}</div><div class="ps">${esc(p.position || "Bez pozice")}</div></div><span class="chip">${esc(p.type)}</span></div>
      <div class="info">${p.team ? `<span>Tým: ${esc(p.team)}</span>` : ""}<span>${n} navázaných lhůt</span></div>${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
      <div class="acts"><button class="btn btn-outline" data-edit="p:${p.id}">${ic("pencil", "s35")}Upravit</button><button class="btn btn-ghost del" data-del="people:${p.id}" aria-label="Smazat">${ic("trash", "s4")}</button></div></div>`; }).join("")}</div>`
    : `<div class="card"><div class="empty"><div class="ei">${ic("users", "s5")}</div><h3>Zatím žádní lidé</h3><p>Přidejte první osobu, ať máte komu přiřadit lhůty.</p></div></div>`}</div>`;

  const assets = () => `<div class="stack">
    <div class="ph"><div><h1>Majetek</h1><p>Vozidla, stroje a vybavení, na která se vážou revize.</p></div><button class="btn btn-primary" data-new="a">${ic("plus", "s4")}Přidat majetek</button></div>
    ${S.assets.length ? `<div class="grid3">${S.assets.map(a => { const n = S.obligations.filter(o => (o.linked_asset_ids || []).includes(a.id)).length, who = S.people.find(p => p.id === a.responsible_person_id); return `<div class="card pcard">
      <div class="top" style="justify-content:space-between"><div class="grow"><div class="nm">${esc(a.name)}</div><div class="ps">${esc(a.category)}</div></div>${a.identifier ? `<span class="chip sq">${esc(a.identifier)}</span>` : ""}</div>
      <div class="info">${a.location ? `<span>${esc(a.location)}</span>` : ""}${who ? `<span>Odpovídá: ${esc(who.full_name)}</span>` : ""}<span>${n} navázaných lhůt</span></div>
      <div class="acts"><button class="btn btn-outline" data-edit="a:${a.id}">${ic("pencil", "s35")}Upravit</button><button class="btn btn-ghost del" data-del="assets:${a.id}" aria-label="Smazat">${ic("trash", "s4")}</button></div></div>`; }).join("")}</div>`
    : `<div class="card"><div class="empty"><div class="ei">${ic("boxes", "s5")}</div><h3>Zatím žádný majetek</h3><p>Přidejte stroj nebo vozidlo, ať k němu můžete navázat revizi.</p></div></div>`}</div>`;

  const calendar = () => {
    const by = {};
    S.obligations.forEach(o => { if (o.next_due_date) (by[o.next_due_date] ||= []).push(o); });
    const y = month.getFullYear(), m = month.getMonth(), offset = (month.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
    const key = d => `${y}-${pad(m + 1)}-${pad(d)}`, tkey = iso(today());
    const cells = [...Array(offset).fill(0), ...Array.from({ length: dim }, (_, i) => i + 1)];
    const count = cells.reduce((s, d) => s + (d ? (by[key(d)] || []).length : 0), 0);
    const name = month.toLocaleDateString("cs-CZ", { month: "long", year: "numeric" });
    const items = selected ? by[selected] || [] : [];
    return `<div class="stack">
      <div><h1 style="font-size:24px;font-weight:700">Kalendář</h1><p class="sub">Měsíční přehled všech lhůt ukázkové firmy.</p></div>
      <div class="calwrap"><div class="card cal">
        <div class="hd"><div><div class="mo">${name}</div><div class="cnt">${count} lhůt v tomto měsíci</div></div>
          <div class="nav"><button class="btn btn-outline sq" data-month="-1" aria-label="Předchozí měsíc">${ic("left", "s4")}</button><button class="btn btn-outline" data-month="0">Dnes</button><button class="btn btn-outline sq" data-month="1" aria-label="Další měsíc">${ic("right", "s4")}</button></div></div>
        <div class="wd">${["Po", "Út", "St", "Čt", "Pá", "So", "Ne"].map(d => `<div>${d}</div>`).join("")}</div>
        <div class="days">${cells.map(d => { if (!d) return "<div></div>"; const k = key(d), its = by[k] || []; return `<button class="day${selected === k ? " sel" : ""}${its.length ? " has" : ""}" data-day="${k}"><span class="num${k === tkey ? " today" : ""}">${d}</span>${its.slice(0, 2).map(o => `<span class="ev st-${status(o.next_due_date).key}">${esc(o.title)}</span>`).join("")}${its.length > 2 ? `<span class="more">+${its.length - 2} další</span>` : ""}</button>`; }).join("")}</div>
      </div><div class="card dayside">${selected ? `<h3>${fmt(selected)}</h3>${items.length ? `<ul>${items.map(o => { const st = status(o.next_due_date); return `<li><div class="r1"><span>${esc(o.title)}</span><span class="badge st-${st.key}">${st.label}</span></div>${o.category ? `<div class="c">${esc(o.category)}</div>` : ""}<button class="btn btn-outline" data-done="${o.id}">${ic("check", "s35")}Označit jako hotové</button></li>`; }).join("")}</ul>` : `<p>Na tento den nic nepřipadá.</p>`}`
        : `<h3>Vyberte den</h3><p>Klikněte na den v kalendáři a uvidíte lhůty, které na něj připadají.</p><p><button class="link" data-go="povinnosti" style="font-size:14px">Všechny povinnosti →</button></p>`}</div></div></div>`;
  };

  // dialogs (add / edit, and the "only in the full version" lock)
  const field = (id, label, html) => `<div><label for="${id}">${label}</label>${html}</div>`;
  const opts = (list, v) => list.map(x => { const [val, lab] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(val)}"${String(v) === String(val) ? " selected" : ""}>${esc(lab)}</option>`; }).join("");
  const dialog = html => { const ov = document.createElement("div"); ov.className = "ov"; ov.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html}</div>`;
    ov.addEventListener("click", e => { if (e.target === ov || e.target.closest("[data-close]")) ov.remove(); }); document.body.append(ov); ov.querySelector("input,select,button")?.focus(); return ov; };
  const openForm = (kind, id) => {
    const list = { o: "obligations", p: "people", a: "assets" }[kind], cur = id ? S[list].find(x => x.id === id) : null;
    let title, body;
    if (kind === "o") {
      const v = cur || { title: "", category: "Školení", next_due_date: "", interval_months: 12, responsible_user: "", notes: "" };
      title = cur ? "Upravit povinnost" : "Nová povinnost";
      body = field("f-title", "Název", `<input id="f-title" name="title" required placeholder="Např. Revize elektroinstalace" value="${esc(v.title)}">`)
        + `<div class="two">${field("f-cat", "Kategorie", `<select id="f-cat" name="category">${opts(CATEGORIES, v.category)}</select>`)}${field("f-due", "Další termín", `<input id="f-due" name="next_due_date" type="date" value="${esc(v.next_due_date || "")}">`)}</div>`
        + `<div class="two">${field("f-int", "Opakování", `<select id="f-int" name="interval_months">${opts(INTERVALS, v.interval_months ?? 0)}</select>`)}${field("f-resp", "Odpovědná osoba", `<input id="f-resp" name="responsible_user" placeholder="Kdo to hlídá" value="${esc(v.responsible_user || "")}">`)}</div>`
        + field("f-notes", "Poznámka", `<textarea id="f-notes" name="notes" rows="3">${esc(v.notes || "")}</textarea>`);
    } else if (kind === "p") {
      const v = cur || { full_name: "", type: "HPP", position: "", team: "", note: "" };
      title = cur ? "Upravit osobu" : "Nová osoba";
      body = field("f-name", "Jméno a příjmení", `<input id="f-name" name="full_name" required value="${esc(v.full_name)}">`)
        + `<div class="two">${field("f-type", "Typ úvazku", `<select id="f-type" name="type">${opts(PERSON_TYPES, v.type)}</select>`)}${field("f-pos", "Pozice", `<input id="f-pos" name="position" placeholder="Např. Automechanik" value="${esc(v.position || "")}">`)}</div>`
        + field("f-team", "Tým", `<input id="f-team" name="team" placeholder="Např. Dílna" value="${esc(v.team || "")}">`)
        + field("f-note", "Poznámka", `<textarea id="f-note" name="note" rows="3">${esc(v.note || "")}</textarea>`);
    } else {
      const v = cur || { name: "", category: "Stroj", identifier: "", location: "", responsible_person_id: "" };
      title = cur ? "Upravit majetek" : "Nový majetek";
      body = field("f-aname", "Název", `<input id="f-aname" name="name" required placeholder="Např. Vozík paletový" value="${esc(v.name)}">`)
        + `<div class="two">${field("f-acat", "Kategorie", `<select id="f-acat" name="category">${opts(ASSET_CATEGORIES, v.category)}</select>`)}${field("f-id", "Evidenční číslo", `<input id="f-id" name="identifier" placeholder="Např. VO-03" value="${esc(v.identifier || "")}">`)}</div>`
        + `<div class="two">${field("f-loc", "Umístění", `<input id="f-loc" name="location" placeholder="Např. Dílna" value="${esc(v.location || "")}">`)}${field("f-who", "Odpovědná osoba", `<select id="f-who" name="responsible_person_id">${opts([["", "Nikdo"], ...S.people.map(p => [p.id, p.full_name])], v.responsible_person_id || "")}</select>`)}</div>`;
    }
    const ov = dialog(`<h2>${title}</h2><form>${body}<div class="ft"><button type="button" class="btn btn-outline" data-close>Zrušit</button><button type="submit" class="btn btn-primary">Uložit</button></div></form>`);
    ov.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      if (kind === "o") { data.next_due_date = data.next_due_date || null; data.interval_months = Number(data.interval_months) || null; }
      if (kind === "a") data.responsible_person_id = data.responsible_person_id || null;
      if (cur) Object.assign(cur, data); else S[list].push({ id: `n${uid++}`, ...data });
      ov.remove(); render();
    });
  };
  const lockDialog = feature => dialog(`<h2>${esc(feature)} je jen v plné verzi</h2><p>V ukázce si můžete vyzkoušet přehled, kalendář, povinnosti, lidi a majetek. Ostatní části otevře vlastní účet.</p>
    <div class="ft"><button type="button" class="btn btn-outline" data-close>Zavřít</button><a class="btn btn-primary" href="${APP}/register" target="_top">Vytvořit účet</a></div>`);

  // shell
  const root = document.getElementById("demo");
  const shell = () => `<div class="frame">
    <header class="topbar"><div class="in"><div class="logo-tile">${ic("calendarClock", "s4")}</div><div class="brand">Lhůtník</div>
      <span class="pill-demo">${ic("flask", "s35")}Ukázkové prostředí</span>
      <div class="right">${embed ? "" : '<span data-lang-switch></span>'}<span class="who">${esc(S.company.name)}</span><a class="btn btn-primary btn-top" href="${APP}/register" target="_top">Vytvořit účet</a>
        <a class="btn btn-icon" href="${embed ? "../" : "./"}" target="_top" title="Ukončit demo" aria-label="Ukončit demo">${ic("logOut", "s4")}</a></div></div></header>
    <div class="body"><aside class="side"><nav>${NAV.map(([k, l, i]) => `<button class="nav-a${view === k ? " on" : ""}" data-go="${k}">${ic(i)}${l}</button>`).join("")}
      <div class="sec">Jen v plné verzi</div>${[["Záznamy", "file"], ["Nastavení firmy", "settings"]].map(([l, i]) => `<button class="nav-a locked" data-lock="${l}">${ic(i)}${l}${ic("lock", "s35 lock")}</button>`).join("")}</nav>
      <div class="foot">Ukázková data jsou smyšlená a nic se neukládá. Po obnovení stránky začnete znovu.</div></aside>
      <main class="page" id="page"></main></div>
    <nav class="bottom">${NAV.map(([k, l, i]) => `<button class="${view === k ? "on" : ""}" data-go="${k}">${ic(i, "s5")}<span>${l}</span></button>`).join("")}</nav></div>`;
  const PAGES = { prehled: overview, kalendar: calendar, povinnosti: obligations, lide: people, majetek: assets };
  const render = () => {
    root.innerHTML = shell();
    root.querySelector("#page").innerHTML = PAGES[view]();
  };
  root.addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (d.go) { view = d.go; history.replaceState(null, "", `#${view}`); render(); window.scrollTo(0, 0); }
    else if (d.done) complete(d.done);
    else if (d.filter) { filter = d.filter; render(); }
    else if (d.del) { const [l, id] = d.del.split(":"); remove(l, id); }
    else if (d.edit) { const [k, id] = d.edit.split(":"); openForm(k, id); }
    else if (d.new) openForm(d.new);
    else if (d.lock) lockDialog(d.lock);
    else if (d.month) { const n = Number(d.month); if (n) month.setMonth(month.getMonth() + n); else { month = today(); month.setDate(1); } selected = null; render(); }
    else if (d.day) { selected = d.day; render(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelector(".ov")?.remove(); });
  render();
})();
