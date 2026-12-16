/*
 * MATERI: `parseInt()` vs `parseFloat()` (Mengambil Bilangan Bulat dari String)
 * ---------------------------------------------------------------------------
 * Analogi: Kalau `parseFloat()` mengambil angka beserta komanya (desimal),
 * `parseInt()` hanya mengambil bilangan bulatnya saja (bagian di belakang koma dibuang).
 *
 * Poin Penting:
 * - `parseInt("20.333 minyak goreng")` -> hasilnya `20` (bilangan bulat).
 * - `parseFloat("20.333 minyak goreng")` -> hasilnya `20.333` (seperti yang diuji di bawah).
 */

const harga = "20.333 minyak goreng ";
const intFromHarga = parseFloat(harga);
console.log(intFromHarga);
/*console.log(typeof intFromHarga);*/
