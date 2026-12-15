(() => {
  const { owner, url: siteUrl } = window.SITE;
  const exts = window.EXTENSIONS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- icons (GNOME symbolic style) ---------- */
  const ICONS = {
    "panel-tint": '<path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 0 1-12 0C6 10.6 8.5 7.2 12 3z"/>',
    "alttab-list": '<rect x="4" y="4" width="16" height="4" rx="1.5"/><rect x="4" y="10" width="16" height="4" rx="1.5" opacity=".55"/><rect x="4" y="16" width="16" height="4" rx="1.5" opacity=".3"/>',
    "launch-or-focus": '<rect x="3" y="6" width="18" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 8l-4 5h3l-1 3 4-5h-3z"/>',
    "arch-up-to-date": '<path d="M12 3L4 20c3-1.7 5.5-2.6 8-2.6s5 .9 8 2.6z"/>',
    toptitle: '<rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="4" width="18" height="5" rx="2"/>',
    "rounded-windows-lite": '<path d="M4 20V12C4 6 6 4 12 4h8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  };
  const icon = (e) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[e.id] || ICONS.toptitle}</svg>`;

  /* ---------- links / commands ---------- */
  const installCmd = (ids) => `curl -fsSL ${siteUrl}/install.sh | bash -s -- ${ids.join(" ")}`;
  const repoUrl = (e) => `https://github.com/${owner}/${e.repo}`;
  const zipUrl = (e) => e.asset
    ? `${repoUrl(e)}/releases/latest/download/${e.asset}`
    : `${repoUrl(e)}/archive/refs/heads/${e.branch}.zip`;
  const shellText = (v) => v.length > 2 ? `GNOME ${v[0]} to ${v[v.length - 1]}` : `GNOME ${v.join(" and ")}`;

  const cmdBox = (cmd) => `
    <div class="cmd-box">
      <code>${esc(cmd)}</code>
      <button class="copy" type="button" data-copy="${esc(cmd)}" aria-label="Copy install command">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg>
        <span>Copy</span>
      </button>
    </div>`;

  /* ---------- mockups for extensions without screenshots ---------- */
  const bar = (inner, cls = "") => `<div class="m-bar ${cls}"><span class="m-act"><i></i><i></i><i></i></span>${inner}<span class="m-clock">Mon 22:52</span><span class="m-sys"><i></i><i></i><i></i></span></div>`;

  const MOCKS = {
    "panel-tint": () => `
      <div class="mock mock-tint" data-mock="tint">
        ${bar("", "tintable")}
        <div class="m-window"><div class="m-win-head"></div><div class="m-win-body"><i></i><i></i><i></i></div></div>
      </div>
      <div class="swatches" role="radiogroup" aria-label="Window colour">
        ${[["#f6d32d", "Yellow"], ["#c64600", "Orange"], ["#1c71d8", "Blue"], ["#ffffff", "White"], ["#241f31", "Dark"]]
          .map(([c, n], i) => `<button type="button" role="radio" aria-checked="${i === 1}" aria-label="${n}" style="--c:${c}" data-color="${c}"></button>`).join("")}
        <span class="muted">Pick a window colour</span>
      </div>`,

    "alttab-list": () => {
      const wins = [
        ["Firefox", "GNOME Shell Docs", "#e66100"],
        ["Text Editor", "README.md", "#26a269"],
        ["Terminal", "~/workspace", "#2e3436"],
        ["Files", "Downloads", "#3584e4"],
      ];
      return `
      <div class="mock mock-alttab" data-mock="alttab">
        ${bar("")}
        <div class="at-backdrop">
          ${wins.map(([a, , c], i) => `<div class="at-bgwin${i === 0 ? " on" : ""}" style="--c:${c}" data-i="${i}"><span>${esc(a)}</span></div>`).join("")}
        </div>
        <div class="at-list" role="listbox" aria-label="Open windows">
          ${wins.map(([a, t, c], i) => `
            <button type="button" class="at-row${i === 0 ? " on" : ""}" role="option" aria-selected="${i === 0}" data-i="${i}">
              <i style="--c:${c}"></i>
              <span class="at-app">${esc(a)}</span>
              <span class="at-win">${esc(t)}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="at-controls">
        <button type="button" class="at-next"><kbd>Alt</kbd><kbd>Tab</kbd><span>Next window</span></button>
      </div>`;
    },

    "launch-or-focus": () => {
      const apps = [["T", "Terminal", "#2e3436"], ["B", "Firefox", "#e66100"], ["E", "Files", "#3584e4"]];
      return `
      <div class="mock mock-lof" data-mock="lof">
        ${bar("")}
        <div class="lof-stage">
          ${apps.map(([, n, c], i) => `<div class="lof-win${i === 0 ? " on" : ""}" style="--c:${c}" data-i="${i}"><b>${n}</b></div>`).join("")}
        </div>
      </div>
      <div class="lof-keys">
        ${apps.map(([k, n], i) => `<button type="button" data-i="${i}" class="${i === 0 ? "on" : ""}"><kbd>Super</kbd><kbd>${k}</kbd><span>${n}</span></button>`).join("")}
      </div>`;
    },

    "arch-up-to-date": () => `
      <div class="mock mock-arch" data-mock="arch">
        ${bar('<span class="m-badge"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L4 20c3-1.7 5.5-2.6 8-2.6s5 .9 8 2.6z"/></svg><b>17</b></span>')}
        <div class="arch-menu">
          <div class="arch-row"><span>Pacman</span><b>12</b><i style="--p:0"></i></div>
          <div class="arch-row"><span>AUR</span><b>3</b><i style="--p:0"></i></div>
          <div class="arch-row"><span>Flatpak</span><b>2</b><i style="--p:0"></i></div>
          <button type="button" class="arch-go">Update all</button>
        </div>
      </div>`,

    toptitle: () => {
      const apps = [["Text Editor", "README.md", "#26a269"], ["Firefox", "GNOME Shell Docs", "#e66100"], ["Terminal", "~/workspace", "#2e3436"]];
      return `
      <div class="mock mock-tt" data-mock="tt">
        ${bar(`<span class="tt-title"><i style="--c:${apps[0][2]}"></i><b>${apps[0][0]}</b><span>${apps[0][1]}</span></span>`)}
        <div class="tt-wins">
          ${apps.map(([a, t, c], i) => `<button type="button" class="tt-win${i === 0 ? " on" : ""}" style="--c:${c}" data-app="${esc(a)}" data-title="${esc(t)}"><span></span>${esc(a)}</button>`).join("")}
        </div>
      </div>
      <p class="muted mock-hint">Click a window to focus it</p>`;
    },

    "rounded-windows-lite": () => `
      <div class="mock mock-rwl" data-mock="rwl" style="--r:18px">
        ${bar("")}
        <div class="rwl-stage">
          <div class="rwl-win rwl-back">
            <div class="rwl-head"><span>Files</span><i></i></div>
            <div class="rwl-body"><i></i><i></i></div>
          </div>
          <div class="rwl-win rwl-front">
            <div class="rwl-head"><span>Text Editor</span><i></i></div>
            <div class="rwl-body"><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>
      <div class="rwl-seg" role="radiogroup" aria-label="Corner radius">
        ${[[0, "Off"], [10, "Subtle"], [18, "Squircle"], [26, "Large"]]
          .map(([r, label], i) => `<button type="button" role="radio" aria-checked="${i === 2}" data-r="${r}">${label}</button>`).join("")}
      </div>`,
  };

  const visual = (e) => e.image
    ? `<figure class="shot"><img src="${e.image}" alt="${esc(e.name)} screenshot" loading="lazy" width="1920" height="1080"></figure>`
    : (MOCKS[e.id] ? MOCKS[e.id]() : "");

  /* ---------- render ---------- */
  $("#dock").innerHTML = exts.map((e) => `
    <a href="#${e.id}" style="--accent:${e.accent}">
      <span class="dock-icon">${icon(e)}</span><span class="dock-label">${esc(e.name)}</span>
    </a>`).join("");

  $("#extensions").innerHTML = exts.map((e, i) => `
    <article class="ext ${i % 2 ? "flip" : ""}" id="${e.id}" style="--accent:${e.accent}" data-accent="${e.accent}">
      <div class="ext-text">
        <div class="ext-head"><span class="ext-icon">${icon(e)}</span><h2>${esc(e.name)}</h2></div>
        <p class="ext-tagline">${esc(e.tagline)}</p>
        <p>${esc(e.description)}</p>
        <ul>${e.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="install">
          ${e.ego ? `<a class="btn" href="https://extensions.gnome.org${e.ego}" target="_blank" rel="noopener">Install from GNOME Extensions</a><span class="or">or from a terminal</span>` : ""}
          ${cmdBox(installCmd([e.id]))}
          <p class="links">
            <a href="${zipUrl(e)}">${e.asset ? "Download .zip" : "Download source .zip"}</a>
            <a href="${repoUrl(e)}" target="_blank" rel="noopener">Source on GitHub</a>
            <span class="muted">${shellText(e.shell)}</span>
          </p>
        </div>
      </div>
      <div class="ext-visual">${visual(e)}</div>
    </article>`).join("");

  document.querySelectorAll('[data-cmd="all"]').forEach((el) => (el.innerHTML = cmdBox(installCmd(exts.map((e) => e.id)))));

  /* ---------- copy ---------- */
  const toast = $("#toast");
  let toastT;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), 1800);
  };
  document.addEventListener("click", async (ev) => {
    const b = ev.target.closest("[data-copy]");
    if (!b) return;
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
    } catch {
      const t = document.createElement("textarea");
      t.value = b.dataset.copy; document.body.append(t); t.select(); document.execCommand("copy"); t.remove();
    }
    b.classList.add("done"); b.querySelector("span").textContent = "Copied";
    setTimeout(() => { b.classList.remove("done"); b.querySelector("span").textContent = "Copy"; }, 1600);
    showToast("Paste it in a terminal to install");
  });

  /* ---------- colour helpers ---------- */
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const tint = (el, color) => {
    el.style.setProperty("--bar-bg", color);
    el.classList.toggle("on-light", lum(color) > 0.4);
  };

  /* ---------- top bar: Panel Tint, live on the page ---------- */
  const topbar = $("#topbar");
  const io = new IntersectionObserver((entries) => {
    const vis = entries.filter((x) => x.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (vis) tint(topbar, vis.target.dataset.accent || "#141416");
  }, { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll(".ext, .hero, .how").forEach((s) => io.observe(s));
  addEventListener("scroll", () => topbar.classList.toggle("scrolled", scrollY > 8), { passive: true });

  /* ---------- clock ---------- */
  const clock = $("#clock");
  const tick = () => {
    const d = new Date();
    clock.textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + "  " +
      d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  };
  tick(); setInterval(tick, 15000);

  /* ---------- mock interactions ---------- */
  const tintMock = $('[data-mock="tint"]');
  if (tintMock) {
    const bar = $(".tintable", tintMock), win = $(".m-window", tintMock);
    const set = (c) => { tint(bar, c); win.style.setProperty("--win", c); win.classList.toggle("on-light", lum(c) > 0.4); };
    set("#c64600");
    tintMock.parentElement.querySelectorAll(".swatches button").forEach((b) => b.addEventListener("click", () => {
      b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", x === b));
      set(b.dataset.color);
    }));
  }

  const alttab = $('[data-mock="alttab"]');
  if (alttab) {
    const rows = [...alttab.querySelectorAll(".at-row")];
    const bgs = [...alttab.querySelectorAll(".at-bgwin")];
    let idx = 0;
    const select = (n) => {
      idx = (n + rows.length) % rows.length;
      rows.forEach((r, i) => {
        const on = i === idx;
        r.classList.toggle("on", on);
        r.setAttribute("aria-selected", on);
      });
      bgs.forEach((w, i) => w.classList.toggle("on", i === idx));
    };
    rows.forEach((r, i) => r.addEventListener("click", () => select(i)));
    const next = alttab.parentElement.querySelector(".at-next");
    if (next) next.addEventListener("click", () => select(idx + 1));
  }

  const rwl = $('[data-mock="rwl"]');
  if (rwl) {
    const btns = [...rwl.parentElement.querySelectorAll(".rwl-seg button")];
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.setAttribute("aria-checked", x === b));
      rwl.style.setProperty("--r", `${b.dataset.r}px`);
    }));
  }

  const lof = $('[data-mock="lof"]');
  if (lof) {
    const wins = lof.querySelectorAll(".lof-win"), keys = lof.parentElement.querySelectorAll(".lof-keys button");
    keys.forEach((k) => k.addEventListener("click", () => {
      const i = k.dataset.i;
      wins.forEach((w) => w.classList.toggle("on", w.dataset.i === i));
      keys.forEach((x) => x.classList.toggle("on", x === k));
    }));
  }

  const tt = $('[data-mock="tt"]');
  if (tt) {
    const title = $(".tt-title", tt);
    tt.querySelectorAll(".tt-win").forEach((w) => w.addEventListener("click", () => {
      tt.querySelectorAll(".tt-win").forEach((x) => x.classList.toggle("on", x === w));
      title.innerHTML = `<i style="--c:${w.style.getPropertyValue("--c")}"></i><b>${esc(w.dataset.app)}</b><span>${esc(w.dataset.title)}</span>`;
    }));
  }

  const arch = $('[data-mock="arch"]');
  if (arch) {
    const go = $(".arch-go", arch), badge = $(".m-badge b", arch);
    go.addEventListener("click", () => {
      if (go.disabled) return;
      go.disabled = true; go.textContent = "Updating…";
      const rows = arch.querySelectorAll(".arch-row");
      rows.forEach((r, i) => setTimeout(() => {
        r.querySelector("i").style.setProperty("--p", 1);
        setTimeout(() => { r.querySelector("b").textContent = "0"; r.classList.add("done"); }, 700);
      }, i * 600));
      setTimeout(() => {
        badge.textContent = "0"; go.textContent = "Up to date";
        setTimeout(() => {
          rows.forEach((r, i) => { r.classList.remove("done"); r.querySelector("i").style.setProperty("--p", 0); r.querySelector("b").textContent = [12, 3, 2][i]; });
          badge.textContent = "17"; go.textContent = "Update all"; go.disabled = false;
        }, 2500);
      }, rows.length * 600 + 800);
    });
  }
})();
