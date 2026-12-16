/*
 * MATERI: Closure (Tas Ransel Ingatan Function)
 * ---------------------------------------------
 * Analogi: Ketika fungsi luar (`buatSapaan`) sudah selesai berjalan dan "tutup kantor",
 * fungsi di dalamnya keluar sambil membawa "tas ransel" berisi variabel dari kantor tadi (`kata`).
 *
 * Poin Penting:
 * - Closure terjadi saat inner function tetap mengingat dan mengakses variabel outer function
 *   meskipun outer function-nya sudah selesai dieksekusi.
 * - Level materi: Intermediate (fondasi penting untuk React Hooks, state privat, & currying).
 */

function buatSapaan(kata) {
  // 'kata' tersimpan di lexical environment milik buatSapaan
  return function (nama) {
    console.log(kata + ", " + nama);
  };
}

const sapaPagi = buatSapaan("Selamat pagi");
sapaPagi("Budi"); // Output: Selamat pagi, Budi


//closure versi arrow function
console.log("No 1 closure pake arrow")
const multiply = (x) => (num) => x * num;
const pertama = multiply(6);
console.log(`ini adalah closure pake arrow pertama ${pertama(2)}`);