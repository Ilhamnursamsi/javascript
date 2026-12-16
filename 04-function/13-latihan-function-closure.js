/*
 * MATERI: Latihan Gabungan Function & Closure (Kasir & Diskon)
 * ------------------------------------------------------------
 * Latihan mandiri yang menggabungkan:
 * 1. Function Declaration (`hitungTotalHarga`) dengan parameter & return.
 * 2. Function Expression + Conditional (`cekUsia`).
 * 3. Closure (`buatDiskon`) yang "mengingat" `persenDiskon` untuk dipakai pada harga apa pun.
 *
 * Catatan: Di bagian paling bawah masih ada kerangka `const buatDiskon` yang belum selesai
 * (akan bentrok nama jika dijalankan bersamaan dengan `function buatDiskon` di atasnya).
 */

function hitungTotalHarga(hargaSatuan, jumlahBeli) {
  return hargaSatuan * jumlahBeli;
}

const jumlahTotal = hitungTotalHarga(15000, 4);
console.log(`semuanya adalah ${jumlahTotal}`);

//no 2
console.log("<==>No2<==>");
const cekUsia = function (umur) {
  if (umur >= 17) {
    return "Boleh Buat KTP";
  } else {
    return "Belum cukup umur";
  }
}

console.log(`usia pertama ${cekUsia(20)} dan usia kedua ${cekUsia(15)}`);

//no 3
console.log("<==>3<==>");
function buatDiskon(persenDiskon) {
  return function(hargaAwal) {
    return hargaAwal - (hargaAwal * persenDiskon / 100)
  }
}
const diskonLebaran = buatDiskon(20);
console.log(`hasil dari diskon ${diskonLebaran(100000)}`)

//
const buatDiskon = function(persenDiskon){
  
}