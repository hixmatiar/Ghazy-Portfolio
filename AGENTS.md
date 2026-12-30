# AGENTS.md

Panduan untuk AI agent yang mengerjakan repo ini. Baca `PRD.md` dan `DESIGN.md` sebelum menulis kode.

## Proyek
Rebuild portofolio Ghazy: Vite, React, TypeScript, Tailwind 4, shadcn/ui, Bun. Kode lama ada di `legacy/` sebagai referensi baca saja.

## Setup awal
```bash
git clone https://github.com/hixmatiar/Ghazy-Portfolio legacy
```

## Perintah
```bash
bun install
bun run dev
bun run typecheck   # tsc -b
bun run lint        # eslint .
bun run build       # tsc -b && vite build
bun run test        # vitest run
bun run test:e2e    # playwright test
bunx playwright install   # sekali saja, unduh browser
bunx shadcn@latest add button tooltip
```
Untuk Vitest pakai `bun run test`, bukan `bun test`. `bun test` menjalankan test runner bawaan Bun.

Jangan pakai `npm`, `yarn`, atau `pnpm`. Jangan commit `package-lock.json`.

## Aturan wajib
1. Desain mengikuti `DESIGN.md`. Jangan ubah di luar yang tertulis di sana.
2. Semua file kode `.ts` atau `.tsx`. Tanpa `any`, mode `strict` aktif.
3. Konten ada di `src/data/*.json`. Jangan hardcode teks, link, atau path media di komponen.
4. Kartu atau elemen berulang dirender dengan `map`. Pakai `slug` atau `id` sebagai `key`, bukan index.
5. Jangan menambah dependency tanpa persetujuan Ghazy.
6. Jangan mengubah teks di luar tabel typo di `PRD.md`.

## Route dinamis
- Hanya ada `/skill/:slug` dan `/project/:slug`. Jangan membuat halaman per skill atau per project.
- Cari data lewat `repository.findBySlug(slug)`. Kalau tidak ada, `<Navigate to="/" replace />`.
- Beri `key={slug}` pada template detail. Tanpa itu, animasi (terutama SplitText) tidak diulang saat pindah slug.
- Scroll ke atas setiap kali route berubah.
- Link dibentuk dari slug di model, misalnya `skill.path` menghasilkan `/skill/scientist`.
- Ikon dari JSON dipetakan lewat objek `iconMap`, bukan `import * as` seluruh Phosphor.
- Halaman `/developer/website`, `/application`, `/portfolio`, `/undangan` dari `legacy/` jangan di-port.

## Footer dan tools
- Tahun copyright: `const year = new Date().getFullYear();`. Jangan hardcode.
- Kartu "Next JS" sudah diganti "Vite JS". Datanya ada di `tools.json`.

## Testing
- Detail skenario ada di bagian 13 `PRD.md`.
- `vitest.include` hanya `tests/unit/**`, supaya file Playwright tidak ikut terbaca.
- `vitest`, `@playwright/test` sudah disetujui sebagai dev dependency.
- Jangan memperbarui screenshot (`--update-snapshots`) hanya supaya test lolos. Minta persetujuan Ghazy dulu.
- Tahun di footer berubah tiap tahun. Mask elemen itu di screenshot.

## Arsitektur
- **Atomic:** atoms tidak mengimpor molecules atau organisms. Ketergantungan hanya mengarah ke bawah: pages, templates, organisms, molecules, atoms.
- **OOP:** model dan repository berupa class di `src/core`. Komponen tidak mengimpor JSON langsung.
- Komponen React tetap function component.
- Alias import: `@/` menuju `src/`.

Contoh pola repository:
```ts
export abstract class BaseRepository<T extends { slug: string }> {
  private readonly items: readonly T[];

  protected constructor(items: readonly T[]) {
    this.items = items;
  }

  getAll(): readonly T[] {
    return this.items;
  }

  findBySlug(slug: string): T | undefined {
    return this.items.find((item) => item.slug === slug);
  }
}
```
Hindari constructor parameter properties. Template Vite mengaktifkan `erasableSyntaxOnly` yang menolaknya.

## Penamaan
- Komponen dan class: `PascalCase.tsx` / `.ts`.
- Fungsi dan variabel: `camelCase`.
- Folder dan asset: `kebab-case`, tanpa spasi (`sabuk info.jpg` menjadi `sabuk/info.jpg`).

## Catatan migrasi
| Next.js | Pengganti |
|---|---|
| `next/link` | `Link` dari `react-router` (`href` menjadi `to`) |
| `next/image` | `<img>`, lihat `DESIGN.md` |
| `next/font` | `@font-face` lokal |
| `loading.jsx` | `React.lazy` + `Suspense` |
| `metadata` | `index.html` |
| `"use client"` | dihapus |
| `@phosphor-icons/react/dist/ssr` | `@phosphor-icons/react` |

## Bug lama yang dibereskan tanpa mengubah tampilan
- Cleanup animasi memanggil `ScrollTrigger.getAll().kill()`. Ganti dengan `gsap.context()` lalu `revert()`, supaya hanya membunuh trigger miliknya.
- Listener scroll di tombol ke atas tidak pernah dilepas. Tambahkan cleanup dan dependency `[]`.
- `AnimatedContent` memakai string `el` sebagai trigger. Ganti dengan elemennya, lalu bandingkan timing dengan versi lama. Kalau beda, samakan dengan versi lama.
- Fungsi bernama `alert` di footer menimpa `window.alert`. Ganti menjadi `handleCopyEmail`.
- `<button>` di dalam `<a>`. Gunakan `Button asChild`.
- `alt="ghazy"` di semua gambar. Isi `alt` yang sesuai dari JSON.

## Selesai berarti
- `test` dan `test:e2e` lolos.
- `typecheck`, `lint`, `build` lolos.
- Semua slug bisa dibuka langsung, di-refresh, dan slug salah kembali ke `/`.
- Tampilan sudah dibandingkan dengan `legacy/` di 375, 768, 1280, 1536 px.
- Laporkan apa yang tidak bisa diverifikasi. Jangan menganggapnya sudah benar.
