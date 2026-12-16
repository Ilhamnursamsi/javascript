/*
 * MATERI: Object (Data Berpasangan Key-Value)
 * -------------------------------------------
 * Analogi: Object seperti kartu identitas (KTP) atau profil seseorang.
 * Setiap informasi punya labelnya sendiri (`name`, `role`, `salary`), bukan nomor urut.
 *
 * Poin Penting:
 * - Ditulis menggunakan tanda kurung kurawal `{...}`.
 * - Berisi pasangan `key: value` (properti dan nilainya).
 * - Mengakses datanya pakai titik (dot notation), contoh: `user.name`.
 */

const user = {
  name: "Ilham Nursamsi",
  role: "Software Engineer",
  salary: 150000000
};

console.log(user.name); //output: Ilham Nursamsi
console.log(user.role); //output: Software Engineer
console.log(user.salary); //output: 150000000