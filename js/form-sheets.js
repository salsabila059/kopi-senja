/* =========================================================
   Kopi Senja - kirim formulir ke Google Sheets
   lewat Google Apps Script (Web App)
   ========================================================= */

// LANGKAH WAJIB: ganti teks di bawah dengan URL Web App dari Apps Script.
// Bentuknya: https://script.google.com/macros/s/XXXXXXXX/exec
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxFRv86c-898Nbelb30upmhsHMQ6wqcLU52Sw924qEYAcvH3qu4Owrk5i09k54v9y48/exec";

function hubungkanForm(formId, namaSheet) {
  const form = document.getElementById(formId);
  if (!form) return;

  const status = form.querySelector(".form-status");
  const tombol = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status text-center mt-3";

    // Cek isian wajib (validasi bawaan Bootstrap)
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    if (SCRIPT_URL.indexOf("script.google.com") === -1) {
      status.textContent = "URL Google Apps Script belum diisi di js/form-sheets.js.";
      status.classList.add("gagal");
      return;
    }

    const teksAwal = tombol.innerHTML;
    tombol.disabled = true;
    tombol.innerHTML = "Mengirim...";

    const data = new FormData(form);
    data.append("sheet", namaSheet); // nama tab di Google Sheets

    try {
      const respon = await fetch(SCRIPT_URL, { method: "POST", body: data });
      const hasil = await respon.json();
      if (hasil.result !== "success") {
        throw new Error(hasil.error || "Gagal menyimpan data");
      }
      status.textContent = "Terima kasih! Data sudah kami terima. Tim Kopi Senja akan menghubungi Anda lewat WhatsApp.";
      status.classList.add("sukses");
      form.reset();
      form.classList.remove("was-validated");
    } catch (error) {
      console.error(error);
      status.textContent = "Maaf, data gagal terkirim. Periksa koneksi internet lalu coba lagi.";
      status.classList.add("gagal");
    } finally {
      tombol.disabled = false;
      tombol.innerHTML = teksAwal;
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  hubungkanForm("formAcara", "Pemesanan Acara");
  hubungkanForm("formOnline", "Pemesanan Online");
});
