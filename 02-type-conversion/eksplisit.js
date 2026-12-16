/*
 * MATERI: Konversi Tipe Data Eksplisit (Explicit Type Conversion)
 * ---------------------------------------------------------------
 * Analogi: Seperti menukar uang secara sadar di kasir—kita sendiri yang secara
 * jelas memerintahkan JavaScript untuk mengubah suatu tipe data ke tipe lain.
 *
 * Poin Penting:
 * - Ke String: pakai `String(nilai)` atau `nilai.toString()`.
 * - Ke Number: pakai `Number(nilai)`.
 * - Hasilnya jelas dan mudah ditebak karena kita tulis langsung perintah konversinya.
 */

// --- BAGIAN 1: Mengubah ke String ---
const number = 123;
const boolean = true;
      
const strNumber = String(number);        // Mengubah number menjadi string
const strBoolean = boolean.toString();   // Mengubah boolean menjadi string
  
// --- BAGIAN 2: Mengubah ke Number (Pakai nama variabel berbeda) ---
const teksAngka = `123`;
const strFloat = `3.14`;

const numFromString = Number(teksAngka);
const floatFromString = Number(strFloat); // Huruf 'F' disesuaikan
const numFromBoolean = Number(boolean);   // Pakai variabel 'boolean' dari atas

// --- BAGIAN 3: Menampilkan Hasil ---
console.log(strNumber);        // Output: 123 (tipe: string)
console.log(strBoolean);       // Output: true (tipe: string)

console.log(typeof strNumber); // Output: string
console.log(typeof strBoolean);// Output: string

console.log(numFromString);    // Output: 123 (tipe: number)
console.log(floatFromString);  // Output: 3.14 (tipe: number)
console.log(numFromBoolean);   // Output: 1 (tipe: number)
