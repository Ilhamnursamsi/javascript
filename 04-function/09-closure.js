/*
 * MATERI: Closure (Tas Ransel Ingatan Function)
 * ------------------------------------`1---------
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







/*console.log("=>function statement");
function hitungOngkir(jarak, berat) {
  const hargaPerKm = 2500;
  const beratPerKg = 2000;
  const total = (hargaPerKm * jarak) + (beratPerKg * berat);
  return total;
}

const totalOngkir = hitungOngkir(200, 16);
console.log(totalOngkir); */

console.log("=> closure");
function penghitungOngkir(hargaPerKm, beratPerKg) {
  function ngitungOngkir(jarak, berat) {
    const totalin = (hargaPerKm * jarak) + (beratPerKg * berat);
    return totalin;
  }

  return ngitungOngkir;
}

const hargaOngkir = penghitungOngkir(2000, 5000);
const totalOngkir = hargaOngkir(2, 5);
console.log(totalOngkir);

/* ============================================================================
CATATAN ALUR EKSEKUSI CLOSURE:

1. const hargaOngkir = penghitungOngkir(2000, 5000);
   - Yang dipanggil : Fungsi pabrik/pembungkus (penghitungOngkir).
   - Yang dikasih   : Tarif dasar (2000 dan 5000).
   - Isi variabel   : Bukan angka, tapi fungsi baru (ngitungOngkir) yang sudah
                      mengingat tarif 2000 dan 5000.
   - Bukti          : Bisa dikasih tanda kurung () di bawah untuk dijalankan.

2. const totalOngkir = hargaOngkir(2, 5);
   - Yang dipanggil : Fungsi hasil rakitan tadi (hargaOngkir).
   - Yang dikasih   : Data paket (jarak = 2, berat = 5).
   - Isi variabel   : Di belakang layar (memori) sebenarnya sudah menghasilkan 
                      angka murni (29000), bukan function lagi—hanya saja belum
                      terlihat di layar sebelum dicetak.
   - Bukti          : Tidak pakai tanda kurung () lagi saat dicetak.

3. console.log(totalOngkir);
   - Tugasnya       : Menampilkan angka 29000 yang sudah tersimpan di memori ke layar.

INTI PEMBEDA:
- hargaOngkir = Kalkulatornya (masih berupa fungsi, makanya bisa dipencet pakai (2, 5)).
- totalOngkir = Angka di layar kalkulatornya (sudah berupa hasil akhir 29000).
============================================================================ */
