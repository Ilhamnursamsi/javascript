/*
 * MATERI: Hoisting pada Function Declaration
 * ------------------------------------------
 * Analogi: Sebelum acara dimulai, JavaScript membaca "daftar tamu" terlebih dahulu.
 * Semua deklarasi `function sapa(...)` otomatis "diangkat" ke puncak file di memori,
 * sehingga tetap bisa dipanggil meski baris pemanggilannya ditulis di atas definisinya.
 *
 * Poin Penting:
 * - Berlaku penuh pada Function Declaration (`function nama() {}`).
 * - Tidak berlaku pada Function Expression / Arrow Function yang disimpan di `const`/`let`.
 */

sapa("Budi"); // Output: Halo, Budi!

function sapa(nama) {
  console.log("Halo, " + nama + "!");
}


