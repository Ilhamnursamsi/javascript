/*
 * MATERI: `parseFloat()` (Mengambil Angka / Desimal dari Awal String)
 * ------------------------------------------------------------------
 * Analogi: Seperti menyaring angka dari label teks (misal "5 kg" -> 5, "3.14 m" -> 3.14).
 *
 * Poin Penting:
 * - `parseFloat()` membaca angka dari depan string (termasuk titik desimal)
 *   dan berhenti begitu ketemu huruf/teks.
 * - Catatan: Di baris paling bawah file ini masih `typeof gasLpg` (string awal);
 *   untuk melihat hasil angkanya, cek `floatDariLpg` dan `floatDariGalon`.
 */

const gasLpg = "5 kg";
const galon = "2 liter";

const floatDariLpg = parseFloat(gasLpg);
const floatDariGalon = parseFloat(galon); 

/*console.log(typeof floatDariLpg);
console.log(floatDariLpg);*/

console.log(typeof gasLpg);