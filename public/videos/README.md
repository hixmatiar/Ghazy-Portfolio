# Videos

Taruh video dokumentasi proyek di folder ini dengan struktur:

```
public/videos/<slug>/demo.mp4
public/videos/<slug>/poster.jpg
```

- Format: MP4 (H.264), resolusi 720p atau 1080p.
- Ukuran: usahakan di bawah 25 MB. GitHub menolak file di atas 100 MB.
- `poster.jpg` dipakai sebagai gambar sampul sebelum video diputar.
- Setelah file tersedia, isi field `video` di `src/data/projects.json` dengan path `/videos/<slug>/demo.mp4` dan `/videos/<slug>/poster.jpg`.
- Jika `video` bernilai `null`, pemutar video tidak dirender.
