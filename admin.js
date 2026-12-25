const STORAGE_KEY = "dapur_ummina_cms_v1";

const DEFAULT_DATA = {
  packages: [
    {
      id: "pkg-1",
      name: "MENU PAKET A",
      category: "Nasi Box & Harian",
      price: "Tanya Pricelist via WA",
      active: true,
      items: [
        "Nasi Putih Pulen",
        "Ayam Goreng Kremes / Ungkep",
        "Orek Tempe & Tahu",
        "Oseng Buncis / Sayur Segar",
        "Sambal Terasi & Kerupuk",
      ],
    },
    {
      id: "pkg-2",
      name: "MENU PAKET B",
      category: "Nasi Box & Harian",
      price: "Tanya Pricelist via WA",
      active: true,
      items: [
        "Nasi Putih Pulen",
        "Ayam Bakar / Ayam Bacem",
        "Mie Goreng Jawa",
        "Lalapan Segar",
        "Sambal Bajak & Kerupuk",
      ],
    },
    {
      id: "pkg-3",
      name: "SNACK PAKET HEMAT",
      category: "Snack Box",
      price: "Tanya Pricelist via WA",
      active: true,
      items: [
        "1 Kue Basah Manis (Kue Lumpur / Bolu Kukus)",
        "1 Gorengan Gurih (Risoles / Pastel)",
        "1 Kue Tradisional (Lemper / Nagasari)",
        "Air Mineral Gelas",
      ],
    },
    {
      id: "pkg-4",
      name: "TUMPENG KUNING 10–15 PORSI",
      category: "Tumpeng & Ingkung",
      price: "Tanya Pricelist via WA",
      active: true,
      items: [
        "Nasi Kuning Gurih Bentuk Kerucut",
        "Ayam Goreng Lengkuas / Ayam Bakar",
        "Perkedel Kentang & Telur Balado",
        "Urap Sayur, Sambal & Hiasan Tampah",
      ],
    },
    {
      id: "pkg-5",
      name: "HANTARAN PERNIKAHAN",
      category: "Hantaran & Prasmanan",
      price: "Mulai Rp 1 Jutaan (Full Nampan)",
      active: true,
      items: [
        "Paket Hantaran Calon Pengantin",
        "Isian Penuh Nampan & Tertata Cantik",
        "Bebas Pilih Isian Masakan / Kue",
        "Siap Serah Terima untuk Keluarga",
      ],
    },
    {
      id: "pkg-6",
      name: "Menu Harian (Senin)",
      category: "Paket Harian",
      price: "Tanya Pricelist via WA",
      active: true,
      items: [
        "Nasi Putih Pulen",
        "Ayam Goreng Kremes",
        "Oseng Buncis Wortel",
        "Tempe / Tahu Bacem & Sambal",
      ],
    },
  ],
  gallery: [
    {
      id: "gal-1",
      src: "assets/images/nasi-box-1.webp",
      category: "Nasi Box",
      caption: "Nasi Box Ayam Goreng & Buah Jeruk — Dapur Ummina",
    },
    {
      id: "gal-2",
      src: "assets/images/nasi-box-4.webp",
      category: "Nasi Box",
      caption: "Nasi Box Ayam Kremes, Daun Pisang & Bihun — Dapur Ummina",
    },
    {
      id: "gal-3",
      src: "assets/images/snack-box-1.webp",
      category: "Snack Box",
      caption: "Snack Box Kue Basah & Camilan — Dapur Ummina",
    },
    {
      id: "gal-4",
      src: "assets/images/snack-table-1.jpg",
      category: "Snack Box",
      caption: "Prasmanan Snack, Brownies, Puding & Kue Tradisional — Dapur Ummina",
    },
    {
      id: "gal-5",
      src: "assets/images/menu-tumpeng.jpg",
      category: "Tumpeng",
      caption: "Tumpeng Kuning Tradisional — Dapur Ummina",
    },
    {
      id: "gal-6",
      src: "assets/images/tumpeng-ulang-tahun.jpg",
      category: "Tumpeng",
      caption: "Tumpeng Tasyakuran Ulang Tahun — Dapur Ummina",
    },
    {
      id: "gal-7",
      src: "assets/images/prasmanan-1.jpg",
      category: "Prasmanan",
      caption: "Prasmanan Pernikahan & Acara Lengkap — Dapur Ummina",
    },
    {
      id: "gal-8",
      src: "assets/images/prasmanan-3.jpg",
      category: "Prasmanan",
      caption: "Rendang Daging Sapi Spesial — Dapur Ummina",
    },
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Pelanggan Rapat & Kantor",
      area: "Area Depok, Sleman",
      quote:
        "Nasi box olahan ayam dan nasi liwetnya selalu jadi andalan kalau ada rapat di Sleman. Rasanya pas masakan rumahan, porsinya mengenyangkan.",
    },
    {
      id: "rev-2",
      author: "Keluarga Acara Lamaran",
      area: "Yogyakarta",
      quote:
        "Pesan paket hantaran pernikahan di Dapur Ummina isiannya penuh nampan, penataannya cantik, dan bisa pilih isian sesuai keinginan keluarga.",
    },
    {
      id: "rev-3",
      author: "Pelanggan Syukuran",
      area: "Area Kulon Progo",
      quote:
        "Tumpeng dan ater-ater ayamnya mantap banget untuk acara syukuran di Kulon Progo. Adminnya ramah diajak diskusi soal bujet.",
    },
  ],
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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_DATA), ...parsed };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

let state = loadState();
let packageFilter = "all";
let galleryFilter = "all";

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Toast helper
const toastEl = document.getElementById("adminToast");
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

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
        <span class="cat-badge">${pkg.category}</span>
        <span class="status-badge ${pkg.active ? "status-badge--active" : "status-badge--hidden"}">
          ${pkg.active ? "Aktif" : "Disembunyikan"}
        </span>
      </div>
      <h3>${pkg.name}</h3>
      <div class="admin-pkg-card__price">${pkg.price}</div>
      <ul class="admin-pkg-card__list">
        ${pkg.items.map((item) => `<li>${item}</li>`).join("")}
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
      document.getElementById("pkgItems").value = pkg.items.join("\n");
    }
  }
  openModal("packageModal");
}

document.getElementById("addPackageBtn")?.addEventListener("click", () => openPackageModal());

document.getElementById("packageForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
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
    const idx = state.packages.findIndex((p) => p.id === id);
    if (idx !== -1) {
      state.packages[idx] = { ...state.packages[idx], name, category, price, items };
    }
    showToast("Paket menu berhasil diperbarui.");
  } else {
    state.packages.unshift({
      id: `pkg-${Date.now()}`,
      name,
      category,
      price,
      active: true,
      items,
    });
    showToast("Paket menu baru berhasil ditambahkan.");
  }

  saveState();
  renderAll();
  closeModal("packageModal");
});

document.getElementById("packagesAdminGrid")?.addEventListener("click", (e) => {
  const editId = e.target.dataset.editPkg;
  const toggleId = e.target.dataset.togglePkg;
  const delId = e.target.dataset.delPkg;

  if (editId) openPackageModal(editId);
  if (toggleId) {
    const pkg = state.packages.find((p) => p.id === toggleId);
    if (pkg) {
      pkg.active = !pkg.active;
      saveState();
      renderAll();
      showToast(pkg.active ? "Paket ditampilkan." : "Paket disembunyikan.");
    }
  }
  if (delId) {
    state.packages = state.packages.filter((p) => p.id !== delId);
    saveState();
    renderAll();
    showToast("Paket menu dihapus.");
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
      <img src="${item.src}" alt="${item.caption}" />
      <div class="admin-gal-card__body">
        <span class="cat-badge">${item.category}</span>
        <p class="admin-gal-card__caption">${item.caption}</p>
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

document.getElementById("galleryForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("galFile");
  const category = document.getElementById("galCategory").value;
  const caption = document.getElementById("galCaption").value.trim();
  const file = fileInput.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    state.gallery.unshift({
      id: `gal-${Date.now()}`,
      src: reader.result,
      category,
      caption,
    });
    saveState();
    renderAll();
    closeModal("galleryModal");
    showToast("Foto baru berhasil ditambahkan ke galeri.");
  };
  reader.readAsDataURL(file);
});

document.getElementById("galleryAdminGrid")?.addEventListener("click", (e) => {
  const delId = e.target.dataset.delGal;
  if (!delId) return;
  state.gallery = state.gallery.filter((g) => g.id !== delId);
  saveState();
  renderAll();
  showToast("Foto dihapus dari galeri.");
});

// Render Reviews
function renderReviews() {
  const grid = document.getElementById("reviewsAdminGrid");
  if (!grid) return;

  grid.innerHTML = state.reviews
    .map(
      (rev) => `
    <article class="admin-rev-card">
      <p class="admin-rev-card__quote">“${rev.quote}”</p>
      <div class="admin-rev-card__author">
        <strong>${rev.author}</strong>
        <span>${rev.area}</span>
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

document.getElementById("reviewForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("revId").value;
  const author = document.getElementById("revAuthor").value.trim();
  const area = document.getElementById("revArea").value.trim();
  const quote = document.getElementById("revQuote").value.trim();

  if (id) {
    const idx = state.reviews.findIndex((r) => r.id === id);
    if (idx !== -1) state.reviews[idx] = { id, author, area, quote };
    showToast("Ulasan pelanggan diperbarui.");
  } else {
    state.reviews.unshift({ id: `rev-${Date.now()}`, author, area, quote });
    showToast("Ulasan pelanggan ditambahkan.");
  }

  saveState();
  renderAll();
  closeModal("reviewModal");
});

document.getElementById("reviewsAdminGrid")?.addEventListener("click", (e) => {
  const editId = e.target.dataset.editRev;
  const delId = e.target.dataset.delRev;
  if (editId) openReviewModal(editId);
  if (delId) {
    state.reviews = state.reviews.filter((r) => r.id !== delId);
    saveState();
    renderAll();
    showToast("Ulasan pelanggan dihapus.");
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

document.getElementById("settingsForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  state.settings = {
    brandName: document.getElementById("setBrandName").value.trim(),
    whatsapp: document.getElementById("setWhatsapp").value.trim(),
    address: document.getElementById("setAddress").value.trim(),
    mapsUrl: document.getElementById("setMapsUrl").value.trim(),
    coverage: document.getElementById("setCoverage").value.trim(),
    instagram: document.getElementById("setInstagram").value.trim(),
    facebook: document.getElementById("setFacebook").value.trim(),
  };
  saveState();
  renderOverview();
  showToast("Pengaturan profil & kontak disimpan.");
});

document.getElementById("resetDataBtn")?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(DEFAULT_DATA);
  renderAll();
  showToast("Seluruh data dikembalikan ke pengaturan awal.");
});

function renderAll() {
  renderOverview();
  renderPackages();
  renderGallery();
  renderReviews();
  renderSettings();
}

renderAll();
