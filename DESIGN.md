# DESIGN: Spesifikasi Visual

## 1. Aturan utama
Desain tidak boleh berubah, kecuali penghapusan kartu dan warna aksen per halaman yang diatur di `PRD.md`. Sumber kebenaran adalah kode lama. Clone ke `legacy/` (masukkan ke `.gitignore`) dan salin class Tailwind apa adanya. Kalau dokumen ini berbeda dengan kode lama, ikuti kode lama.

## 2. Warna
| Token | Nilai | Pemakaian |
|---|---|---|
| `accent-navy` | `#1c3c63` | Judul, tombol, loading |
| `vanilla` | `#f8f4e1` | Latar utama |
| `background` | `#ffffff`, dark `#0a0a0a` | `body` |
| `foreground` | `#171717`, dark `#ededed` | Teks default |

Gradient tetap: header `bg-gradient-to-b ... to-vanilla`, footer `bg-gradient-to-bl from-sky-300 to-sky-200`, kartu tool `from-sky-300 to-sky-100`.

### Aksen per halaman
Warna awal `header`, judul, kartu, dan tombol dibaca dari `accent` di JSON. Nilai lengkap ada di `PRD.md`. Komponen tidak boleh menulis warna aksen sendiri.

Yang tidak ikut aksen: latar `vanilla`, footer, tombol kembali, tombol ke atas, dan bar jendela (Jupyter, Tableau, browser).

## 3. Tipografi
- Body: Alata (file lokal `Alata-Regular.ttf`).
- Display: Zain **700** (`Zain-Bold.ttf`). Class `.font-zain` wajib menyetel family dan `font-weight: 700`, karena `next/font` dulu melakukan keduanya.
- Salin juga deklarasi `--font-sans`, `--font-mono`, dan `font-family` pada `body` dari CSS lama.

| Elemen | Class ukuran |
|---|---|
| Hero nama | `text-[3em] md:text-[5em] lg:text-[7em] xl:text-[8em] 2xl:text-[9em]` |
| Judul section | `text-[2em] md:text-[3.5em] xl:text-[5.5em]` |
| Judul halaman detail | `text-5xl lg:text-9xl` |
| Judul Sabuk | `text-7xl lg:text-9xl` |
| Paragraf Overview | `text-sm/6 lg:text-lg/8 text-justify` |

## 4. Layout
- Padding halaman: `px-[2em] xl:px-[12em]`.
- Lebar paragraf: `max-w-[500px] md:max-w-[800px]`.
- Beranda peran: `grid-cols-1 lg:grid-cols-6 gap-10`. Dua kartu `col-span-3`, satu `col-span-6`.
- Tools: `grid-cols-4 lg:grid-cols-6 gap-4`, tiap kartu `col-span-2`.
- Tinggi kartu peran dan carousel: `h-[16em] md:h-[24em]`.
- Radius: kartu `rounded-3xl`, jendela `rounded-2xl`, ponsel `rounded-[64px] border-6 border-black max-w-[380px]`.
- Hover: `hover:translate-1.5 transition delay-150 ease-in-out duration-100`.

## 5. Komponen berulang
Satu komponen `Card`, dirender dengan `map` dari JSON.

| `variant` | Dipakai di | Catatan |
|---|---|---|
| `project` | Carousel | `preview`: `jupyter`, `tableau`, `phoneImage` |
| `role` | Tiga kartu skill di beranda | Header bertab dengan sudut melengkung |
| `tool` | My tools | Deskripsi hanya tampil di `xl` |
| `media` | Galeri halaman detail | `aspect-video`, `rounded-3xl` |

Variasi kecil yang harus tetap ada (atur lewat props atau JSON):
- Badge carousel skill `text-[8px] md:text-xs`. Badge carousel project `text-xs`.
- Status bar ponsel: `16.04` (`text-md`) di kartu project, `20.31` (`text-lg`) di halaman project.
- Kolom warna pada preview Tableau lebih lebar di halaman `/skill/analyst` (`lg:w-[14em]`).

Footer: tahun di samping ikon copyright mengikuti tahun berjalan. Kartu "My tools" menampilkan Vite JS di posisi bekas Next JS, dengan class dan ukuran ikon yang sama.

## 6. Carousel
| Lokasi | Data | Delay | Catatan |
|---|---|---|---|
| "Let's develop your ideas" | skill yang punya `carousel` | 3000 ms | |
| "My latest projects" | `projects.json` | 2500 ms | `centeredSlides` |

Semua: `loop`, `slidesPerView: 1`, `2` mulai 1280 px, `spaceBetween: 20`, `disableOnInteraction: false`.

Swiper butuh cukup slide supaya loop jalan. Kalau isinya 2 sampai 4, gandakan slide saat render dan pakai `key` unik. Kalau hanya 1, biarkan satu slide di tengah seperti versi lama.

## 7. Susunan halaman detail
**`/skill/:slug`:** judul, hero (`jupyter`, `tableau`, atau `browserSearch`), Overview, video (opsional), galeri dua gambar, tombol kembali, footer.

**`/project/:slug`:** judul, timeline, creator, hero ponsel, Overview, tools, catatan platform, tombol Install dan Source, video (opsional), galeri ponsel, tombol kembali, footer.

Urutan dan class mengikuti halaman lama.

## 8. Animasi
| Komponen | Parameter |
|---|---|
| SplitText | per huruf, `y: 40` ke `0`, durasi 0.6, delay 100 ms, `power3.out`, threshold 0.1, rootMargin `-100px` |
| BlurText | per kata, `blur(10px) y:-50 opacity:0`, lalu `blur(5px) y:5 opacity:.5`, lalu normal. 0.35 s per tahap, linear, jeda 50 ms |
| AnimatedContent | `y: 50`, `scale: 1.1`, opacity 0.2, durasi 1.2, delay 0.3, threshold 0.2 |
| ScrollFloat | durasi 1, `back.inOut(2)`, stagger 0.03, start `center bottom+=50%`, end `bottom bottom-=40%`, scrub |
| ScrollReveal | rotasi 5 derajat ke 0 mengikuti scroll |

Catatan ScrollReveal: kode lama mencari class `.word`, padahal span-nya berclass `inline-block`. Akibatnya efek blur dan opacity tidak pernah jalan. Yang terlihat hanya rotasi. **Pertahankan hasil yang terlihat itu.**

Struktur tag (`h1` berisi `p`, `h2` pembungkus) ikut memengaruhi jarak, jadi jangan diubah.

## 9. Pengganti DaisyUI
Ada class DaisyUI yang harus ditiru manual:

| Lama | Pengganti |
|---|---|
| `loading loading-dots loading-xl` | Atom `LoadingDots` (CSS) di atas latar `bg-accent-navy` |
| `tooltip tooltip-bottom` | shadcn `Tooltip`, sisi bawah, warna navy |
| `avatar-group`, `avatar` | Utility Tailwind yang menghasilkan tampilan sama |

DaisyUI juga memberi style dasar (warna teks, `color-scheme`). Bandingkan mode gelap dan terang setelah dilepas.

## 10. Aturan shadcn
- Jangan terapkan tema atau base layer bawaan shadcn (`border-border`, `bg-background`, radius). Itu akan mengubah tampilan.
- Untuk `Button`, buat varian `unstyled` tanpa class dasar, lalu pakai class lama.

## 11. Gambar
Ganti `next/image` dengan `<img>`. Untuk yang dulu memakai `fill`, gunakan `absolute inset-0 h-full w-full` di dalam parent `relative`. Jangan tambahkan `object-cover` kalau versi lama tidak memakainya.
