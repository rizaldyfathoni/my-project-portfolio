const info = {
    // ============ MAIN DETAILS ============
    main: {
        name: "Rizaldy Fathoni",
        description: "I am a Frontend Developer with a strong focus on creating scalable, secure, and responsive web applications. Skilled in various modern frameworks and technologies, I specialize in delivering high-performance interfaces that enhance user experience. Passionate about writing clean, maintainable code that follows industry best practices and standards. My professional journey includes contributing to large-scale projects such as Netmonk.id, where I worked closely with designers, backend developers, and product teams to deliver optimized and maintainable code. I have experience in translating complex requirements into functional, performant web features that align with user needs and business goals. At Netmonk, I was also assigned to bring the existing web-based monitoring platform to Android, rebuilding its core features natively with Kotlin and Jetpack Compose.",
        role: "Frontend & Android Developer",
        photo: "photo.webp",
        email: "rizaldyfathooni@gmail.com",
        resume: "resume.pdf",
    },

    // ============ SOCIAL LINKS ============
    socials: {
		github: "https://github.com/rizaldyfathoni",
		linkedin: "https://linkedin.com/in/rizaldy-fathoni",
		instagram: "https://instagram.com/rizaldy.fathoni",
    },

    // ============ PROJECTS ============
    projects: [
        {
			title: "Netmonk",
            img: 'netmonk-website.webp',
			description: "Developed a Netmonk landing page using Next.js, Tailwind CSS, and other tools to ensure fast, responsive, and maintainable code. The page is SEO-optimized with modern UI/UX, highlighting Netmonk as a reliable network monitoring solution in Indonesia.",
            technologies: "Next.js, Tailwind, ESLint, Webpack, Prettier, Jest",
            link: "https://netmonk.id/",
            badge: "company",
            year: "2021 — Now",
            role: "Frontend Developer",
            highlights: [
                "SEO-optimized marketing landing page for Netmonk.id",
                "Fast, responsive, and maintainable UI with Next.js and Tailwind CSS",
            ]
		},
        {
   title: "Netmonk Android App",
            img: 'netmonk-android-dashboard.webp',
            portrait: true,
   description: "Assigned by Netmonk to port the existing web-based network monitoring platform to a native Android application. Rebuilt core features such as dashboards, data tables, charts, and filters with Kotlin and Jetpack Compose, adapting the web UI/UX into mobile-friendly patterns for small screens and touch input while reusing the same backend APIs.",
   technologies: "Kotlin, Jetpack Compose, Android Studio, Firebase, Retrofit",
            link: "",
            badge: "company",
            year: "2026 — Now",
            role: "Android Developer",
            highlights: [
                "Ported the web monitoring platform to a native Android app",
                "Rebuilt dashboards, tables, charts, and filters with Jetpack Compose",
                "Reused the same backend APIs to keep web and mobile data consistent",
            ],
            images: [
                { src: "netmonk-android-dashboard.webp", captionKey: "modal.screenshotDashboard" },
                { src: "netmonk-android-login.webp", captionKey: "modal.screenshotLogin" },
            ]
  },
        {
   title: "DevToolBox",
            img: 'devtoolbox.webp',
   description: "A full-stack developer workspace bundling 29 browser-first utilities — JSON formatter, regex tester, JWT decoder, mock API generator, and more — into one fast, responsive app. Most tools run entirely client-side for privacy, while the Mock API Generator is backed by a Go and MongoDB API. Quality is enforced with 155 automated tests at 92% coverage, Playwright E2E flows, and GitHub Actions CI.",
   technologies: "React, Tailwind, Go, MongoDB, Docker, Jest, Playwright",
            link: "https://devtoolbox.rizaldyfathoni.my.id/",
            badge: "personalLive",
            year: "2025",
            role: "Full-Stack Developer (Personal Project)",
            highlights: [
                "29 browser-first tools across Development, Data, and API & HTTP",
                "Client-side privacy using Web Crypto, FileReader, and Clipboard APIs",
                "Go + MongoDB Mock API backend with validation, rate limiting, and security headers",
                "155 automated tests at 92% coverage, Playwright E2E, and GitHub Actions CI",
            ]
  },
        {
   title: "Jobfinder",
            img: 'jobfinder.webp',
   description: "A job & freelance aggregator that pulls openings from multiple public sources, filters them against your profile, and gives each listing a relevance score with the reasons behind it — so you know why a role fits before applying. Includes a kanban + timeline application tracker, referral contacts, auto-generated application and follow-up drafts, and per-source insights with skill gaps. Ships as an installable PWA with streaming search and scheduled refresh via GitHub Actions.",
   technologies: "React, Tailwind CSS, Vercel, Vercel KV, SSE, PWA, GitHub Actions",
            link: "https://jobfinder-beta-rose.vercel.app/",
            badge: "personalLive",
            year: "2026",
            role: "Full-Stack Developer (Personal Project)",
            highlights: [
                "Aggregates jobs & freelance projects from 10+ sources including Glints, Dealls, Kalibrr, JobStreet, Indeed, and LinkedIn",
                "Profile-based relevance scoring with transparent match reasons and skill-gap insights",
                "Application tracker (kanban + timeline), referral contacts, and auto-generated email drafts",
                "Installable PWA with streaming search (SSE), saved filters, and scheduled refresh via GitHub Actions",
            ]
  },
        {
   title: "Gerobagital",
            img: 'gerobagital.webp',
   description: "A mobile-first website builder for small businesses (UMKM) that lets owners create and publish a professional business website straight from their phone — no coding, no laptop. Pick from 11+ industry templates (coffee shop, restaurant, bakery, bar, ice cream, tea house, barbershop, beauty, online store, services), fill in the business info, menu, product photos, gallery, testimonials, and contact details, then publish in minutes. Also includes a QR digital menu generator and a free tier with a Pro upgrade.",
   technologies: "React, Vite, PWA, REST API, Vercel",
            link: "https://gerobagital.vercel.app/",
            badge: "personalLive",
            year: "2026",
            role: "Full-Stack Developer (Personal Project)",
            highlights: [
                "11+ ready-to-use templates for cafés, restaurants, bakeries, bars, ice cream, tea houses, barbershops, beauty, online stores, and services",
                "Mobile-first editor: edit menu, products, gallery, testimonials, business hours, and contact info straight from a phone",
                "Instant publishing to a shareable subdomain plus a QR digital menu generator",
                "Installable PWA with a free tier and Pro plan, backed by a REST API",
            ]
  },
        {
   title: "Design System",
            img: 'rizaldy-ui.webp',
   description: "A reusable React design system published as @rizaldyfathoni/ui — 44+ accessible, TypeScript-first components with design tokens, dark mode, and a compiled stylesheet that drops into existing apps without Tailwind setup. Documented with 74 Storybook stories on its own domain, and built to be shared across all of my projects: forms, overlays, tables, kanban, uploads, charts, QR codes, and more.",
   technologies: "React, TypeScript, Tailwind CSS, Storybook, tsup, Vite",
            link: "https://ui.rizaldyfathoni.my.id/",
            badge: "personalLive",
            year: "2026",
            role: "Design System Author (Personal Project)",
            highlights: [
                "44+ components: buttons, forms, overlays, tables, kanban, uploads, charts, QR code, carousel",
                "TypeScript-first with ref forwarding, ARIA patterns, keyboard navigation, and focus management",
                "Design tokens via CSS variables + class-based dark mode; ships precompiled CSS without global preflight",
                "Documented with 74 Storybook stories and covered by 38 automated tests",
            ]
  },
        {
   title: "Help Center Netmonk",
            img: 'help-center.webp',
			description: "Developed a responsive and maintainable customer help center using Next.js and Tailwind CSS, featuring searchable docs, manual downloads, and categorized issues to enhance user support.",
			technologies: "Next.js, Tailwind, ESLint, Webpack, Prettier, Jest",
            link: "https://netmonk.id/help",
            badge: "company",
            year: "2021 — Now",
            role: "Frontend Developer",
            highlights: [
                "Searchable documentation and categorized support articles",
                "Manual downloads and issue categories to improve customer support",
            ]
		},
        {
			title: "Split View",
            img: 'split-view.webp',
			description: "This component divides the display into two sections: a list of data on one side and details of selected data on the other. This approach makes it easier for users to browse and understand information more efficiently without having to navigate pages, thus improving the user experience in accessing and managing data.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "One Time Password",
            img: 'one-time-pass.webp',
			description: "This component is used to verify logins using an OTP code sent to the user's email. It consists of six input boxes for entering the code digits, along with a Verify button to continue the authentication process. It's typically implemented using React with real-time validation and partial email address masking for security.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Input Search Dropdown Tree",
            img: 'input-search-dropdown-tree.webp',
			description: "This component displays nested data in a searchable dropdown, ideal for hierarchical structures like user groups or categories, making navigation and selection easier.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
		{
			title: "Datepicker Component",
            img: 'datepicker.webp',
			description: "This component is used to select a specific time or date range. It's helpful for users who want to filter and view data based on specific time periods, such as last 1 hour, last 7 days, or a custom date with time.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
		{
			title: "Table Tree",
            img: 'table-tree.webp',
			description: "This component is used to display data in a hierarchical table (tree), where each row can have sub-rows or child nodes. It's suitable for displaying nested data structures such as organizations, product categories, or file directories.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Table",
            img: 'table.webp',
			description: "This component is used to display data in a flat table format, ideal for lists of data such as servers, network devices, or inventory. The main difference from Table Tree is its non-hierarchical data structure.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Input Dropdown Search",
            img: 'input-dropdown-search.webp',
			description: "A search component with a dynamic dropdown list that displays results based on user input. Ideal for selecting items from nested data such as groups and subgroups. This component is especially useful in the context of tree tables, simplifying the search for entities within a hierarchical structure.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Activity Log",
            img: 'activity-log.webp',
			description: "This feature tracks user activity from the moment they log in, including time, module, and actions taken. It features time, module, and action filters for easier searching and analysis.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Device Usage",
            img: 'device-usage.webp',
			description: "This component displays a donut chart to illustrate device usage. For example, 90 out of 100 units are in use. This visualization allows users to quickly and intuitively understand device usage statistics.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Status Bar",
            img: 'status-bar.webp',
			description: "This component displays data status or progress visually using bars. It's useful for showing quota usage, resource distribution (such as network, web, server), or other statuses in a concise and easy-to-understand manner.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
        {
			title: "Dropdown",
            img: 'dropdown.webp',
			description: "Dropdown components are used to provide action options such as View Details, Edit, and Delete for items in tabular data (e.g., a data tree/hierarchy). They are commonly used to enhance user interfaces in complex data management.",
			technologies: "React, Styled Components, ESLint, Prettier, Jest",
            link: "",
            badge: "company"
		},
    ],

    // ============ EDUCATION ============
    education: [
        {
            school: "Pamulang University",
            degree: "Bachelor Degree of Informatics Engineering",
            duration: "2018 - 2022",
            image: "kuliah.webp"
        },
        {
            school: "SMA, MADRASAH ALIYAH NEGRI 22 JAKARTA",
            degree: "Natural science",
            duration: "2015 - 2018",
            image: "sma.webp"
        },
    ],

    // ============ EXPERIENCE ============
    // Satu perusahaan bisa punya beberapa role (roles[]). `type` dipakai
    // untuk label peran ("primary"/"secondary") dan `percent` untuk porsi
    // fokus. Entri tanpa roles tetap didukung (single role).
    experience: [
        {
            company: "Netmonk by Telkom Indonesia",
            duration: "20 May 2021 - Now",
            image: "netmonk.webp",
            roles: [
                {
                    position: "Frontend Developer",
                    type: "primary",
                    percent: 80,
                    duration: "20 May 2021 - Now",
                    descriptions: [
                        "Developed and maintained features for Netmonk.id web application.",
                        "Collaborated with UI/UX designers to implement responsive interfaces and improve user experience.",
                        "Optimized frontend performance, improving page load speed by up to 25%.",
                        "Conducted code reviews and bug fixes to ensure stability and quality of the application.",
                    ],
                },
                {
                    position: "Android Developer",
                    type: "secondary",
                    percent: 20,
                    duration: "2026 - Now",
                    descriptions: [
                        "Assigned by Netmonk to port the existing web-based network monitoring platform into a native Android application.",
                        "Rebuilt core web features such as dashboards, data tables, charts, and filters as mobile screens using Kotlin and Jetpack Compose.",
                        "Adapted the web UI/UX into mobile design patterns, reshaping layouts and interactions for small screens and touch input.",
                        "Integrated the Android client with the same backend APIs powering the web platform to keep data consistent across both products.",
                        "Applied an AI-assisted (LLM) workflow for scaffolding and boilerplate, then reviewed and refactored the generated code before shipping.",
                    ],
                },
            ],
        },
        {
            position: "Full-Stack - Web Developer (Intern)",
            company: "Kelurahan Bintaro",
            duration: "1 Maret 2021 - 30 Maret 2021 (1 Month)",
            image: "kelurahan.webp",
            descriptions: [
                // "Creating a website so that people can register online",
                // "I used several tools to create this Laravel and MySql",
                "Built a registration website to allow online citizen registration.",
                "Integrated Laravel and MySQL to manage backend data processing.",
                "Designed responsive interface for various devices"
            ]
        },
    ],

    // ============ CERTIFICATES ============
    certificates: [
        {
            title: "Disk Io",
            img: 'disk-io.webp',
            description: "Chart components are built with React and styled-components to streamline development. They are reusable, modular, customizable, and easily integrated with various data sources. Styled-components ensure consistent design, while abstraction of logic improves code efficiency, consistency, and scalability.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Link Utilization",
            img: 'link-utilization.webp',
            description: "Chart components are built with React and styled-components to streamline development. They are reusable, modular, customizable, and easily integrated with various data sources. Styled-components ensure consistent design, while abstraction of logic improves code efficiency, consistency, and scalability.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Response Time",
            img: 'response-time.webp',
            description: "Chart components are built with React and styled-components to streamline development. They are reusable, modular, customizable, and easily integrated with various data sources. Styled-components ensure consistent design, while abstraction of logic improves code efficiency, consistency, and scalability.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Status",
            img: 'status.webp',
            description: "Chart components are built with React and styled-components to streamline development. They are reusable, modular, customizable, and easily integrated with various data sources. Styled-components ensure consistent design, while abstraction of logic improves code efficiency, consistency, and scalability.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Uptime",
            img: 'uptime.webp',
            description: "Chart components are built with React and styled-components to streamline development. They are reusable, modular, customizable, and easily integrated with various data sources. Styled-components ensure consistent design, while abstraction of logic improves code efficiency, consistency, and scalability.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Usage",
            img: 'usage.webp',
            description: "Chart components are built with React and styled-components to streamline development. They are reusable, modular, customizable, and easily integrated with various data sources. Styled-components ensure consistent design, while abstraction of logic improves code efficiency, consistency, and scalability.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
    ],

    usage_examples: [
        {
            title: "Some Examples of Use",
            img: '1.webp',
            description: "Here are some examples of components used in website development, such as buttons, input forms, cards, navigation, charts, and data tables. These components are designed to be reused across different parts of a site, speeding up the development process, maintaining a consistent appearance, and simplifying code maintenance.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Some Examples of Use",
            img: '2.webp',
            description: "Here are some examples of components used in website development, such as buttons, input forms, cards, navigation, charts, and data tables. These components are designed to be reused across different parts of a site, speeding up the development process, maintaining a consistent appearance, and simplifying code maintenance.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Some Examples of Use",
            img: '3.webp',
            description: "Here are some examples of components used in website development, such as buttons, input forms, cards, navigation, charts, and data tables. These components are designed to be reused across different parts of a site, speeding up the development process, maintaining a consistent appearance, and simplifying code maintenance.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Some Examples of Use",
            img: '4.webp',
            description: "Here are some examples of components used in website development, such as buttons, input forms, cards, navigation, charts, and data tables. These components are designed to be reused across different parts of a site, speeding up the development process, maintaining a consistent appearance, and simplifying code maintenance.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Some Examples of Use",
            img: '5.webp',
            description: "Here are some examples of components used in website development, such as buttons, input forms, cards, navigation, charts, and data tables. These components are designed to be reused across different parts of a site, speeding up the development process, maintaining a consistent appearance, and simplifying code maintenance.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
        {
            title: "Some Examples of Use",
            img: '6.webp',
            description: "Here are some examples of components used in website development, such as buttons, input forms, cards, navigation, charts, and data tables. These components are designed to be reused across different parts of a site, speeding up the development process, maintaining a consistent appearance, and simplifying code maintenance.",
            tech: "React, Styled Components, ESLint, Prettier, Jest",
        },
    ],

    // ============ CONTACT ============
    contact: {
        title: "Let's Get in Touch: Ways to Connect with Me",
        description: "Thank you for your interest in getting in touch with me. I welcome your feedback, questions, and suggestions. If you have a specific question or comment, please feel free to email me directly at rizaldyfathooni@gmail.com. I make an effort to respond to all messages within 24 hours, although it may take me longer during busy periods. Finally, if you prefer to connect on social media, you can connect with me using the social media links below.",
    },

    // ============ FOOTER ============
    footer: `© ${new Date().getFullYear()} Rizaldy Fathoni. All Rights Reserved`
}

// ============ TERJEMAHAN KONTEN (BAHASA INDONESIA) ============
// Hanya field yang perlu diterjemahkan. Field teknis (nama, email,
// path gambar, URL, daftar teknologi) sengaja tidak diduplikasi.
// Struktur ini di-merge di atas `info` oleh helper getContent().
const infoId = {
    main: {
        description: "Saya Frontend Developer dengan fokus kuat pada pembuatan aplikasi web yang skalabel, aman, dan responsif. Terampil di berbagai framework dan teknologi modern, saya berfokus pada penyajian antarmuka berperforma tinggi yang meningkatkan pengalaman pengguna. Saya menikmati penulisan kode yang bersih dan mudah dipelihara sesuai praktik terbaik industri. Sepanjang perjalanan profesional saya, saya terlibat dalam proyek berskala besar seperti Netmonk.id, bekerja erat dengan desainer, backend developer, dan tim produk untuk menghasilkan kode yang optimal dan mudah dirawat. Saya berpengalaman menerjemahkan kebutuhan kompleks menjadi fitur web yang fungsional dan performan, selaras dengan kebutuhan pengguna dan tujuan bisnis. Di Netmonk, saya juga ditugaskan membawa platform monitoring berbasis web ke Android, membangun ulang fitur intinya secara native dengan Kotlin dan Jetpack Compose.",
        role: "Frontend & Android Developer",
    },

    projects: {
        "Netmonk": "Mengembangkan landing page Netmonk dengan Next.js, Tailwind CSS, dan berbagai tool lain agar kode cepat, responsif, dan mudah dirawat. Halaman ini dioptimalkan untuk SEO dengan UI/UX modern, menampilkan Netmonk sebagai solusi monitoring jaringan yang andal di Indonesia.",
        "Netmonk Android App": "Ditugaskan oleh Netmonk untuk memindahkan platform monitoring jaringan berbasis web ke aplikasi Android native. Membangun ulang fitur inti seperti dashboard, tabel data, chart, dan filter dengan Kotlin dan Jetpack Compose, mengadaptasi UI/UX web menjadi pola ramah mobile untuk layar kecil dan input sentuh, sambil memakai ulang API backend yang sama.",
        "DevToolBox": "Workspace developer full-stack yang menghimpun 29 utilitas berbasis browser — JSON formatter, regex tester, JWT decoder, mock API generator, dan lainnya — dalam satu aplikasi yang cepat dan responsif. Sebagian besar tool berjalan sepenuhnya di sisi klien demi privasi, sementara Mock API Generator didukung API Go dan MongoDB. Kualitas dijaga dengan 155 automated test pada 92% coverage, Playwright E2E, dan GitHub Actions CI.",
        "Jobfinder": "Agregator lowongan kerja & proyek freelance yang mengumpulkan lowongan dari berbagai sumber publik, menyaringnya sesuai profil, lalu memberi skor relevansi beserta alasannya — jadi kamu tahu kenapa sebuah lowongan cocok sebelum melamar. Dilengkapi tracker lamaran (kanban + timeline), kontak referral, draf email lamaran/follow-up otomatis, serta insight per sumber dan skill gap. Berjalan sebagai PWA yang bisa di-install dengan streaming search dan refresh terjadwal lewat GitHub Actions.",
        "Gerobagital": "Website builder mobile-first untuk pelaku usaha kecil (UMKM) yang bisa membuat dan mempublikasikan website bisnis profesional langsung dari HP — tanpa coding, tanpa laptop. Pilih dari 11+ template industri (coffee shop, resto, bakery, bar, es krim, tea house, barbershop, beauty, toko online, jasa), isi data bisnis, menu, foto produk, galeri, testimoni, dan kontak, lalu publish dalam hitungan menit. Dilengkapi generator QR menu digital serta paket gratis dengan upgrade Pro.",
        "Design System": "Design system React reusable yang dipublikasikan sebagai @rizaldyfathoni/ui — 44+ komponen accessible dan TypeScript-first dengan design tokens, dark mode, serta stylesheet ter-compile yang bisa langsung di-import ke project yang sudah ada tanpa setup Tailwind. Didokumentasikan dengan 74 story Storybook di domain sendiri, dan dirancang untuk dipakai di semua project saya: form, overlay, tabel, kanban, upload, chart, QR code, dan lainnya.",
        "Help Center Netmonk": "Mengembangkan pusat bantuan pelanggan yang responsif dan mudah dirawat dengan Next.js dan Tailwind CSS, dilengkapi dokumentasi yang bisa dicari, unduhan manual, dan kategori masalah untuk meningkatkan dukungan pengguna.",
        "Split View": "Komponen ini membagi tampilan menjadi dua bagian: daftar data di satu sisi dan detail data terpilih di sisi lain. Pendekatan ini memudahkan pengguna menelusuri dan memahami informasi dengan lebih efisien tanpa berpindah halaman, sehingga meningkatkan pengalaman pengguna dalam mengakses dan mengelola data.",
        "One Time Password": "Komponen ini dipakai untuk memverifikasi login menggunakan kode OTP yang dikirim ke email pengguna. Terdiri dari enam kotak input untuk memasukkan digit kode, beserta tombol Verify untuk melanjutkan proses autentikasi. Biasanya diimplementasikan dengan React beserta validasi real-time dan penyamaran sebagian alamat email demi keamanan.",
        "Input Search Dropdown Tree": "Komponen ini menampilkan data bersarang dalam dropdown yang bisa dicari, ideal untuk struktur hierarkis seperti grup pengguna atau kategori, sehingga navigasi dan pemilihan menjadi lebih mudah.",
        "Datepicker Component": "Komponen ini dipakai untuk memilih waktu atau rentang tanggal tertentu. Berguna bagi pengguna yang ingin memfilter dan melihat data berdasarkan periode waktu spesifik, seperti 1 jam terakhir, 7 hari terakhir, atau tanggal kustom dengan jam.",
        "Table Tree": "Komponen ini dipakai untuk menampilkan data dalam tabel hierarkis (tree), di mana setiap baris dapat memiliki sub-baris atau node anak. Cocok untuk menampilkan struktur data bersarang seperti organisasi, kategori produk, atau direktori file.",
        "Table": "Komponen ini dipakai untuk menampilkan data dalam format tabel datar, ideal untuk daftar data seperti server, perangkat jaringan, atau inventaris. Perbedaan utamanya dengan Table Tree adalah strukturnya yang tidak hierarkis.",
        "Input Dropdown Search": "Komponen pencarian dengan daftar dropdown dinamis yang menampilkan hasil berdasarkan input pengguna. Ideal untuk memilih item dari data bersarang seperti grup dan subgrup. Komponen ini sangat berguna dalam konteks tabel tree, menyederhanakan pencarian entitas di dalam struktur hierarkis.",
        "Activity Log": "Fitur ini melacak aktivitas pengguna sejak mereka login, termasuk waktu, modul, dan tindakan yang dilakukan. Dilengkapi filter waktu, modul, dan tindakan untuk memudahkan pencarian dan analisis.",
        "Device Usage": "Komponen ini menampilkan donut chart untuk menggambarkan penggunaan perangkat. Sebagai contoh, 90 dari 100 unit sedang dipakai. Visualisasi ini memungkinkan pengguna memahami statistik penggunaan perangkat secara cepat dan intuitif.",
        "Status Bar": "Komponen ini menampilkan status atau progres data secara visual menggunakan bar. Berguna untuk menunjukkan penggunaan kuota, distribusi sumber daya (seperti jaringan, web, server), atau status lain secara ringkas dan mudah dipahami.",
        "Dropdown": "Komponen dropdown dipakai untuk menyediakan opsi tindakan seperti View Details, Edit, dan Delete untuk item pada data tabel (mis. data tree/hierarki). Umum dipakai untuk memperkaya antarmuka pada pengelolaan data yang kompleks.",
    },

    // Detail tambahan per proyek (role, highlights) untuk modal "Detail".
    projectMeta: {
        "DevToolBox": {
            role: "Full-Stack Developer (Proyek Pribadi)",
            highlights: [
                "29 tool berbasis browser untuk Development, Data, dan API & HTTP",
                "Privasi sisi klien memakai Web Crypto, FileReader, dan Clipboard API",
                "Backend Mock API Go + MongoDB dengan validasi, rate limit, dan security header",
                "155 automated test pada 92% coverage, Playwright E2E, dan GitHub Actions CI",
            ],
        },
        "Jobfinder": {
            role: "Full-Stack Developer (Proyek Pribadi)",
            highlights: [
                "Menggabungkan lowongan kerja & proyek freelance dari 10+ sumber termasuk Glints, Dealls, Kalibrr, JobStreet, Indeed, dan LinkedIn",
                "Skor relevansi berbasis profil dengan alasan kecocokan yang transparan dan insight skill gap",
                "Tracker lamaran (kanban + timeline), kontak referral, dan draf email lamaran otomatis",
                "PWA yang bisa di-install dengan streaming search (SSE), filter tersimpan, dan refresh terjadwal via GitHub Actions",
            ],
        },
        "Gerobagital": {
            role: "Full-Stack Developer (Proyek Pribadi)",
            highlights: [
                "11+ template siap pakai untuk kafe, resto, bakery, bar, es krim, tea house, barbershop, beauty, toko online, dan jasa",
                "Editor mobile-first: atur menu, produk, galeri, testimoni, jam buka, dan kontak langsung dari HP",
                "Publish instan ke subdomain yang bisa dibagikan plus generator QR menu digital",
                "PWA yang bisa di-install dengan paket gratis dan Pro, didukung REST API",
            ],
        },
        "Design System": {
            role: "Design System Author (Proyek Pribadi)",
            highlights: [
                "44+ komponen: button, form, overlay, tabel, kanban, upload, chart, QR code, carousel",
                "TypeScript-first dengan ref forwarding, pola ARIA, navigasi keyboard, dan manajemen fokus",
                "Design tokens via CSS variables + dark mode berbasis class; CSS ter-compile tanpa preflight global",
                "Didokumentasikan dengan 74 story Storybook dan 38 automated test",
            ],
        },
        "Netmonk": {
            highlights: [
                "Landing page marketing Netmonk.id yang SEO-optimized",
                "UI cepat, responsif, dan mudah dirawat dengan Next.js dan Tailwind CSS",
            ],
        },
        "Netmonk Android App": {
            role: "Android Developer",
            highlights: [
                "Memindahkan platform monitoring web ke aplikasi Android native",
                "Membangun ulang dashboard, tabel, chart, dan filter dengan Jetpack Compose",
                "Memakai ulang API backend yang sama agar data web dan mobile konsisten",
            ],
        },
        "Help Center Netmonk": {
            highlights: [
                "Dokumentasi yang bisa dicari dan artikel bantuan berkategori",
                "Unduhan manual dan kategori masalah untuk meningkatkan dukungan pelanggan",
            ],
        },
    },

    // Carousel konten (chart & contoh komponen UI).
    // Deskripsi chart sama untuk semua item, jadi cukup satu string.
    certificateDescription: "Komponen chart dibangun dengan React dan styled-components untuk mempercepat pengembangan. Komponennya reusable, modular, bisa dikustomisasi, dan mudah diintegrasikan dengan berbagai sumber data. Styled-components menjaga konsistensi desain, sementara abstraksi logika meningkatkan efisiensi, konsistensi, dan skalabilitas kode.",

    usageExample: {
        title: "Beberapa Contoh Penggunaan",
        description: "Berikut beberapa contoh komponen yang dipakai dalam pengembangan website, seperti tombol, form input, card, navigasi, chart, dan tabel data. Komponen-komponen ini dirancang agar bisa dipakai ulang di berbagai bagian situs, sehingga mempercepat proses pengembangan, menjaga tampilan tetap konsisten, dan menyederhanakan pemeliharaan kode.",
    },

    education: {
        "Pamulang University": { degree: "Sarjana Teknik Informatika" },
        "SMA, MADRASAH ALIYAH NEGRI 22 JAKARTA": { degree: "Ilmu Pengetahuan Alam" },
    },

    experience: [
        {
            roles: [
                {
                    descriptions: [
                        "Mengembangkan dan memelihara fitur untuk aplikasi web Netmonk.id.",
                        "Berkolaborasi dengan desainer UI/UX untuk mengimplementasikan antarmuka responsif dan meningkatkan pengalaman pengguna.",
                        "Mengoptimalkan performa frontend, meningkatkan kecepatan muat halaman hingga 25%.",
                        "Melakukan code review dan perbaikan bug untuk memastikan stabilitas serta kualitas aplikasi.",
                    ],
                },
                {
                    descriptions: [
                        "Ditugaskan Netmonk untuk memindahkan platform monitoring jaringan berbasis web menjadi aplikasi Android native.",
                        "Membangun ulang fitur web inti seperti dashboard, tabel data, chart, dan filter menjadi layar mobile dengan Kotlin dan Jetpack Compose.",
                        "Mengadaptasi UI/UX web menjadi pola desain mobile, menata ulang layout dan interaksi untuk layar kecil serta input sentuh.",
                        "Mengintegrasikan klien Android dengan API backend yang sama dengan platform web agar data konsisten di kedua produk.",
                        "Menerapkan alur kerja berbantuan AI (LLM) untuk scaffolding dan boilerplate, lalu me-review serta me-refactor kode hasil generate sebelum dirilis.",
                    ],
                },
            ],
        },
        {
            descriptions: [
                "Membangun website pendaftaran agar warga dapat mendaftar secara online.",
                "Mengintegrasikan Laravel dan MySQL untuk mengelola pemrosesan data backend.",
                "Merancang antarmuka responsif untuk berbagai perangkat.",
            ],
        },
    ],

    contact: {
        description: "Terima kasih atas ketertarikan Anda untuk menghubungi saya. Saya terbuka terhadap masukan, pertanyaan, dan saran. Jika Anda memiliki pertanyaan atau komentar spesifik, silakan kirim email langsung ke rizaldyfathooni@gmail.com. Saya berusaha membalas semua pesan dalam 24 jam, meskipun bisa lebih lama pada periode sibuk. Jika Anda lebih suka terhubung lewat media sosial, gunakan tautan media sosial di bawah ini.",
    },
};

// ============ HELPER: AMBIL KONTEN SESUAI BAHASA ============
// Merge dangkal + penanganan khusus untuk array & objek ber-key,
// supaya hanya string yang diterjemahkan yang tertimpa.
export function getContent(lang) {
    if (lang !== "id") return info;

    // Merge satu entri experience: deskripsi level-atas (single role) dan
    // roles[] bertingkat. Role dicocokkan per-index agar field teknis
    // (position, type, percent, duration) tetap dari data dasar.
    const mergeExperience = (base, over) => {
        if (!over) return base;
        return base.map((item, i) => {
            const o = over[i];
            if (!o) return item;

            if (Array.isArray(item.roles)) {
                const roles = item.roles.map((role, j) => {
                    const ro = o.roles?.[j];
                    return ro ? { ...role, ...ro } : role;
                });
                return { ...item, ...o, roles };
            }

            return { ...item, ...o };
        });
    };

    return {
        ...info,
        main: { ...info.main, ...infoId.main },
        contact: { ...info.contact, ...infoId.contact },
        certificates: info.certificates.map((item) => ({
            ...item,
            description: infoId.certificateDescription,
        })),
        usage_examples: info.usage_examples.map((item) => ({
            ...item,
            title: infoId.usageExample.title,
            description: infoId.usageExample.description,
        })),
        projects: info.projects.map((project) => {
            const meta = infoId.projectMeta?.[project.title];
            return {
                ...project,
                ...(meta || {}),
                description: infoId.projects[project.title] ?? project.description,
            };
        }),
        education: info.education.map((edu) => ({
            ...edu,
            ...(infoId.education[edu.school] || {}),
        })),
        experience: mergeExperience(info.experience, infoId.experience),
    };
}

export default info