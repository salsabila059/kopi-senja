# Kopi Senja — Website Profil Usaha (One-Page)

Website satu halaman untuk UMKM Kopi Senja, dibuat dari template
[Agency - Start Bootstrap](https://startbootstrap.com/theme/agency) (v7.0.12, lisensi MIT,
lihat `LICENSE-AGENCY.txt`).

## Isi folder

| File                  | Keterangan                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `index.html`          | Halaman utama: navbar, jumbotron, Tentang Kami, Pemesanan Acara, Pemesanan Online, Sewa Stall Pernikahan, Daftar Menu, footer |
| `css/styles.css`      | CSS asli template Agency (sudah termasuk Bootstrap 5.2.3)                                                                     |
| `css/kopi-senja.css`  | Warna dan font identitas Kopi Senja                                                                                           |
| `js/scripts.js`       | JS template Agency, disesuaikan agar dropdown "Layanan" berfungsi di HP                                                       |
| `js/form-sheets.js`   | Mengirim formulir ke Google Sheets. **Isi `SCRIPT_URL` dengan URL Web App Apps Script.**                                      |
| `apps-script/Code.gs` | Kode Google Apps Script (ditempel di Apps Script, tidak dipakai oleh GitHub Pages)                                            |
| `assets/img/kopi/`    | Logo, foto latar jumbotron (`americano.jpg`), dan 11 foto menu (nama file sama dengan yang dipakai di `index.html`)           |

## Yang wajib diubah sebelum dipakai

1. `js/form-sheets.js` → ganti `PASTE_URL_WEB_APP_DI_SINI` dengan URL Web App (berakhiran `/exec`).
2. (Opsional) Nomor WhatsApp `6281234567890` di `index.html`, alamat di Google Maps (`q=...`), dan foto di `assets/img/kopi/`.
