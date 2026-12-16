/*
 * MATERI: Array of Objects (Daftar Berisi Banyak Data Terstruktur)
 * ---------------------------------------------------------------
 * Analogi: Anggap ini seperti buku daftar karyawan atau tabel Excel.
 * Bukunya adalah Array `[...]` (daftar berurutan), dan setiap baris datanya
 * adalah Object `{...}` (kartu profil masing-masing karyawan).
 *
 * Poin Penting:
 * - Format paling sering dipakai di dunia kerja (misalnya data produk, daftar user, hasil API).
 * - Cara aksesnya bertahap: pilih nomor urut dulu `[0]`, lalu pilih labelnya `.name`.
 */

const employeesList = [
  {id: 1, name: "Ega Dwi Agustin", role: "Software Engineer", salary: 150000000},
  {id: 2, name: "Ilham Nursamsi", role: "Software Engineer", salary: 150000000},
  {id: 3, name: "Rizky Maulana", role: "Software Engineer", salary: 150000000},
  {id: 4, name: "Fajar Nugraha", role: "Software Engineer", salary: 150000000},
];
console.log(employeesList[0].name); //output: Ega Dwi Agustin
console.log(employeesList[1].name); //output: Ilham Nursamsi
console.log(employeesList[2].name); //output: Rizky Maulana
console.log(employeesList[3].name); //output: Fajar Nugraha