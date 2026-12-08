/* Lhůtník — clickable demo engine. Each demo page sets window.DEMO (fictional firm, deadlines, people) and loads this file.
   Deadlines are stored as "days from today", so the demo always looks current. Nothing is saved or sent anywhere. */
(() => {
  "use strict";
  const D = window.DEMO;
  const root = document.getElementById("demo");
  // ?embed: only the app, no page around it (the home page shows it in a frame, and the screenshots are taken this way)
  const EMBED = /[?&]embed\b/.test(location.search);
  if (EMBED) document.documentElement.classList.add("embed");
  if (!D || !root) return;

  const DAY = 864e5;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dateOf = d => new Date(today.getTime() + d * DAY);
  const fmt = d => { const x = dateOf(d); return `${x.getDate()}. ${x.getMonth() + 1}. ${x.getFullYear()}`; };
  const dny = n => n === 1 ? "den" : n >= 2 && n <= 4 ? "dny" : "dní";
  const state = d => d < 0 ? "late" : d <= 7 ? "week" : d <= 30 ? "month" : "ok";
  const label = d => {
    if (d < 0) return `po lhůtě ${-d} ${dny(-d)}`;
    if (d === 0) return "dnes";
    if (d === 1) return "zítra";
    if (d <= 30) return `za ${d} ${dny(d)}`;
    if (d < 70) { const w = Math.round(d / 7); return `za ${w} ${w <= 4 ? "týdny" : "týdnů"}`; }
    return `za ${Math.round(d / 30)} měs.`;
  };
  const GROUPS = { late: "Po lhůtě", week: "Tento týden", month: "Tento měsíc", ok: "V pořádku" };

  const items = D.items.map((it, i) => ({ id: i, ...it }));
  const people = D.people;
  const personOf = name => people.find(p => p.n === name);
  const initials = n => n.split(" ").map(w => w[0]).join("").slice(0, 2);
  const AV = ["#13796f", "#ef5b36", "#b08a00", "#7b62e0", "#1f6a9c", "#c2477a", "#3e8e41"];
  const sorted = () => [...items].sort((a, b) => a.d - b.d);
  const count = s => items.filter(it => state(it.d) === s).length;

  const ICONS = {
    prehled: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
    lhuty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    lide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-5-5.5"/></svg>',
    pripominky: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/></svg>',
  };

  /* ---------- skeleton ---------- */
  root.innerHTML = `
  <div class="app" role="application" aria-label="Ukázka aplikace Lhůtník">
    <div class="bar"><i></i><i></i><i></i><span>app.lhutnik · ${esc(D.firm)} · ukázka</span></div>
    <div class="shell">
      <nav class="side" role="tablist" aria-label="Části aplikace">
        <div class="brand">Lhůtník</div>
        <div class="firm">${esc(D.firm)}<br>${esc(D.place)}</div>
        <button class="tab" role="tab" data-v="prehled">${ICONS.prehled}<span>Přehled</span><em class="n" data-late></em></button>
        <button class="tab" role="tab" data-v="lhuty">${ICONS.lhuty}<span>Lhůty</span></button>
        <button class="tab" role="tab" data-v="lide">${ICONS.lide}<span>Lidé</span></button>
        <button class="tab" role="tab" data-v="pripominky">${ICONS.pripominky}<span>Připomínky</span></button>
        <div class="foot">Šablona: <b>${esc(D.obor)}</b><br>${items.length} hlídaných lhůt · ${people.length} lidí</div>
      </nav>
      <section class="view" id="v-prehled" role="tabpanel"></section>
      <section class="view" id="v-lhuty" role="tabpanel" hidden></section>
      <section class="view" id="v-lide" role="tabpanel" hidden></section>
      <section class="view" id="v-pripominky" role="tabpanel" hidden></section>
    </div>
  </div>
  <dialog id="dlg"></dialog>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const $ = s => root.querySelector(s);
  const views = ["prehled", "lhuty", "lide", "pripominky"];
  const go = v => {
    if (!views.includes(v)) v = "prehled";
    root.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", String(t.dataset.v === v)));
    views.forEach(x => { $("#v-" + x).hidden = x !== v; });
    if (location.hash.slice(1) !== v) history.replaceState(null, "", "#" + v);
  };
  root.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
    go(t.dataset.v);
    if (innerWidth <= 900 && !EMBED) root.querySelector(".app").scrollIntoView({ block: "start", behavior: "smooth" });
  }));

  let toastT;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600); };

  /* ---------- Přehled ---------- */
  const dppHot = people.filter(p => p.t === "DPP" && p.h >= 240);
  const mini = it => `<button class="mini" data-id="${it.id}"><b>${esc(it.n)}</b><span><em>${esc(it.w)}</em><span class="pill ${state(it.d)}">${label(it.d)}</span></span></button>`;
  const renderPrehled = () => {
    const s = sorted();
    const col = (key, c) => {
      const list = s.filter(it => state(it.d) === key);
      return `<div class="col" style="--c:${c}"><h3>${GROUPS[key]} · ${list.length}</h3>${list.length ? list.slice(0, 5).map(mini).join("") + (list.length > 5 ? `<button class="b" data-filter="${key}">+ dalších ${list.length - 5}</button>` : "") : '<p class="empty">Nic. Klid.</p>'}</div>`;
    };
    const nextSms = s.find(it => it.d >= 0 && it.d <= 14);
    $("#v-prehled").innerHTML = `
      <h2>Dobré ráno.</h2>
      <p class="sub">${esc(D.firm)} · ${fmt(0)} · co hoří, co se blíží a co je v pořádku.</p>
      <div class="tiles">
        <button class="tile t-late" data-filter="late"><b>${count("late")}</b><small>Po lhůtě</small><i>vyřešit hned</i></button>
        <button class="tile t-week" data-filter="week"><b>${count("week")}</b><small>Tento týden</small><i>do 7 dní</i></button>
        <button class="tile t-month" data-filter="month"><b>${count("month")}</b><small>Tento měsíc</small><i>do 30 dní</i></button>
        <button class="tile t-ok" data-filter="ok"><b>${count("ok")}</b><small>V pořádku</small><i>víc než měsíc</i></button>
      </div>
      ${dppHot.map(p => `<div class="alert"><span class="ic">!</span><div><b>${esc(p.n)} má odpracováno ${p.h} h z 300 h na DPP</b>
        <p>Do konce roku zbývá ${300 - p.h} h. Nad 300 h by dohoda musela být DPČ nebo HPP. Naplánujte směny s rezervou.</p>
        <button class="b" data-go="lide">Otevřít lidi</button></div></div>`).join("")}
      <div class="cols">${col("late", "var(--late)")}${col("week", "#d9870b")}${col("month", "#c9a100")}</div>
      ${nextSms ? `<p class="next">📱 Další připomínka: <b>${esc(nextSms.n)}</b> → SMS dostane ${esc(nextSms.w)} zítra v 7:00. <button class="b" data-sms="${nextSms.id}">Ukázat SMS</button></p>` : ""}`;
    root.querySelectorAll("[data-late]").forEach(e => { const n = count("late"); e.textContent = n || ""; e.hidden = !n; });
  };

  /* ---------- Lhůty ---------- */
  let fState = "all", fCat = "all", fText = "";
  const cats = [...new Set(items.map(it => it.c))];
  const renderLhuty = () => {
    const s = sorted();
    const chipS = (k, t) => `<button class="chip" data-s="${k}" aria-pressed="${fState === k}">${t}<span class="c">${k === "all" ? items.length : count(k)}</span></button>`;
    const chipC = (k, t) => `<button class="chip" data-c="${esc(k)}" aria-pressed="${fCat === k}">${esc(t)}</button>`;
    const list = s.filter(it => (fState === "all" || state(it.d) === fState) && (fCat === "all" || it.c === fCat)
      && (!fText || (it.n + " " + it.w + " " + it.c).toLowerCase().includes(fText)));
    $("#v-lhuty").innerHTML = `
      <h2>Lhůty</h2>
      <p class="sub">Klikněte na lhůtu: uvidíte detail, odpovědného člověka a tlačítkem „Provedeno“ založíte další termín.</p>
      <div class="filters" aria-label="Stav">${chipS("all", "Vše")}${chipS("late", "Po lhůtě")}${chipS("week", "Do 7 dní")}${chipS("month", "Do 30 dní")}${chipS("ok", "V pořádku")}</div>
      <div class="filters" aria-label="Oblast">${chipC("all", "Všechny oblasti")}${cats.map(c => chipC(c, c)).join("")}</div>
      <input class="search" type="search" placeholder="Hledat (např. ${esc(D.searchHint || "revize")})" value="${esc(fText)}" aria-label="Hledat lhůtu">
      <div class="list" id="rows">${list.length ? list.map(it => `
        <button class="row" data-id="${it.id}"><span class="what"><b>${esc(it.n)}</b><small>${esc(it.c)} · ${esc(it.p)}</small></span>
          <span class="who">${esc(it.w)}</span><span class="date">${fmt(it.d)}</span><span class="pill ${state(it.d)}">${label(it.d)}</span></button>`).join("")
        : '<p class="none">Tomuhle filtru nic neodpovídá.</p>'}</div>`;
    const inp = $("#v-lhuty .search");
    inp.addEventListener("input", () => { fText = inp.value.trim().toLowerCase(); const pos = inp.selectionStart; renderLhuty(); const n = $("#v-lhuty .search"); n.focus(); n.setSelectionRange(pos, pos); });
  };

  /* ---------- Lidé ---------- */
  let fType = "all";
  const renderLide = () => {
    const chip = (k, t) => `<button class="chip" data-t="${k}" aria-pressed="${fType === k}">${t}<span class="c">${k === "all" ? people.length : people.filter(p => p.t === k).length}</span></button>`;
    const list = people.filter(p => fType === "all" || p.t === fType);
    $("#v-lide").innerHTML = `
      <h2>Lidé</h2>
      <p class="sub">Zaměstnanci a jejich lhůty: prohlídky, průkazy, školení. U dohod Lhůtník hlídá roční limit hodin.</p>
      <div class="filters">${chip("all", "Všichni")}${chip("HPP", "HPP")}${chip("DPP", "DPP")}${chip("DPČ", "DPČ")}</div>
      <div class="people">${list.map(p => {
        const idx = people.indexOf(p);
        const own = sorted().filter(it => it.w === p.n).slice(0, 4);
        const docs = (p.docs || []).map(([n, d]) => ({ n, d }));
        const all = [...docs, ...own].sort((a, b) => a.d - b.d).slice(0, 4);
        let meter = "";
        if (p.t === "DPP") {
          const pct = Math.min(100, p.h / 3), hot = p.h >= 240;
          meter = `<div class="meter${hot ? " hot" : ""}"><div class="lab"><span>DPP v ${today.getFullYear()}</span><span>${p.h} / 300 h</span></div>
            <div class="track"><i style="width:${pct}%"></i></div>${hot ? `<p class="msg">⚠ Blíží se limit 300 h, zbývá ${300 - p.h} h.</p>` : ""}</div>`;
        } else if (p.t === "DPČ") {
          meter = `<div class="meter"><div class="lab"><span>DPČ · průměr týdně</span><span>${p.h} / 20 h</span></div><div class="track"><i style="width:${p.h * 5}%"></i></div></div>`;
        }
        return `<article class="person${p.t === "DPP" && p.h >= 240 ? " warn" : ""}">
          <header><span class="av" style="background:${AV[idx % AV.length]}">${esc(initials(p.n))}</span><div><h3>${esc(p.n)}</h3><div class="role">${esc(p.r)}</div></div><span class="ctype ${p.t}">${p.t}</span></header>
          ${meter}
          <ul class="duties">${all.map(x => `<li><span>${esc(x.n)}</span><span class="pill ${state(x.d)}">${label(x.d)}</span></li>`).join("") || "<li><span>Žádné osobní lhůty</span></li>"}</ul>
        </article>`;
      }).join("")}</div>`;
  };

  /* ---------- Připomínky ---------- */
  let remId = null, remMode = "sms";
  const smsText = it => {
    const when = it.d < 0 ? `je ${label(it.d)} (${fmt(it.d)})` : `vyprší ${fmt(it.d)} (${label(it.d)})`;
    return `LHŮTNÍK · ${D.short}: ${it.n} ${when}. Odpovídá: ${it.w}.`;
  };
  const renderRem = () => {
    const s = sorted();
    if (remId === null) remId = (s.find(it => it.d >= 0) || s[0]).id;
    const it = items[remId];
    const p = personOf(it.w) || { n: it.w };
    const digest = s.filter(x => x.d <= 30);
    $("#v-pripominky").innerHTML = `
      <h2>Připomínky</h2>
      <p class="sub">Takhle Lhůtník upozorní odpovědného člověka. Vyberte lhůtu a podívejte se na SMS nebo týdenní e-mail.</p>
      <div class="rem">
        <div class="picker">
          <label for="pick">Lhůta</label>
          <select id="pick">${s.map(x => `<option value="${x.id}"${x.id === remId ? " selected" : ""}>${esc(x.n)} · ${label(x.d)}</option>`).join("")}</select>
          <ul class="how">
            <li>Přijde s předstihem přímo odpovědnému člověku</li>
            <li>Kolik dní předem, si nastavíte (v ukázce 30, 14 a 3 dny)</li>
            <li>Po splnění stačí kliknout „Provedeno“ a další termín se založí sám</li>
            <li>Majitel vidí souhrn v e-mailu i v přehledu</li>
          </ul>
        </div>
        <div>
          <div class="seg" role="group" aria-label="Typ připomínky"><button data-m="sms" aria-pressed="${remMode === "sms"}">SMS</button><button data-m="mail" aria-pressed="${remMode === "mail"}">E-mail</button></div>
          ${remMode === "sms" ? `
          <div class="phone"><div class="scr">
            <div class="hd"><b>Lhůtník</b>SMS · ${esc(p.n)}</div>
            <div class="time">${it.d <= 3 ? "Dnes" : "Před 2 dny"} 7:00</div>
            <div class="sms">${esc(smsText(it))}</div>
            <div class="sms out">${esc(it.reply || "Zařídím 👍")}</div>
          </div></div>` : `
          <div class="mail">
            <div class="mh"><span>Od: <b>Lhůtník</b></span><span>Komu: <b>${esc(D.boss)}</b> (${esc(D.firm)})</span><span>Předmět: <b>Tento týden: ${count("late")} po lhůtě, ${count("week")} do 7 dní</b></span></div>
            <div class="mb"><h4>Dobré ráno.</h4>
              <p>Tady je, co Vás čeká v příštích 30 dnech:</p>
              ${digest.map(x => `<div class="it"><span>${esc(x.n)} · <small>${esc(x.w)}</small></span><span class="pill ${state(x.d)}">${label(x.d)}</span></div>`).join("")}
              <p style="margin-top:12px">Odpovědní lidé dostali SMS. Vše ostatní je v pořádku.</p>
              <a class="go" href="#lhuty" data-go="lhuty">Otevřít Lhůtník</a>
            </div>
          </div>`}
        </div>
      </div>`;
  };

  /* ---------- detail ---------- */
  const dlg = document.getElementById("dlg");
  const openDetail = id => {
    const it = items[id];
    const p = personOf(it.w);
    dlg.innerHTML = `<div class="dlg">
      <button class="x" data-close aria-label="Zavřít">×</button>
      <span class="pill ${state(it.d)}">${label(it.d)}</span>
      <h3>${esc(it.n)}</h3>
      <dl><dt>Oblast</dt><dd>${esc(it.c)}</dd><dt>Termín</dt><dd>${fmt(it.d)}</dd><dt>Opakuje se</dt><dd>${esc(it.p)}</dd>
        <dt>Odpovídá</dt><dd>${esc(it.w)}${p ? ` · ${esc(p.r)}` : ""}</dd>${it.note ? `<dt>Poznámka</dt><dd>${esc(it.note)}</dd>` : ""}
        <dt>Příloha</dt><dd>${esc(it.att || "protokol z minula.pdf")}</dd></dl>
      <div class="acts"><button class="b pri" data-done="${it.id}">✓ Provedeno</button><button class="b" data-sms="${it.id}">Ukázat připomínku</button><button class="b" data-close>Zavřít</button></div>
    </div>`;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  };
  const closeDlg = () => { if (dlg.open) dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
  dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });

  const all = () => { renderPrehled(); renderLhuty(); renderLide(); renderRem(); };

  /* ---------- one click handler for everything ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("button, a");
    if (!t || !(root.contains(t) || dlg.contains(t))) return;
    const ds = t.dataset;
    if (ds.close !== undefined) return closeDlg();
    if (ds.id !== undefined) return openDetail(+ds.id);
    if (ds.filter) { fState = ds.filter; fCat = "all"; fText = ""; renderLhuty(); go("lhuty"); return; }
    if (ds.s) { fState = ds.s; renderLhuty(); return; }
    if (ds.c) { fCat = ds.c; renderLhuty(); return; }
    if (ds.t) { fType = ds.t; renderLide(); return; }
    if (ds.m) { remMode = ds.m; renderRem(); return; }
    if (ds.go) { e.preventDefault(); go(ds.go); return; }
    if (ds.sms !== undefined) { remId = +ds.sms; remMode = "sms"; closeDlg(); renderRem(); go("pripominky"); return; }
    if (ds.done !== undefined) {
      const it = items[+ds.done];
      it.d = Math.max(it.d, 0) + (it.e || 365);
      closeDlg(); all();
      toast(`Provedeno. Další termín: ${fmt(it.d)}`);
    }
  });
  root.addEventListener("change", e => { if (e.target.id === "pick") { remId = +e.target.value; renderRem(); } });
  addEventListener("hashchange", () => go(location.hash.slice(1)));

  all();
  go(location.hash.slice(1));
  // ?embed&open=N: start with deadline N's detail open (used for the home page's screenshot of a finished revision)
  const opened = EMBED && location.search.match(/[?&]open=(\d+)/);
  if (opened && items[+opened[1]]) { openDetail(+opened[1]); document.activeElement.blur(); }
})();
