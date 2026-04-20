// FIXED RTL SCRIPT (FINAL)
(function () {
"use strict";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyVgkhZCKfMTFqpJrdEIBcQ7rBdi0EE9XupKBU8pxJTULeL-1Rk5ZAgZXGU3M7TS_kM/exec";

async function submitToSheets(data) {

  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("PASTE_URL_APPS_SCRIPT_ANDA_DI_SINI")) {
    alert("URL Google Apps Script belum diisi!");
    return;
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    alert("Data berhasil dikirim ke Google Sheets!");
    console.log("SUCCESS:", response);

  } catch (err) {
    alert("Gagal mengirim data. Cek koneksi atau Apps Script.");
    console.error(err);
  }
}

// contoh trigger tombol
window.submitRTL = function(){
  const data = {
    nama: document.getElementById("id-nama")?.value || "",
    kelas: document.getElementById("id-kelas")?.value || "",
    jawaban: "contoh data"
  };

  submitToSheets(data);
};

})();
