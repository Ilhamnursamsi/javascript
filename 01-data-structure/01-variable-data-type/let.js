/*
 * MATERI: Variabel `let` (Nilai Bisa Diubah)
 * ------------------------------------------
 * Analogi: Anggap `let` seperti papan tulis. Tulisan di dalamnya bisa dihapus
 * dan diganti berkali-kali kapan pun dibutuhkan.
 *
 * Poin Penting:
 * - Cocok untuk data yang memang akan berubah seiring berjalannya program
 *   (contoh: umur, skor game, counter loop, nama yang diperbarui).
 * - Tidak perlu menulis `let` lagi saat mengubah nilainya, cukup panggil nama variabelnya.
 */

let isName = "Ilham";
let isAge = 20;
let isJob = "Software Engineer";
console.log(`Hello, my name is ${isName} and I am ${isAge} years old.`);

isAge = 21;
console.log(`Hello, my name is ${isName} and I am ${isAge} years old.`);

isName = "Ilham Nursamsi";
console.log(`Hello, I am a ${isJob} and my name is ${isName}. and I am ${isAge} years old.`);