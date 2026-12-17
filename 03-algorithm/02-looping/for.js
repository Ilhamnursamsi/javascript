/*
 * MATERI: Perulangan `for` (Looping dengan Jumlah Putaran Jelas)
 * --------------------------------------------------------------
 * Analogi: Seperti mesin fotokopi yang sudah disetel mencetak dari halaman 0
 * sampai halaman terakhir secara otomatis tanpa harus ditulis satu per satu.
 *
 * Poin Penting:
 * - Punya 3 bagian: titik awal (`let i = 0`), syarat berhenti (`i < listAngka.length`),
 *   dan langkah maju (`i++`).
 * - Sangat cocok untuk menelusuri isi Array dari index pertama sampai terakhir.
 */

const listAngka = [10,20,30,40,50];

for (let l = 1; l < listAngka.length; l++) { //i = i + 1
  console.log(`Angka ke-${l} adalah ${listAngka[l]}`);
}