// ================================================
// 03. OPERATOR PERBANDINGAN, TERNARY & NULLISH (??)
// ================================================
// Hasil perbandingan selalu boolean: true (benar) atau false (salah).

console.log("=== 1. Operator Perbandingan ===");

// Biasakan pakai === dan !== (strict) karena ngecek NILAI sekaligus TIPE DATA.
// Analogi: === itu satpam teliti (cek KTP + wajah), == cuma lihat sekilas.
console.log("5 === 5   :", 5 === 5); // true (sama nilai & sama tipe number)
console.log("5 === '5' :", 5 === "5"); // false (beda tipe: number vs string)
console.log("5 !== '5' :", 5 !== "5"); // true (memang tidak sama tipenya)

// Perbandingan besaran angka
console.log("10 > 5    :", 10 > 5); // true
console.log("10 < 5    :", 10 < 5); // false
console.log("10 >= 10  :", 10 >= 10); // true (lebih besar atau sama dengan)
console.log("8 <= 5    :", 8 <= 5); // false (lebih kecil atau sama dengan)

// ================================================
// 2. Operator Kondisi / Ternary (? :)
// ================================================
// Bentuk: kondisi ? nilaiJikaBenar : nilaiJikaSalah
// Analogi: if-else versi satu baris biar rapi dan ringkas.

console.log("\n=== 2. Operator Ternary (? :) ===");

const umur = 19;
const statusSIM = umur >= 17 ? "Boleh bikin SIM" : "Belum cukup umur";
console.log("Status SIM:", statusSIM); // "Boleh bikin SIM"

const nilaiUjian = 65;
const keterangan = nilaiUjian >= 75 ? "Lulus" : "Remedial";
console.log("Hasil ujian:", keterangan); // "Remedial"

// ================================================
// 3. Nullish Coalescing (??)
// ================================================
// Mengembalikan nilai kanan HANYA jika nilai kiri null atau undefined.
// Analogi: punya tombol cadangan yang cuma aktif kalau nilai utamanya benar-benar
// tidak ada (null / undefined), bukan karena angkanya 0 atau teks kosong "".

console.log("\n=== 3. Nullish Coalescing (??) ===");

const namaPanggilan = null;
console.log("null ?? 'Anonim'      :", namaPanggilan ?? "Anonim"); // "Anonim"

const alamat = undefined;
console.log("undefined ?? 'Belum'  :", alamat ?? "Belum diisi"); // "Belum diisi"

// Beda ?? dengan || saat ketemu 0 atau ""
const volume = 0;
console.log("0 ?? 50  (aman!)      :", volume ?? 50); // 0
console.log("0 || 50  (hati-hati!) :", volume || 50); // 50

const catatan = "";
console.log("'' ?? 'Kosong'        :", catatan ?? "Kosong"); // ""
console.log("'' || 'Kosong'        :", catatan || "Kosong"); // "Kosong"
