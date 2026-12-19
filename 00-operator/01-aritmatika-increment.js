// ================================================
// 01. OPERATOR ARITMATIKA, INCREMENT & DECREMENT
// ================================================
// Analoginya kayak kalkulator sehari-hari buat ngitung angka.

console.log("=== 1. Operator Aritmatika ===");

const angkaA = 10;
const angkaB = 3;

console.log("Penjumlahan (+) :", angkaA + angkaB); // 13
console.log("Pengurangan (-) :", angkaA - angkaB); // 7
console.log("Perkalian   (*) :", angkaA * angkaB); // 30
console.log("Pembagian   (/) :", angkaA / angkaB); // 3.3333...

// Modulus (%) = sisa bagi
// Analogi: punya 10 permen dibagi rata ke 3 teman -> tiap orang dapat 3, sisa 1.
console.log("Modulus     (%) :", angkaA % angkaB); // 1
console.log("Cek genap/ganjil:", 8 % 2); // 0 (genap), kalau 1 berarti ganjil

// Exponentiation (**) = pangkat
console.log("Pangkat     (**):", angkaA ** angkaB); // 10^3 = 1000

// Urutan pengerjaan (precedence): kurung -> pangkat -> kali/bagi/modulus -> tambah/kurang
console.log("Urutan hitung   :", 2 + 3 * 4); // 14 (bukan 20)
console.log("Pakai kurung    :", (2 + 3) * 4); // 20

// ================================================
// 2. Increment (++) — dari file increment.js kamu
// ================================================
// Analogi gampangnya:
// - Pre (++x)  : tambah dulu di kasir, baru cetak struk (nilai baru dipakai).
// - Post (a++) : cetak struk dulu pakai nilai lama, baru angkanya ditambah.

console.log("\n=== 2. Increment (++) ===");

// preincrement
console.log("preIncrement");
let x = 3;
const hasil = ++x; // x ditambah jadi 4 dulu, baru disimpan ke hasil
console.log(hasil); // 4
console.log(x); // 4

// postincrement
console.log("postIncrement");
let a = 3;
const result = a++; // nilai lama (3) disimpan ke result dulu, baru a jadi 4
console.log(result); // 3
console.log(a); // 4

// ================================================
// 3. Decrement (--) — kebalikan dari increment
// ================================================
// Sama konsepnya, bedanya dikurangi 1.

console.log("\n=== 3. Decrement (--) ===");

// predecrement
console.log("preDecrement");
let y = 3;
const hasilKurang = --y; // y dikurangi jadi 2 dulu, baru disimpan
console.log(hasilKurang); // 2
console.log(y); // 2

// postdecrement
console.log("postDecrement");
let b = 3;
const resultKurang = b--; // nilai lama (3) disimpan dulu, baru b jadi 2
console.log(resultKurang); // 3
console.log(b); // 2
