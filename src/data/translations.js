// ============ UI TRANSLATIONS ============
// Single source of truth for every UI string that is not project data.
// `en` is the default. Keys are flat and namespaced with a dot so they are
// easy to grep: t("hero.cta") etc.
const translations = {
  en: {
    // ----- Navbar -----
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.home": "Rizaldy Fathoni — home",
    "nav.toggleTheme": "Toggle theme",
    "nav.toggleLanguage": "Switch to Indonesian",
    "nav.languageShort": "ID",
    "nav.progress": "Page scroll progress",

    // ----- Skip link -----
    "a11y.skipToContent": "Skip to main content",

    // ----- Hero -----
    "hero.available": "Open to new opportunities",
    "hero.coreTech": "Core technologies",
    "hero.viewProjects": "View Projects",
    "hero.downloadCv": "Download CV",
    "hero.contact": "Contact",
    "hero.photoAlt": "Portrait of Rizaldy Fathoni",
    "hero.greeting": "Hello! 👋",
    "hero.tagline":
      "Shipping web and Android products with precision and performance.",

    // ----- Projects section -----
    "projects.title": "Things I",
    "projects.titleAccent": "Built",
    "projects.intro":
      "A selection of products I have built — from Netmonk's marketing landing page, native Android app, and help center, to DevToolBox, a full-stack workspace with 29 developer tools.",
    "projects.chartsLabel": "Chart components",
    "projects.uiLabel": "Reusable UI components",
    "projects.chartsAria": "Chart component gallery",
    "projects.uiAria": "Reusable UI component gallery",
    "projects.allProjects": "All projects",
    "projects.countOf": "of",
    "projects.searchPlaceholder": "Search projects...",
    "projects.searchAria": "Search projects",
    "projects.empty": "No projects match your search.",
    "projects.resetFilters": "Reset filters",
    "projects.showAll": "See All",
    "projects.showLess": "Show Less",
    "projects.more": "more",
    "projects.toggleTechs": "Show less",
    "projects.detail": "Detail",
    "projects.viewProject": "View Project",
    "projects.viewDetailsFor": "View details for",
    "projects.openInNewTab": "Open in a new tab",
    "projects.badgeCompany": "Company",
    "projects.badgePersonalLive": "Personal Project · Live",
    "projects.personalGroup": "Personal Projects",
    "projects.companyGroup": "Company Projects",
    "projects.screenshots": "screenshots",

    // ----- Project modal -----
    "modal.visitProject": "Visit project",
    "modal.close": "Close detail",
    "modal.previewAlt": "preview",
    "modal.overview": "Overview",
    "modal.highlights": "Highlights",
    "modal.role": "Role",
    "modal.year": "Year",
    "modal.screenshots": "Screenshots",
    "modal.screenshotDashboard": "Dashboard",
    "modal.screenshotLogin": "Login Page",
    "modal.zoomImage": "Zoom image",
    "modal.closeZoom": "Close image preview",

    // ----- Carousel -----
    "carousel.region": "Component preview",
    "carousel.prev": "Previous",
    "carousel.next": "Next",
    "carousel.goToSlide": "Go to slide",
    "carousel.slideOf": "of",

    // ----- Experience & education -----
    "edu.title": "Where I",
    "edu.titleAccent": "Worked & Learned",
    "edu.experience": "Experience",
    "edu.education": "Education",
    "edu.focus": "focus",
    "edu.rolePrimary": "Primary role",
    "edu.roleSecondary": "Secondary role",

    // ----- Skills -----
    "skills.title": "Technologies I",
    "skills.titleAccent": "Use",
    "skills.intro":
      "I build web and Android products end-to-end. On Android, most of my workflow is AI-assisted (vibe coding) — which does not mean shipping raw output. Every generated change gets reviewed, refactored, and aligned with the project architecture before it ships.",
    "skills.groupFrontend": "Frontend",
    "skills.groupAndroid": "Android",
    "skills.groupBackend": "Backend & Data",
    "skills.groupTesting": "Testing & Quality",
    "skills.groupTools": "Tools & Workflow",
    "skills.aiTitle": "AI-Assisted Development",
    "skills.aiSubtitle":
      "I use LLMs as an accelerator, not as a replacement for understanding.",
    "skills.aiPoint1":
      "Break requirements into a clear technical spec before prompting",
    "skills.aiPoint2":
      "Manually review every diff: logic, state, and edge cases",
    "skills.aiPoint3":
      "Refactor generated code so it matches the project architecture",
    "skills.aiPoint4":
      "Draw the line: critical paths written by hand, boilerplate accelerated",

    // ----- Contact -----
    "contact.title": "Let's Get in Touch: ",
    "contact.titleAccent": "Ways to Connect with Me",
    "contact.github": "Follow on Github",
    "contact.instagram": "Follow on Instagram",
    "contact.linkedin": "Follow on Linkedin",
    "contact.copy": "Copy",
    "contact.copied": "Copied",
    "contact.copyAria": "Copy email address",

    // ----- Footer -----
    "footer.backToTop": "Go back to top",
    "footer.rights": "All Rights Reserved",

    // ----- Document title & error boundary -----
    "meta.title": "Rizaldy Fathoni — Frontend & Android Developer",
    "error.title": "Something went wrong",
    "error.description":
      "An unexpected error occurred while rendering this page. Please reload to try again.",
    "error.reload": "Reload page",

    // ----- 404 -----
    "notFound.title": "Page not found",
    "notFound.description":
      "The page you are looking for does not exist or has been moved.",
    "notFound.back": "Back to homepage",
  },

  id: {
    // ----- Navbar -----
    "nav.projects": "Proyek",
    "nav.experience": "Pengalaman",
    "nav.skills": "Keahlian",
    "nav.contact": "Kontak",
    "nav.home": "Rizaldy Fathoni — beranda",
    "nav.toggleTheme": "Ganti tema",
    "nav.toggleLanguage": "Ganti ke bahasa Inggris",
    "nav.languageShort": "EN",
    "nav.progress": "Progres gulir halaman",

    // ----- Skip link -----
    "a11y.skipToContent": "Lompat ke konten utama",

    // ----- Hero -----
    "hero.available": "Terbuka untuk peluang baru",
    "hero.coreTech": "Teknologi utama",
    "hero.viewProjects": "Lihat Proyek",
    "hero.downloadCv": "Unduh CV",
    "hero.contact": "Kontak",
    "hero.photoAlt": "Foto Rizaldy Fathoni",
    "hero.greeting": "Halo! 👋",
    "hero.tagline":
      "Merilis produk web dan Android dengan presisi dan performa.",

    // ----- Projects section -----
    "projects.title": "Yang Pernah Saya",
    "projects.titleAccent": "Bangun",
    "projects.intro":
      "Sebagian produk yang saya bangun — mulai dari landing page, aplikasi Android native, dan help center Netmonk, sampai DevToolBox, workspace full-stack berisi 29 developer tools.",
    "projects.chartsLabel": "Komponen chart",
    "projects.uiLabel": "Komponen UI yang dipakai ulang",
    "projects.chartsAria": "Galeri komponen chart",
    "projects.uiAria": "Galeri komponen UI yang dipakai ulang",
    "projects.allProjects": "Semua proyek",
    "projects.countOf": "dari",
    "projects.searchPlaceholder": "Cari proyek...",
    "projects.searchAria": "Cari proyek",
    "projects.empty": "Tidak ada proyek yang cocok dengan pencarian.",
    "projects.resetFilters": "Reset filter",
    "projects.showAll": "Lihat Semua",
    "projects.showLess": "Sembunyikan",
    "projects.more": "lainnya",
    "projects.toggleTechs": "Sembunyikan",
    "projects.detail": "Detail",
    "projects.viewProject": "Lihat Proyek",
    "projects.viewDetailsFor": "Lihat detail proyek",
    "projects.openInNewTab": "Buka di tab baru",
    "projects.badgeCompany": "Perusahaan",
    "projects.badgePersonalLive": "Proyek Pribadi · Live",
    "projects.personalGroup": "Proyek Pribadi",
    "projects.companyGroup": "Proyek Kantor",
    "projects.screenshots": "screenshot",

    // ----- Project modal -----
    "modal.visitProject": "Kunjungi proyek",
    "modal.close": "Tutup detail",
    "modal.previewAlt": "pratinjau",
    "modal.overview": "Ringkasan",
    "modal.highlights": "Poin utama",
    "modal.role": "Peran",
    "modal.year": "Tahun",
    "modal.screenshots": "Tangkapan layar",
    "modal.screenshotDashboard": "Dashboard",
    "modal.screenshotLogin": "Halaman Login",
    "modal.zoomImage": "Perbesar gambar",
    "modal.closeZoom": "Tutup pratinjau gambar",

    // ----- Carousel -----
    "carousel.region": "Pratinjau komponen",
    "carousel.prev": "Sebelumnya",
    "carousel.next": "Berikutnya",
    "carousel.goToSlide": "Ke slide",
    "carousel.slideOf": "dari",

    // ----- Experience & education -----
    "edu.title": "Tempat Saya",
    "edu.titleAccent": "Bekerja & Belajar",
    "edu.experience": "Pengalaman",
    "edu.education": "Pendidikan",
    "edu.focus": "fokus",
    "edu.rolePrimary": "Peran utama",
    "edu.roleSecondary": "Peran tambahan",

    // ----- Skills -----
    "skills.title": "Teknologi yang Saya",
    "skills.titleAccent": "Pakai",
    "skills.intro":
      "Saya membangun produk web dan Android end-to-end. Di sisi Android, sebagian besar alur kerja saya memakai pendekatan AI-assisted (vibe coding) — bukan berarti asal generate. Setiap perubahan hasil generate selalu saya review, refactor, dan sesuaikan dengan arsitektur proyek sebelum dirilis.",
    "skills.groupFrontend": "Frontend",
    "skills.groupAndroid": "Android",
    "skills.groupBackend": "Backend & Data",
    "skills.groupTesting": "Testing & Kualitas",
    "skills.groupTools": "Tools & Alur Kerja",
    "skills.aiTitle": "Pengembangan Berbantuan AI",
    "skills.aiSubtitle":
      "Saya memakai LLM sebagai akselerator, bukan pengganti pemahaman.",
    "skills.aiPoint1":
      "Memecah kebutuhan jadi spesifikasi teknis yang jelas sebelum memberi prompt",
    "skills.aiPoint2":
      "Review manual setiap diff: logika, state, dan edge case",
    "skills.aiPoint3":
      "Refactor hasil generate agar konsisten dengan arsitektur proyek",
    "skills.aiPoint4":
      "Menentukan batas: bagian kritis ditulis manual, boilerplate dipercepat",

    // ----- Contact -----
    "contact.title": "Mari Terhubung: ",
    "contact.titleAccent": "Cara Menghubungi Saya",
    "contact.github": "Ikuti di Github",
    "contact.instagram": "Ikuti di Instagram",
    "contact.linkedin": "Ikuti di Linkedin",
    "contact.copy": "Salin",
    "contact.copied": "Tersalin",
    "contact.copyAria": "Salin alamat email",

    // ----- Footer -----
    "footer.backToTop": "Kembali ke atas",
    "footer.rights": "Seluruh Hak Cipta",

    // ----- Document title & error boundary -----
    "meta.title": "Rizaldy Fathoni — Frontend & Android Developer",
    "error.title": "Terjadi kesalahan",
    "error.description":
      "Terjadi kesalahan tak terduga saat menampilkan halaman ini. Silakan muat ulang untuk mencoba lagi.",
    "error.reload": "Muat ulang halaman",

    // ----- 404 -----
    "notFound.title": "Halaman tidak ditemukan",
    "notFound.description":
      "Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.",
    "notFound.back": "Kembali ke beranda",
  },
};

export default translations;
