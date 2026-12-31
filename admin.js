const sb = window.DAPUR_UMMINA_SUPABASE?.getClient();

let state = {
  packages: [],
  gallery: [],
  reviews: [],
  settings: {
    brandName: "Dapur Ummina Catering",
    whatsapp: "6287891882663",
    address:
      "Dukuh, Wijimulyo, Kec. Nanggulan, Kabupaten Kulon Progo, Daerah Istimewa Yogyakarta 55671",
    mapsUrl: "https://maps.app.goo.gl/1tTE1MGL1gPx2cgSA",
    coverage: "Yogyakarta, Sleman & Kulon Progo",
    instagram: "@dapur.ummina",
    facebook: "Dapur Ummina",
  },
};

let packageFilter = "all";
let galleryFilter = "all";

// Toast helper
const toastEl = document.getElementById("adminToast");
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

// Auth Elements
const loginGate = document.getElementById("loginGate");
const adminLayout = document.getElementById("adminLayout");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");
const logoutBtn = document.getElementById("logoutBtn");

function showDashboard(isAuthed) {
  if (loginGate) loginGate.hidden = isAuthed;
  if (adminLayout) adminLayout.hidden = !isAuthed;
}

async function loadFromSupabase() {
  if (!sb) {
    showToast("Gagal memuat library Supabase.");
    return;
  }

  const [pkgRes, galRes, revRes, setRes] = await Promise.all([
    sb.from("packages").select("*").order("created_at", { ascending: false }),
    sb.from("gallery").select("*").order("created_at", { ascending: false }),
    sb.from("reviews").select("*").order("created_at", { ascending: false }),
    sb.from("settings").select("*").eq("id", "main").maybeSingle(),
  ]);

  if (pkgRes.data) state.packages = pkgRes.data;
  if (galRes.data) state.gallery = galRes.data;
  if (revRes.data) state.reviews = revRes.data;
  if (setRes.data) {
    state.settings = {
      brandName: setRes.data.brand_name,
      whatsapp: setRes.data.whatsapp,
      address: setRes.data.address,
      mapsUrl: setRes.data.maps_url,
      coverage: setRes.data.coverage,
      instagram: setRes.data.instagram,
      facebook: setRes.data.facebook,
    };
  }

  renderAll();
}

async function initAuth() {
  if (!sb) {
    if (loginError) loginError.textContent = "Koneksi Supabase gagal dimuat. Coba refresh halaman.";
    return;
  }

  const { data } = await sb.auth.getSession();
  const isAuthed = Boolean(data?.session);
  showDashboard(isAuthed);
  if (isAuthed) {
    await loadFromSupabase();
  }

  sb.auth.onAuthStateChange(async (_event, session) => {
    const authed = Boolean(session);
    showDashboard(authed);
    if (authed) {
      await loadFromSupabase();
    }
  });
}

loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!sb) return;

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  loginError.textContent = "";
  loginSubmitBtn.disabled = true;
  loginSubmitBtn.textContent = "Memeriksa...";

  const { error } = await sb.auth.signInWithPassword({ email, password });

  loginSubmitBtn.disabled = false;
  loginSubmitBtn.textContent = "Masuk Dashboard";

  if (error) {
    loginError.textContent = "Email atau password salah. Silakan coba lagi.";
    return;
  }

  showToast("Berhasil masuk ke Admin Panel.");
});

logoutBtn?.addEventListener("click", async () => {
  if (!sb) return;
  await sb.auth.signOut();
  showToast("Anda telah keluar dari Admin Panel.");
});

// Tab switching & Mobile Sidebar
const tabTitles = {
  overview: [
    "Ringkasan Konten",
    "Kelola paket menu, galeri foto, ulasan, dan kontak Dapur Ummina",
  ],
  menu: ["Kelola Menu & Paket", "Tambah, edit, atau atur status tampil paket catering"],
  gallery: ["Kelola Galeri Foto", "Upload foto hidangan terbaru atau atur dokumentasi"],
  reviews: ["Ulasan Pelanggan", "Kelola testimoni yang tampil di halaman utama"],
  settings: ["Profil & Kontak Usaha", "Perbarui alamat dapur, WhatsApp admin, dan media sosial"],
};

const sidebar = document.getElementById("adminSidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");

function setSidebarOpen(open) {
  sidebar?.classList.toggle("open", open);
  sidebarBackdrop?.classList.toggle("open", open);
}

mobileMenuBtn?.addEventListener("click", () => setSidebarOpen(true));
sidebarBackdrop?.addEventListener("click", () => setSidebarOpen(false));

function switchTab(tabName) {
  document.querySelectorAll(".sidebar__link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  const [title, sub] = tabTitles[tabName] || tabTitles.overview;
  document.getElementById("pageHeading").textContent = title;
  document.getElementById("pageSubheading").textContent = sub;
  setSidebarOpen(false);
}

document.querySelectorAll(".sidebar__link[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.querySelectorAll("[data-go-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchTab(btn.dataset.goTab);
    const modalTarget = btn.dataset.openModal;
    if (modalTarget === "package") openPackageModal();
    if (modalTarget === "gallery") openModal("galleryModal");
    if (modalTarget === "review") openReviewModal();
  });
});

// Modal helpers
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = false;
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Render KPIs
function renderOverview() {
  const activeCount = state.packages.filter((p) => p.active).length;
  document.getElementById("kpiPackages").textContent = state.packages.length;
  document.getElementById("kpiPackagesActive").textContent = `${activeCount} paket aktif`;
  document.getElementById("kpiGallery").textContent = state.gallery.length;
  document.getElementById("kpiReviews").textContent = state.reviews.length;
  document.getElementById("kpiPhone").textContent = state.settings.whatsapp;
}

// Render Packages
function renderPackages() {
  const grid = document.getElementById("packagesAdminGrid");
  if (!grid) return;

  const filtered =
    packageFilter === "all"
      ? state.packages
      : state.packages.filter((p) => p.category === packageFilter);

  grid.innerHTML = filtered
    .map(
      (pkg) => `
    <article class="admin-pkg-card ${pkg.active ? "" : "is-hidden"}">
      <div class="admin-pkg-card__top">
        <span class="cat-badge">${escapeHtml(pkg.category)}</span>
        <span class="status-badge ${pkg.active ? "status-badge--active" : "status-badge--hidden"}">
          ${pkg.active ? "Aktif" : "Disembunyikan"}
        </span>
      </div>
      <h3>${escapeHtml(pkg.name)}</h3>
      <div class="admin-pkg-card__price">${escapeHtml(pkg.price)}</div>
      <ul class="admin-pkg-card__list">
        ${(pkg.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      <div class="admin-card-actions">
        <button type="button" class="btn btn--outline btn--sm" data-edit-pkg="${pkg.id}">Edit</button>
        <button type="button" class="btn btn--outline btn--sm" data-toggle-pkg="${pkg.id}">
          ${pkg.active ? "Sembunyikan" : "Tampilkan"}
        </button>
        <button type="button" class="btn btn--danger btn--sm" data-del-pkg="${pkg.id}">Hapus</button>
      </div>
    </article>
  `
    )
    .join("");
}

document.getElementById("packageCategoryFilters")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill[data-category]");
  if (!btn) return;
  packageFilter = btn.dataset.category;
  document.querySelectorAll("#packageCategoryFilters .pill").forEach((p) => {
    p.classList.toggle("active", p === btn);
  });
  renderPackages();
});

function openPackageModal(pkgId = null) {
  const form = document.getElementById("packageForm");
  form.reset();
  document.getElementById("pkgId").value = "";
  document.getElementById("packageModalTitle").textContent = "Tambah Paket Menu";

  if (pkgId) {
    const pkg = state.packages.find((p) => p.id === pkgId);
    if (pkg) {
      document.getElementById("packageModalTitle").textContent = "Edit Paket Menu";
      document.getElementById("pkgId").value = pkg.id;
      document.getElementById("pkgName").value = pkg.name;
      document.getElementById("pkgCategory").value = pkg.category;
      document.getElementById("pkgPrice").value = pkg.price;
      document.getElementById("pkgItems").value = (pkg.items || []).join("\n");
    }
  }
  openModal("packageModal");
}

document.getElementById("addPackageBtn")?.addEventListener("click", () => openPackageModal());

document.getElementById("packageForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!sb) return;

  const id = document.getElementById("pkgId").value;
  const name = document.getElementById("pkgName").value.trim();
  const category = document.getElementById("pkgCategory").value;
  const price = document.getElementById("pkgPrice").value.trim();
  const items = document
    .getElementById("pkgItems")
    .value.split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  if (id) {
    const { error } = await sb
      .from("packages")
      .update({ name, category, price, items })
      .eq("id", id);
    if (error) return showToast(`Gagal menyimpan: ${error.message}`);
    showToast("Paket menu berhasil diperbarui.");
  } else {
    const { error } = await sb.from("packages").insert({
      id: `pkg-${Date.now()}`,
      name,
      category,
      price,
      active: true,
      items,
    });
    if (error) return showToast(`Gagal menambah paket: ${error.message}`);
    showToast("Paket menu baru berhasil ditambahkan.");
  }

  closeModal("packageModal");
  await loadFromSupabase();
});

document.getElementById("packagesAdminGrid")?.addEventListener("click", async (e) => {
  const editId = e.target.dataset.editPkg;
  const toggleId = e.target.dataset.togglePkg;
  const delId = e.target.dataset.delPkg;

  if (editId) openPackageModal(editId);
  if (toggleId && sb) {
    const pkg = state.packages.find((p) => p.id === toggleId);
    if (pkg) {
      const nextActive = !pkg.active;
      const { error } = await sb.from("packages").update({ active: nextActive }).eq("id", toggleId);
      if (error) return showToast(`Gagal mengubah status: ${error.message}`);
      showToast(nextActive ? "Paket ditampilkan." : "Paket disembunyikan.");
      await loadFromSupabase();
    }
  }
  if (delId && sb) {
    const { error } = await sb.from("packages").delete().eq("id", delId);
    if (error) return showToast(`Gagal menghapus: ${error.message}`);
    showToast("Paket menu dihapus.");
    await loadFromSupabase();
  }
});

// Render Gallery
function renderGallery() {
  const grid = document.getElementById("galleryAdminGrid");
  if (!grid) return;

  const filtered =
    galleryFilter === "all"
      ? state.gallery
      : state.gallery.filter((g) => g.category === galleryFilter);

  grid.innerHTML = filtered
    .map(
      (item) => `
    <article class="admin-gal-card">
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" />
      <div class="admin-gal-card__body">
        <span class="cat-badge">${escapeHtml(item.category)}</span>
        <p class="admin-gal-card__caption">${escapeHtml(item.caption)}</p>
        <div class="admin-card-actions">
          <button type="button" class="btn btn--danger btn--sm" data-del-gal="${item.id}">
            Hapus Foto
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

document.getElementById("galleryCategoryFilters")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill[data-category]");
  if (!btn) return;
  galleryFilter = btn.dataset.category;
  document.querySelectorAll("#galleryCategoryFilters .pill").forEach((p) => {
    p.classList.toggle("active", p === btn);
  });
  renderGallery();
});

document.getElementById("addGalleryBtn")?.addEventListener("click", () => {
  document.getElementById("galleryForm").reset();
  openModal("galleryModal");
});

document.getElementById("galleryForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!sb) return;

  const fileInput = document.getElementById("galFile");
  const category = document.getElementById("galCategory").value;
  const caption = document.getElementById("galCaption").value.trim();
  const file = fileInput.files?.[0];
  if (!file) return;

  const submitBtn = e.target.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = "Mengunggah...";

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const filePath = `gal-${Date.now()}.${ext}`;

  const { error: uploadError } = await sb.storage
    .from("catering-images")
    .upload(filePath, file, { cacheControl: "31536000", upsert: false });

  if (uploadError) {
    submitBtn.disabled = false;
    submitBtn.textContent = "Tambahkan ke Galeri";
    return showToast(`Gagal upload foto: ${uploadError.message}`);
  }

  const { data: urlData } = sb.storage.from("catering-images").getPublicUrl(filePath);
  const publicUrl = urlData?.publicUrl || "";

  const { error: insertError } = await sb.from("gallery").insert({
    id: `gal-${Date.now()}`,
    src: publicUrl,
    category,
    caption,
  });

  submitBtn.disabled = false;
  submitBtn.textContent = "Tambahkan ke Galeri";

  if (insertError) return showToast(`Gagal menyimpan data galeri: ${insertError.message}`);

  closeModal("galleryModal");
  showToast("Foto baru berhasil diunggah ke galeri.");
  await loadFromSupabase();
});

document.getElementById("galleryAdminGrid")?.addEventListener("click", async (e) => {
  const delId = e.target.dataset.delGal;
  if (!delId || !sb) return;

  const item = state.gallery.find((g) => g.id === delId);
  const { error } = await sb.from("gallery").delete().eq("id", delId);
  if (error) return showToast(`Gagal menghapus foto: ${error.message}`);

  if (item?.src && item.src.includes("/catering-images/")) {
    const fileName = item.src.split("/catering-images/").pop();
    if (fileName) await sb.storage.from("catering-images").remove([fileName]);
  }

  showToast("Foto dihapus dari galeri.");
  await loadFromSupabase();
});

// Render Reviews
function renderReviews() {
  const grid = document.getElementById("reviewsAdminGrid");
  if (!grid) return;

  grid.innerHTML = state.reviews
    .map(
      (rev) => `
    <article class="admin-rev-card">
      <p class="admin-rev-card__quote">“${escapeHtml(rev.quote)}”</p>
      <div class="admin-rev-card__author">
        <strong>${escapeHtml(rev.author)}</strong>
        <span>${escapeHtml(rev.area)}</span>
      </div>
      <div class="admin-card-actions">
        <button type="button" class="btn btn--outline btn--sm" data-edit-rev="${rev.id}">Edit</button>
        <button type="button" class="btn btn--danger btn--sm" data-del-rev="${rev.id}">Hapus</button>
      </div>
    </article>
  `
    )
    .join("");
}

function openReviewModal(revId = null) {
  const form = document.getElementById("reviewForm");
  form.reset();
  document.getElementById("revId").value = "";
  document.getElementById("reviewModalTitle").textContent = "Tambah Ulasan Pelanggan";

  if (revId) {
    const rev = state.reviews.find((r) => r.id === revId);
    if (rev) {
      document.getElementById("reviewModalTitle").textContent = "Edit Ulasan Pelanggan";
      document.getElementById("revId").value = rev.id;
      document.getElementById("revAuthor").value = rev.author;
      document.getElementById("revArea").value = rev.area;
      document.getElementById("revQuote").value = rev.quote;
    }
  }
  openModal("reviewModal");
}

document.getElementById("addReviewBtn")?.addEventListener("click", () => openReviewModal());

document.getElementById("reviewForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!sb) return;

  const id = document.getElementById("revId").value;
  const author = document.getElementById("revAuthor").value.trim();
  const area = document.getElementById("revArea").value.trim();
  const quote = document.getElementById("revQuote").value.trim();

  if (id) {
    const { error } = await sb.from("reviews").update({ author, area, quote }).eq("id", id);
    if (error) return showToast(`Gagal menyimpan: ${error.message}`);
    showToast("Ulasan pelanggan diperbarui.");
  } else {
    const { error } = await sb
      .from("reviews")
      .insert({ id: `rev-${Date.now()}`, author, area, quote });
    if (error) return showToast(`Gagal menambah ulasan: ${error.message}`);
    showToast("Ulasan pelanggan ditambahkan.");
  }

  closeModal("reviewModal");
  await loadFromSupabase();
});

document.getElementById("reviewsAdminGrid")?.addEventListener("click", async (e) => {
  const editId = e.target.dataset.editRev;
  const delId = e.target.dataset.delRev;
  if (editId) openReviewModal(editId);
  if (delId && sb) {
    const { error } = await sb.from("reviews").delete().eq("id", delId);
    if (error) return showToast(`Gagal menghapus ulasan: ${error.message}`);
    showToast("Ulasan pelanggan dihapus.");
    await loadFromSupabase();
  }
});

// Settings Form
function renderSettings() {
  const s = state.settings;
  document.getElementById("setBrandName").value = s.brandName;
  document.getElementById("setWhatsapp").value = s.whatsapp;
  document.getElementById("setAddress").value = s.address;
  document.getElementById("setMapsUrl").value = s.mapsUrl;
  document.getElementById("setCoverage").value = s.coverage;
  document.getElementById("setInstagram").value = s.instagram;
  document.getElementById("setFacebook").value = s.facebook;
}

document.getElementById("settingsForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!sb) return;

  const payload = {
    id: "main",
    brand_name: document.getElementById("setBrandName").value.trim(),
    whatsapp: document.getElementById("setWhatsapp").value.trim(),
    address: document.getElementById("setAddress").value.trim(),
    maps_url: document.getElementById("setMapsUrl").value.trim(),
    coverage: document.getElementById("setCoverage").value.trim(),
    instagram: document.getElementById("setInstagram").value.trim(),
    facebook: document.getElementById("setFacebook").value.trim(),
    updated_at: new Date().toISOString(),
  };

  const { error } = await sb.from("settings").upsert(payload);
  if (error) return showToast(`Gagal menyimpan pengaturan: ${error.message}`);

  showToast("Pengaturan profil & kontak disimpan ke Supabase.");
  await loadFromSupabase();
});

document.getElementById("resetDataBtn")?.addEventListener("click", () => {
  loadFromSupabase();
  showToast("Data dimuat ulang dari database Supabase.");
});

function renderAll() {
  renderOverview();
  renderPackages();
  renderGallery();
  renderReviews();
  renderSettings();
}

initAuth();
