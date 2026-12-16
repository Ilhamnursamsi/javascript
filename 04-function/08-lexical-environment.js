/*
 * MATERI: Lexical Environment (Denah Akses Memori)
 * ------------------------------------------------
 * Analogi: Seperti denah ruangan rumah—anak di dalam kamar (inner scope) boleh melihat
 * dan memakai barang di ruang keluarga (outer/global scope), tapi orang di ruang keluarga
 * tidak bisa mengintip ke dalam kamar.
 *
 * Poin Penting:
 * - Akses variabel ditentukan dari posisi di mana kode DITULIS (lexical), bukan di mana dipanggil.
 * - Setiap fungsi punya "kotak memori lokal" sendiri plus tautan ke lingkungan luarnya.
 */

//Kotak memori otomatis tempat fungsi menyimpan variabelnya sendiri sekaligus punya akses ke variabel luarnya.

const pesanLuar = "Dari luar"; // Masuk kotak memori global

function tampilkan() {
  const pesanDalam = "Dari dalam"; // Masuk kotak memori milik tampilkan()
  console.log(pesanLuar);  // Bisa ambil dari luar
  console.log(pesanDalam); // Bisa ambil dari dalam sendiri
}
tampilkan();//
