const PROJECTS = [
  {
    name: "K² — Classroom Attendance Proposal System",
    domain: "ai",
    tag: "COMPUTER VISION · KUCET",
    summary: "Asynchronous multi-face classroom sweep workflow with YuNet + SFace 128-D embeddings, ECDSA class packs, AES-256-GCM backups, and 289 passing backend tests (+16 E2E, 53 Flutter).",
    caveat: "15 backend tests depend on approved eval/model artifacts; institutional MFA & release approval remain open.",
    stack: "Python 3.12 · FastAPI · Flutter · Next.js 15 · OpenCV · ONNX Runtime",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/K-Squared-Face-Recognition-Attendance-System" },
      { label: "Wiki", url: "https://github.com/Koushik-Katkam/K-Squared-Face-Recognition-Attendance-System/wiki" },
      { label: "Admin Console", url: "https://k-squared-face-recognition-attendan.vercel.app/" },
    ],
  },
  {
    name: "SchemaSense",
    domain: "ai",
    tag: "DATA GOVERNANCE · PYTHON + RUST",
    summary: "Multi-cloud database intelligence with 12-state LangGraph orchestration, Rust/PyO3 + Python AST SQLGuard read-only boundary, PyJWT OIDC/JWKS, and default-deny tenant RBAC.",
    stack: "Python 3.11+ · Rust · PyO3 · FastAPI · LangGraph · Streamlit · PostgreSQL",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/schemasense" },
      { label: "Streamlit Demo", url: "https://neural-nexus-schemasense-n9aixu78zu8ebbbahcvvhc.streamlit.app/" },
    ],
  },
  {
    name: "ResQ — Move · Protect · Act",
    domain: "security",
    tag: "SAFETY & PRIVACY · CO-AUTHORED",
    summary: "Evidence-first women's safety platform with solar daylight corridor intelligence, AES-256-GCM encrypted SQLite vault, and statutory escalation workflows (293/293 tests across 55 suites).",
    caveat: "Co-authored with Vyshnavi Nagavelli. Zero cloud telemetry.",
    stack: "TypeScript · React Native · Expo · Fastify · SQLite · MapLibre · Gemini",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/Vyshuuu-Unified-Women-Safety-Action-Platform" },
      { label: "Wiki", url: "https://github.com/Koushik-Katkam/Vyshuuu-Unified-Women-Safety-Action-Platform/wiki" },
      { label: "Co-author", url: "https://github.com/nagavellivyshnavi" },
    ],
  },
  {
    name: "GuardAI",
    domain: "security",
    tag: "CYBERSECURITY · TELEMETRY",
    summary: "URL threat intelligence and TLS/DNS scanner with pinned-IP SSRF protection (20-vector test suite), Three.js WebGL globe, and explicit INCONCLUSIVE abstention policy (80 Vitest + 11 E2E).",
    stack: "Next.js 16 · TypeScript · Prisma · PostgreSQL · Three.js · GLSL · Docker",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/guardai" },
      { label: "Live Demo", url: "https://guardai-six.vercel.app" },
      { label: "Wiki", url: "https://github.com/Koushik-Katkam/guardai/wiki" },
    ],
  },
  {
    name: "Walkscope",
    domain: "security",
    tag: "GEOSPATIAL · ZERO TELEMETRY",
    summary: "Pedestrian navigation measuring verifiable Route Context Coverage (0 to 100%) using OSM opening hours at projected arrival, local SQLite, and Fastify caching (253/253 tests, 13 CI jobs).",
    stack: "React Native · Expo · TypeScript · Fastify · MapLibre · SQLite · PostGIS",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/Walkscope" },
    ],
  },
  {
    name: "CycloneSense",
    domain: "ai",
    tag: "EARTH OBSERVATION · RESEARCH PROTOTYPE",
    summary: "Multi-source tropical cyclone telemetry ingestion (NOAA GOES, NetCDF4/HDF5) with PyTorch Grad-CAM interpretability and Rust/PyO3 SIMD core (84 backend + 8 E2E tests).",
    caveat: "Co-authored with Varshini Akula and Nivedan Katkam. Research prototype; image-only raster inputs use synthetic proxy data.",
    stack: "Python · Rust · PyO3 · PyTorch · FastAPI · NetCDF4 · HDF5 · xarray",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/cyclonesense" },
      { label: "Release v1.0.0", url: "https://github.com/Koushik-Katkam/cyclonesense/releases/tag/v1.0.0" },
    ],
  },
  {
    name: "NoticeSync",
    domain: "ai",
    tag: "DOCUMENT RAG · CALENDAR EXPORT",
    summary: "Converts university circulars and syllabi into structured `.ics` schedules with Supabase pgvector RAG, temporal conflict resolution, and human review gating (144 tests / 38 suites).",
    caveat: "Evaluated on 11 synthetic circulars; automatic Google Calendar sync is not implemented.",
    stack: "Next.js 16 · TypeScript · Supabase pgvector · Vercel AI SDK · Tesseract.js",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/NoticeSync" },
      { label: "Live Demo", url: "https://notice-sync.vercel.app" },
    ],
  },
  {
    name: "KinexMed",
    domain: "mobile",
    tag: "EDGE CLINICAL MOTION · ANDROID",
    summary: "On-device physical rehabilitation observation using MediaPipe Tasks Vision, CameraX, One-Euro filtering, and clinician REST console (87 tests across backend, Android, and web).",
    caveat: "Assistive observation prototype with zero stored camera frames; not a substitute for clinical diagnosis.",
    stack: "Kotlin · Android SDK · MediaPipe · CameraX · FastAPI · React",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/KinexMed" },
      { label: "APK v1.0.0", url: "https://github.com/Koushik-Katkam/KinexMed/releases/tag/v1.0.0" },
    ],
  },
  {
    name: "BuildMart",
    domain: "mobile",
    tag: "MARKETPLACE MONOREPO",
    summary: "Construction-materials procurement platform uniting Next.js 15 web, FastAPI backend, and Flutter mobile client with 59 passing backend API tests.",
    stack: "Next.js 15 · FastAPI · Flutter · Dart · Turborepo · pnpm",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/BuildMart" },
      { label: "APK v2.0.0", url: "https://github.com/Koushik-Katkam/BuildMart/releases/tag/v2.0.0" },
    ],
  },
  {
    name: "StreetSense",
    domain: "mobile",
    tag: "MOBILE SENSING · PROTOTYPE",
    summary: "Selective multi-expert Android sensor pipeline (accelerometer, gyroscope, GPS, ambient light, camera) escalating only on ambiguous evidence (16 passing tests).",
    caveat: "Edge-vision weights are not pre-packaged; vision expert safely reports UNAVAILABLE when absent.",
    stack: "Kotlin · Jetpack Compose · CameraX · FastAPI · PostGIS",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/streetsense" },
      { label: "Release v1.0.0", url: "https://github.com/Koushik-Katkam/streetsense/releases/tag/v1.0.0" },
    ],
  },
  {
    name: "Restaurant Ecosystem",
    domain: "mobile",
    tag: "TURBOREPO · 4 LIVE BRANDS",
    summary: "Four-brand restaurant platform monorepo featuring digital menus, portion pricing, reservations, Clerk authentication, and Firestore persistence.",
    caveat: "Co-authored with Vyshnavi Nagavelli.",
    stack: "Next.js 16 · React · Turborepo · Tailwind CSS · Clerk · Firestore",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/restaurant-ecosystem" },
      { label: "Sampradaya", url: "https://sampradaya-multicuisine-family-rest.vercel.app/" },
      { label: "Co-author", url: "https://github.com/nagavellivyshnavi" },
    ],
  },
  {
    name: "HealX",
    domain: "mobile",
    tag: "ACCESSIBILITY · BILINGUAL",
    summary: "Bilingual English/Telugu healthcare-facility navigation prototype built for SFIC Level 3 with TTS, high-contrast modes, and offline Demo Mode.",
    caveat: "Uses simulated sample facility records; does not provide medical diagnosis or emergency dispatch.",
    stack: "Next.js · TypeScript · Supabase · Google Gemini API · Tailwind CSS",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/HealX" },
      { label: "Live Demo", url: "https://healx-six.vercel.app" },
    ],
  },
  {
    name: "VYSHUUU — The Unstitched Continuum",
    domain: "mobile",
    tag: "COMPUTATIONAL TEXTILES · GLSL",
    summary: "Digital couture showcase devoted to the Indian saree with custom React Three Fiber GLSL shaders, Lenis scroll choreography, and 95 Cloudinary CDN assets.",
    stack: "Next.js · React Three Fiber · Three.js · GLSL · GSAP · Lenis",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/vyshuuu" },
      { label: "Live Experience", url: "https://vyshuuu-five.vercel.app" },
    ],
  },
  {
    name: "Proposal Website",
    domain: "mobile",
    tag: "INTERACTIVE GRAPHICS",
    summary: "Scroll-driven dark storytelling experience built with Next.js 16, React 19, Lenis smooth scroll, and Framer Motion particle choreography.",
    stack: "Next.js 16 · React 19 · TypeScript · Lenis · Framer Motion",
    links: [
      { label: "GitHub", url: "https://github.com/Koushik-Katkam/proposal-website" },
      { label: "Live Demo", url: "https://proposal-website-drab.vercel.app/" },
    ],
  },
];

// Theme toggle
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("kk-theme") || "dark";
root.setAttribute("data-theme", savedTheme);
themeBtn.textContent = savedTheme === "dark" ? "Theme: Dark" : "Theme: Light";

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("kk-theme", next);
  themeBtn.textContent = next === "dark" ? "Theme: Dark" : "Theme: Light";
});

// Render projects + live filter/search
const grid = document.getElementById("projects-grid");
const searchInput = document.getElementById("project-search");
let currentFilter = "all";

function renderProjects() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchesDomain = currentFilter === "all" || p.domain === currentFilter;
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.stack.toLowerCase().includes(q);
    return matchesDomain && matchesQuery;
  });

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-top mono">
          <span>${p.tag}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.summary}</p>
        ${p.caveat ? `<p class="project-caveat">${p.caveat}</p>` : ""}
        <p class="mono" style="font-size:12px;color:var(--muted)">${p.stack}</p>
        <div class="project-links mono">
          ${p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});
searchInput.addEventListener("input", renderProjects);
renderProjects();

// Live GitHub Telemetry Sync
async function syncTelemetry() {
  const statusEl = document.getElementById("live-status");
  try {
    const [userRes, skillsMergedRes, skillsOpenRes, fossOpenRes] = await Promise.all([
      fetch("https://api.github.com/users/Koushik-Katkam"),
      fetch("https://api.github.com/search/issues?q=is:pr+is:merged+author:Koushik-Katkam+repo:sickn33/agentic-awesome-skills&per_page=1"),
      fetch("https://api.github.com/search/issues?q=is:pr+is:open+author:Koushik-Katkam+repo:sickn33/agentic-awesome-skills&per_page=1"),
      fetch("https://api.github.com/search/issues?q=is:pr+is:open+author:Koushik-Katkam+org:fossasia&per_page=1"),
    ]);
    if (userRes.ok) {
      const user = await userRes.json();
      if (typeof user.public_repos === "number") {
        document.getElementById("m-repos").textContent = String(user.public_repos);
      }
    }
    if (skillsMergedRes.ok) {
      const d = await skillsMergedRes.json();
      if (typeof d.total_count === "number") {
        document.getElementById("m-merged").textContent = String(d.total_count);
      }
    }
    if (skillsOpenRes.ok && fossOpenRes.ok) {
      const so = await skillsOpenRes.json();
      const fo = await fossOpenRes.json();
      if (typeof so.total_count === "number" && typeof fo.total_count === "number") {
        document.getElementById("m-open").textContent = String(so.total_count + fo.total_count);
      }
    }
    statusEl.textContent = "Live GitHub API synced";
  } catch {
    statusEl.textContent = "Verified snapshot telemetry";
  }
}
syncTelemetry();

// Interactive 3D Telemetry Globe
(function initGlobe() {
  const canvas = document.getElementById("globe");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const R = 148;

  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 220; i++) {
    const y = 1 - (i / 219) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }

  const arcs = [
    [[17.9, 79.5], [1.35, 103.8]],
    [[17.9, 79.5], [37.7, -122.4]],
    [[17.9, 79.5], [51.5, -0.1]],
    [[17.9, 79.5], [35.6, 139.7]],
  ];

  const toVec = (lat, lon) => {
    const phi = (lat * Math.PI) / 180;
    const lam = (lon * Math.PI) / 180;
    return [Math.cos(phi) * Math.cos(lam), Math.sin(phi), Math.cos(phi) * Math.sin(lam)];
  };

  let yaw = 0.4;
  let dragging = false;
  let lastX = 0;
  let t = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lastX) * 0.01;
    lastX = e.clientX;
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });

  function draw() {
    const cs = getComputedStyle(document.documentElement);
    const ink = cs.getPropertyValue("--ink").trim() || "#f4f4f5";
    const sub = cs.getPropertyValue("--sub").trim() || "#a1a1aa";
    const muted = cs.getPropertyValue("--muted").trim() || "#71717a";
    const line = cs.getPropertyValue("--line").trim() || "#1c1f2b";

    ctx.clearRect(0, 0, W, H);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const tilt = -0.26;
    const ca = Math.cos(yaw), sa = Math.sin(yaw);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const project = (v) => {
      const x1 = v[0] * ca + v[2] * sa;
      const z1 = -v[0] * sa + v[2] * ca;
      const y2 = v[1] * ct - z1 * st;
      const z2 = v[1] * st + z1 * ct;
      return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
    };

    const projPts = pts.map(project).sort((a, b) => a.z - b.z);
    for (const p of projPts) {
      ctx.fillStyle = p.z > 0 ? sub : line;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.1 + ((p.z + 1) * 0.5) * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    arcs.forEach(([a, b], idx) => {
      const va = toVec(a[0], a[1]);
      const vb = toVec(b[0], b[1]);
      const pathPts = [];
      for (let s = 0; s <= 24; s++) {
        const f = s / 24;
        const ix = va[0] * (1 - f) + vb[0] * f;
        const iy = va[1] * (1 - f) + vb[1] * f;
        const iz = va[2] * (1 - f) + vb[2] * f;
        const norm = Math.hypot(ix, iy, iz) || 1;
        const lift = 1 + Math.sin(f * Math.PI) * 0.22;
        pathPts.push(project([(ix / norm) * lift, (iy / norm) * lift, (iz / norm) * lift]));
      }
      ctx.beginPath();
      pathPts.forEach((p, k) => (k === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      const pi = Math.min(23, Math.floor(((t * 0.4 + idx * 0.25) % 1) * 24));
      const pkt = pathPts[pi];
      if (pkt.z > -0.2) {
        ctx.beginPath();
        ctx.arc(pkt.x, pkt.y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.fill();
      }
    });

    if (!dragging && !reducedMotion) yaw += 0.005;
    if (!reducedMotion) {
      t += 0.016;
      requestAnimationFrame(draw);
    }
  }

  draw();
})();
