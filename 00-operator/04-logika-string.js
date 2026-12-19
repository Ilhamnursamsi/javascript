// ================================================
// 04. OPERATOR LOGIKA & PENGGABUNGAN STRING
// ================================================

console.log("=== 1. Operator Logika (&&, ||, !) ===");

const sudahLogin = true;
const punyaTiket = false;

// a) AND (&&) — semua syarat HARUS true biar hasilnya true
// Analogi: masuk bioskop -> harus punya tiket DAN datang di jam yang benar.
console.log("true && true   :", true && true); // true
console.log("login && tiket :", sudahLogin && punyaTiket); // false

// b) OR (||) — cukup SATU syarat saja yang true biar hasilnya true
// Analogi: bayar jajan -> boleh pakai QRIS ATAU uang tunai.
console.log("login || tiket :", sudahLogin || punyaTiket); // true
console.log("false || false :", false || false); // false

// c) NOT (!) — membalik nilai boolean (true <-> false)
// Analogi: tombol saklar kebalikan / kata "bukan".
console.log("!true          :", !true); // false
console.log("!punyaTiket    :", !punyaTiket); // true
console.log("!!'halo'       :", !!"halo"); // true (trik cek truthy jadi boolean)

// Bonus paham: di JavaScript, && dan || bisa mengembalikan nilai asli (short-circuit)
const namaTampil = "" || "Pengunjung";
console.log("Short-circuit || :", namaTampil); // "Pengunjung"
const salam = sudahLogin && "Selamat datang kembali!";
console.log("Short-circuit && :", salam); // "Selamat datang kembali!"

// ================================================
// 2. Penggabungan String (+)
// ================================================
// Analogi: kayak lem yang nyambungin potongan teks jadi satu kalimat.

console.log("\n=== 2. Penggabungan String (+) ===");

const namaDepan = "Arsy";
const namaBelakang = "Pratama";
const namaLengkap = namaDepan + " " + namaBelakang;
console.log("Gabung teks      :", namaLengkap); // "Arsy Pratama"

// Hati-hati saat nyampur string dan number!
// Karena JavaScript baca dari kiri ke kanan, begitu ketemu string, sisanya ikut digabung jadi string.
console.log("'Skor: ' + 10    :", "Skor: " + 10); // "Skor: 10"
console.log("10 + 5 + ' poin' :", 10 + 5 + " poin"); // "15 poin" (dijumlah dulu)
console.log("'Poin: ' + 10 + 5:", "Poin: " + 10 + 5); // "Poin: 105" (digabung jadi teks!)
console.log("'Poin: ' + (10+5):", "Poin: " + (10 + 5)); // "Poin: 15" (pakai kurung biar aman)

// Tips modern: pakai Template Literal (`...`) supaya lebih enak dibaca
console.log(`Template literal : Halo, ${namaLengkap}!`);
