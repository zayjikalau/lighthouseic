# LIGHTHOUSE

Website statis tanpa proses build. Buka `index.html` langsung di browser, atau jalankan server lokal:

    python3 -m http.server 8000

lalu buka http://localhost:8000 (diperlukan agar video YouTube bisa diputar di dalam halaman).

## Struktur
- `index.html` : markup semua halaman
- `css/` : gaya, urutan pemuatan di `index.html` penting
- `js/` : logika halaman
- `js/data/` : data yang biasa diubah (roster, merch, galeri, dll.)
- `assets/images/`, `assets/fonts/` : gambar dan font

Catatan: font dan ikon mask tetap tertanam di CSS karena browser memblokirnya saat halaman dibuka langsung dari file.

## Chat dan panggilan
`js/chat.js` memakai `/api/chat` dan `js/call.js` memakai `/api/call`. Kode server tersebut tidak ada di proyek ini.
`js/demo-data.js` menggantinya dengan data contoh jika domain bukan `lighthouseic.pages.dev`.
