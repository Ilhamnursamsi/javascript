/*
 * MATERI: Kombinasi Struktur Data + Algoritma
 * -------------------------------------------
 * Analogi: Struktur data (Array of Objects) adalah "bahan mentahnya" di gudang,
 * sedangkan Algoritma (`for` + `if-else`) adalah "mesin pengolahnya" di pabrik.
 *
 * Poin Penting:
 * - Hampir semua program nyata bekerja dengan pola ini:
 *   1. Simpan data terstruktur (`dataKaryawan`).
 *   2. Telusuri datanya satu per satu (`for` loop).
 *   3. Ambil keputusan pada tiap data (`if-else`).
 */

// 1. Data (Struktur Data)
const dataKaryawan = [
  { nama: "Budi", performa: 85 },
  { nama: "Ani", performa: 60 },
  { nama: "Candra", performa: 90 }
];

// 2. Mesin Pengolah (Algoritma)
for (let i = 0; i < dataKaryawan.length; i++) {
  const karyawan = dataKaryawan[i];
 
  // Keputusan pakai If-Else & Boolean
  if (karyawan.performa >= 75) {
    console.log(karyawan.nama + " dapat bonus!");
  } else {
    console.log(karyawan.nama + " perlu evaluasi.");
  }
}