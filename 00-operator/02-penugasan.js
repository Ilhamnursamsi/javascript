// ================================================
// 02. OPERATOR PENUGASAN (ASSIGNMENT)
// ================================================
// Analogi: kotak penyimpanan (variabel). "=" artinya masukin barang ke kotak,
// sedangkan +=, -=, dst. itu versi singkat buat ngubah isi kotak yang sama.

console.log("=== 1. Penugasan Dasar & Aritmatika ===");

let skor = 10; // (=) mengisi nilai awal
console.log("Nilai awal (=) :", skor); // 10

skor += 5; // sama dengan: skor = skor + 5
console.log("Setelah (+= 5) :", skor); // 15

skor -= 3; // sama dengan: skor = skor - 3
console.log("Setelah (-= 3) :", skor); // 12

skor *= 2; // sama dengan: skor = skor * 2
console.log("Setelah (*= 2) :", skor); // 24

skor /= 4; // sama dengan: skor = skor / 4
console.log("Setelah (/= 4) :", skor); // 6

// Info tambahan: %= dan **= juga ada kalau butuh sisa bagi / pangkat singkat.

// ================================================
// 2. Logical Assignment (&&=, ||=, ??=)
// ================================================
// Ini versi singkat untuk mengisi variabel berdasarkan kondisi tertentu.

console.log("\n=== 2. Logical Assignment ===");

// a) AND Assignment (&&=)
// Analogi: "Kalau pintunya memang sudah terbuka (truthy), baru ganti isinya."
// Artinya: ubah variabel HANYA JIKA nilai sebelumnya truthy.
let statusLogin = "online";
statusLogin &&= "sedang bermain"; // berubah karena "online" itu truthy
console.log("&&= (truthy) :", statusLogin); // "sedang bermain"

let statusKosong = "";
statusKosong &&= "sedang bermain"; // tidak berubah karena "" itu falsy
console.log("&&= (falsy)  :", statusKosong); // ""

// b) OR Assignment (||=)
// Analogi: "Kalau gelasnya kosong / nilainya falsy, isi dengan cadangan."
// Hati-hati: 0, "", false, null, undefined dianggap falsy!
let namaUser = "";
namaUser ||= "Tamu"; // berubah karena "" itu falsy
console.log("||= (falsy)  :", namaUser); // "Tamu"

let jumlahItem = 0;
jumlahItem ||= 5; // ikut berubah jadi 5 padahal 0 bisa jadi angka valid!
console.log("||= (angka 0):", jumlahItem); // 5

// c) Nullish Coalescing Assignment (??=)
// Analogi: "Isi dengan cadangan HANYA kalau benar-benar kosong (null / undefined)."
// Lebih aman buat angka 0 atau string kosong "".
let stok = 0;
stok ??= 10; // TETAP 0 karena 0 bukan null/undefined
console.log("??= (angka 0)   :", stok); // 0

let bio = null;
bio ??= "Belum ada bio"; // berubah karena bio null
console.log("??= (null)      :", bio); // "Belum ada bio"

let tema; // undefined
tema ??= "dark"; // berubah karena tema undefined
console.log("??= (undefined) :", tema); // "dark"
