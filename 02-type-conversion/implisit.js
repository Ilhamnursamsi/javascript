/*
 * MATERI: Konversi Tipe Data Implisit (Implicit Type Coercion)
 * ------------------------------------------------------------
 * Analogi: Seperti penerjemah otomatis yang diam-diam mengubah tipe data
 * di balik layar supaya operasi (seperti `+` atau `*`) tetap bisa jalan.
 *
 * Poin Penting:
 * - Contoh: `12345` (string) dikali `2` otomatis diubah JS jadi angka.
 * - `true` di operasi matematika otomatis bernilai `1` (`false` bernilai `0`).
 * - Di template literal `${age}`, angka otomatis berubah jadi string.
 */

const age = 20;
const message = `Umur saya adalah: ${age}`;

console.log(message);

const strNumber = "12345";
const result = strNumber * 2;

console.log(result);

const  bool = true;
const resultBool = 1 + bool;

console.log(resultBool);

console.log(typeof message);
console.log(typeof result);
console.log(typeof resultBool);


