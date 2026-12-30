# PRD: Rebuild Web Portofolio Ghazy

Repo lama: https://github.com/hixmatiar/Ghazy-Portfolio

## 1. Tujuan
Membangun ulang portofolio dengan stack baru. Tampilan harus sama persis dengan versi lama. Kode harus lebih rapi, mudah diubah, dan datanya diambil dari JSON.

## 2. Ruang lingkup
Masuk:
- Migrasi Next.js ke Vite, JSX ke TSX, npm ke Bun, DaisyUI ke shadcn/ui.
- Komponen berulang digabung dan dirender dengan `map`.
- Semua konten dipindah ke JSON.
- Folder video untuk dokumentasi proyek.
- Perbaikan typo.

Tidak masuk:
- Redesign dalam bentuk apa pun.
- Backend, database, atau CMS.
- Deploy proyek-proyek yang ditampilkan.

## 3. Route
| Route | Komponen | Data |
|---|---|---|
| `/` | `HomePage` | semua JSON |
| `/skill/:slug` | `SkillPage` (satu untuk semua) | `skills.json` |
| `/project/:slug` | `ProjectPage` (satu untuk semua) | `projects.json` |
| `*` | redirect ke `/` | |

Skill awal: `/skill/scientist`, `/skill/analyst`, `/skill/developer`. Project awal: `/project/sabuk`.

Slug yang tidak ditemukan di JSON diarahkan ke `/`. Tidak ada route `/skill` atau `/project` tanpa slug. Daftar project tampil sebagai carousel autoplay di beranda.

**Dihapus:** kartu dan halaman Website, Mobile Application, Portfolio, dan Undangan Digital, termasuk route `/developer/*` dan asset yang hanya mereka pakai (`undangan.png`, `sunda.png`, `jawa.png`, `bgsunda.webp`, `bgjawa.png`, `logos.png`).

Dampaknya pada tampilan:
- Section "What do you need" di halaman developer hilang, karena semua kartunya dihapus.
- Carousel "Let's develop your ideas" tinggal Data Scientist dan Data Analyst.
- Kartu Front-end Developer di grid beranda tetap ada.

## 4. Tech stack
| Kebutuhan | Pilihan |
|---|---|
| Runtime dan package manager | Bun |
| Build tool | Vite 8, `@vitejs/plugin-react` |
| UI | React 19, TypeScript 5.9 (strict) |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 lewat `@tailwindcss/vite` |
| Komponen | shadcn/ui (Button, Tooltip) |
| Animasi | GSAP (termasuk pengganti BlurText) |
| Slider | Swiper 11 |
| Ikon | `@phosphor-icons/react` |
| Toast | `react-hot-toast` |
| Font | Alata dan Zain, file lokal |
| Lint | ESLint 9, `typescript-eslint`, `eslint-plugin-react-hooks` |
| Unit test | Vitest 4.1 atau lebih baru |
| Test browser dan visual | Playwright (`@playwright/test`) |
| Analitik | `@vercel/analytics/react` (hapus jika portofolio tidak di-deploy di Vercel) |

Dihapus: `next`, `eslint-config-next`, `daisyui`, `framer-motion`, `react-hook-form`, `zod`, `@hookform/resolvers`, `react-simple-typewriter`, `@tailwindcss/postcss`, `@eslint/eslintrc`, folder `templates/`, `package-lock.json`, dan asset yang tidak direferensikan.

BlurText tidak diganti library baru. GSAP sudah dipakai, jadi BlurText ditulis ulang dengan GSAP. Hasilnya nol tambahan dependency.

## 5. Kebutuhan fungsional
1. Semua halaman, link eksternal, dan animasi berjalan seperti versi lama.
2. Klik email menyalin alamat dan menampilkan toast "Email Copied".
3. Tombol scroll ke atas muncul setelah `scrollY > 1000`.
4. Carousel autoplay dan loop.
5. Konten, daftar kartu, dan path video dibaca dari JSON.
6. Menambah skill atau project cukup dengan menambah entri JSON dan file media. Tidak perlu halaman atau route baru.
7. Video hanya tampil jika field `video` terisi. Jika kosong, tidak ada elemen apa pun, sehingga desain tetap sama.

## 6. Data

Dua file utama. Satu entri berarti satu halaman.

`src/data/skills.json`:
```json
[
  {
    "slug": "scientist",
    "title": "Data Scientist",
    "icon": "Database",
    "homeTagline": "Build the best decision for your ideas",
    "accent": {
      "header": "from-sky-300",
      "title": "text-accent-navy",
      "homeCard": "bg-sky-300",
      "carousel": "from-teal-400 to-teal-300"
    },
    "carousel": {
      "badge": "Visualization",
      "tagline": "Find the best solution for your problem",
      "preview": "jupyter"
    },
    "hero": { "type": "jupyter" },
    "overview": ["Paragraf 1", "Paragraf 2"],
    "gallery": [
      { "src": "/images/gallery/jupy1.png", "alt": "Notebook Jupyter" }
    ],
    "video": null
  }
]
```

`src/data/projects.json`:
```json
[
  {
    "slug": "sabuk",
    "title": "Sabuk",
    "category": "Mobile App",
    "tagline": "Traffic Awareness Raising Application",
    "accent": {
      "header": "from-sky-300",
      "title": "text-accent-navy",
      "carousel": "from-rose-400 to-rose-300",
      "button": "bg-accent-navy border-accent-navy text-vanilla"
    },
    "preview": { "type": "phoneImage", "image": "/images/sabuk/home.jpg" },
    "hero": { "type": "phone", "image": "/images/sabuk/home.jpg" },
    "timeline": "2024",
    "creator": { "name": "Muhammad Ghazy Hikmatiar", "avatar": "/images/brand/profile.png" },
    "overview": ["Paragraf 1", "Paragraf 2"],
    "tools": [{ "name": "Ionic", "icon": "/images/tools/ionic.svg" }],
    "platformNote": "Now you can only use the app on Android",
    "links": {
      "install": "https://bit.ly/3YQ1yBZ?r=qr",
      "source": "https://github.com/hixmatiar/sabuk/releases/tag/1.0"
    },
    "gallery": [{ "src": "/images/sabuk/jalan.jpg", "alt": "Layar jalan" }],
    "video": null
  }
]
```

Field opsional pada project: `timeline`, `creator`, `tools`, `platformNote`, `links`, `gallery`, `video`. Kalau kosong, bloknya tidak dirender.

File pendukung: `tools.json` (kartu "My tools") dan `profile.json` (nama, hero, email, sosial media).

### Warna aksen
| Halaman | `header` | `homeCard` | `carousel` |
|---|---|---|---|
| scientist | `from-sky-300` | `bg-sky-300` | `from-teal-400 to-teal-300` |
| analyst | `from-fuchsia-300` | `bg-fuchsia-300` | `from-sky-400 to-sky-300` |
| developer | `from-teal-300` | `bg-teal-300` | (tidak tampil) |
| sabuk | `from-rose-300` | (tidak ada) | `from-rose-400 to-rose-300` |

`homeCard` dan `carousel` memakai warna lama. `header` dibuat berbeda per halaman; versi lama semuanya `from-sky-300`. Untuk kembali seperti lama, cukup ubah nilainya di JSON.

Tulis class Tailwind secara utuh, jangan dirakit dari potongan string. Tambahkan `@source "../data";` di CSS.

## 7. Video
- Lokasi: `public/videos/<slug>/demo.mp4` dan `poster.jpg`.
- Format MP4 (H.264), 720p atau 1080p.
- Usahakan di bawah 25 MB. GitHub menolak file di atas 100 MB.
- Pemutar: `controls`, `preload="none"`, `playsInline`.
- Posisi: setelah Overview di halaman detail, dengan wrapper `aspect-video overflow-hidden rounded-3xl mt-12`.

## 8. Struktur project

Atomic design untuk UI. OOP untuk lapisan data dan service. Komponen React tetap function component.

```text
ghazy-portfolio/
├── public/
│   ├── images/
│   │   ├── brand/
│   │   ├── tools/
│   │   ├── sabuk/
│   │   └── gallery/
│   └── videos/
│       ├── sabuk/.gitkeep
│       └── README.md
├── src/
│   ├── assets/fonts/
│   ├── data/
│   │   ├── skills.json
│   │   ├── projects.json
│   │   ├── tools.json
│   │   └── profile.json
│   ├── core/
│   │   ├── types/
│   │   ├── models/          # Skill.ts, Project.ts, Tool.ts, Profile.ts
│   │   ├── repositories/    # BaseRepository.ts, SkillRepository.ts, ProjectRepository.ts
│   │   └── services/        # ClipboardService.ts
│   ├── components/
│   │   ├── ui/              # hasil generate shadcn
│   │   ├── atoms/           # Badge, SkeletonBar, SmartImage, LoadingDots
│   │   ├── molecules/       # BrowserBar, PhoneStatusBar, NotebookBar, VideoPlayer, SocialLinks
│   │   ├── organisms/       # Card, CardCarousel, CardGrid, Footer, Gallery, Overview
│   │   ├── templates/       # DetailTemplate.tsx
│   │   └── animations/      # AnimatedContent, BlurText, ScrollFloat, ScrollReveal, SplitText
│   ├── pages/               # HomePage.tsx, SkillPage.tsx, ProjectPage.tsx
│   ├── routes/router.tsx
│   ├── lib/utils.ts
│   ├── styles/globals.css
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── unit/                # repository.test.ts, data.test.ts
│   └── e2e/                 # routes.spec.ts, interaction.spec.ts, visual.spec.ts
├── AGENTS.md
├── DESIGN.md
├── PRD.md
├── components.json
├── eslint.config.js
├── playwright.config.ts
├── index.html
├── tsconfig.json
├── vite.config.ts
├── package.json
└── bun.lock
```

Alur data: `JSON -> Model -> Repository -> Page -> Organism -> Molecule -> Atom`.

## 9. Perbaikan typo dan teks
Perbaiki persis seperti tabel ini. Jangan menulis ulang kalimat lain.

| Lama | Baru |
|---|---|
| I'am | I'm |
| My latest project's | My latest projects |
| Ghazy Portfolio's | Ghazy's Portfolio |
| A Programmer Big Data & Front-end Developer | A Big Data Programmer & Front-end Developer |
| Application for analyze data | Application for analyzing data |
| Application for build websites | Application for building websites |
| stratups | startups |
| health. tourism | health, tourism |
| indonesia | Indonesia |
| i (sebagai kata ganti) | I |
| application : | application: |
| with the existence of data analysts can solve solutions more quickly and efficiently so that it can improve | with data analysts, problems can be solved more quickly and efficiently, which can improve |

Tambahan: huruf kapital di awal setiap kalimat pada paragraf Overview.

## 10. Kriteria selesai
- `bun run test` dan `bun run test:e2e` lolos.
- `bun run typecheck`, `bun run lint`, dan `bun run build` lolos tanpa error.
- Screenshot tiap halaman cocok, kecuali perubahan yang disebut di bagian 3 dan warna header, dengan versi lama pada lebar 375, 768, 1280, dan 1536 px, dalam mode terang dan gelap. Selain itu, yang boleh berbeda hanya teks dari tabel typo.
- Tidak ada import `next/*`, class DaisyUI, atau dependency yang tidak dipakai.
- Refresh di route mana pun tidak menghasilkan 404.

## 11. Tahapan
1. Setup Vite, Bun, TypeScript, Tailwind, ESLint, shadcn.
2. Pindahkan font, asset, dan CSS global.
3. Buat JSON, model, dan repository.
4. Bangun atoms, molecules, organisms.
5. Port animasi, lalu `HomePage`, `SkillPage`, dan `ProjectPage`.
6. Tambah dukungan video.
7. Lengkapi test Vitest dan Playwright.
8. Bandingkan visual dan rapikan.

## 12. Keputusan
**Tahun copyright dinamis.** Footer memakai `new Date().getFullYear()`. Tahun tidak ditulis di JSON dan tidak di-hardcode.

**Kartu Next JS diganti Vite JS** di `tools.json`:
```json
{
  "id": "vite",
  "name": "Vite JS",
  "description": "Application for building websites",
  "url": "https://vite.dev/",
  "icon": "/images/tools/vite.svg"
}
```
Ambil logo resmi dari vite.dev dan simpan di `public/images/tools/vite.svg`. Hapus `next.svg`. Tampilan kartu tetap sama.

## 13. Testing

**Vitest** (`tests/unit/`):
- `findBySlug` mengembalikan data yang benar, dan `undefined` untuk slug yang tidak ada.
- Setiap JSON punya field wajib, slug dan id unik.
- Setiap path gambar dan video di JSON ada di `public/`.

**Playwright** (`tests/e2e/`):
- Semua route bisa dibuka dan di-refresh. Slug salah kembali ke `/`.
- Klik kartu skill dan project membuka halaman yang benar.
- Klik email memunculkan toast "Email Copied".
- Tombol ke atas muncul setelah scroll lebih dari 1000 px.
- Tahun di footer sama dengan tahun berjalan.
- Screenshot pada lebar 375, 768, 1280, dan 1536 px, mode terang dan gelap.

**Screenshot acuan:**
- Bagian yang tidak berubah (grid skill di beranda, teks Overview, hero) diambil dari web lama.
- Bagian yang sengaja berubah (header, carousel, My tools, footer) diperiksa manual sekali, lalu screenshot build baru dijadikan acuan.
- Tunggu font dan animasi selesai sebelum memotret. Matikan autoplay carousel saat test.
- Buat dan jalankan screenshot di OS yang sama, karena rendering font berbeda antar OS.
