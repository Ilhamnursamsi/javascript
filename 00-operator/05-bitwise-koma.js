// ================================================
// 05. OPERATOR BITWISE & OPERATOR KOMA (Bonus/Lanjutan)
// ================================================
// Catatan penting:
// Operator ini JARANG dipakai di pemrograman web sehari-hari (biasanya kepake
// di optimasi level rendah, enkripsi, permission flag, atau game dev).
// Dipisah di file paling bawah supaya nggak ganggu catatan utama kamu!

console.log("=== 1. Operator Bitwise (&, |, ^, ~, <<, >>) ===");
// Analogi: angka desimal diubah dulu ke deretan saklar lampu 0 (mati) dan 1 (nyala) / biner.
// Contoh:
// 5 dalam biner = 0101
// 3 dalam biner = 0011

const a = 5; // 0101
const b = 3; // 0011

// AND (&): nyala (1) kalau KEDUA bit sama-sama 1
// 0101 & 0011 = 0001 -> 1
console.log("5 & 3  (AND)         :", a & b, "| biner:", (a & b).toString(2)); // 1

// OR (|): nyala (1) kalau SALAH SATU bit bernilai 1
// 0101 | 0011 = 0111 -> 7
console.log("5 | 3  (OR)          :", a | b, "| biner:", (a | b).toString(2)); // 7

// XOR (^): nyala (1) kalau kedua bit BERBEDA
// 0101 ^ 0011 = 0110 -> 6
console.log("5 ^ 3  (XOR)         :", a ^ b, "| biner:", (a ^ b).toString(2)); // 6

// NOT (~): membalik semua bit (di JS pakai rumus 32-bit two's complement: -(n + 1))
// ~5 = -(5 + 1) = -6
console.log("~5     (NOT)         :", ~a); // -6

// Left Shift (<<): geser bit ke kiri (efeknya kayak dikali 2 pangkat n)
// 0101 << 1 = 1010 -> 10
console.log("5 << 1 (Left Shift)  :", a << 1, "| biner:", (a << 1).toString(2)); // 10

// Right Shift (>>): geser bit ke kanan (efeknya kayak dibagi 2 pangkat n, dibulatkan ke bawah)
// 0101 >> 1 = 0010 -> 2
console.log("5 >> 1 (Right Shift) :", a >> 1, "| biner:", (a >> 1).toString(2)); // 2

// ================================================
// 2. Operator Koma (,)
// ================================================
// Menjalankan beberapa ekspresi berurutan dari kiri ke kanan,
// lalu mengembalikan hasil ekspresi yang PALING KANAN (terakhir).
// Analogi: ngerjain beberapa tugas sekaligus dalam satu baris, tapi yang dilaporkan cuma hasil akhir.

console.log("\n=== 2. Operator Koma (,) ===");

let n = 1;
const hasilKoma = (n++, n += 5, n * 2);
// Urutan proses:
// 1) n++    -> n jadi 2
// 2) n += 5 -> n jadi 7
// 3) n * 2  -> 14 (nilai ini yang dikembalikan ke hasilKoma)
console.log("Nilai n akhir :", n); // 7
console.log("hasilKoma     :", hasilKoma); // 14

// Contoh yang kadang ditemui: dua variabel jalan bareng di dalam loop `for`
for (let i = 0, j = 3; i < j; i++, j--) {
  console.log(`Loop i=${i}, j=${j}`);
}
