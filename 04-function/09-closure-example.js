/*
 * MATERI: Contoh Kasus Nyata Closure (Function Factory & Data Privat)
 * -------------------------------------------------------------------
 * Analogi: `buatDompet` seperti mesin pencetak dompet pribadi. Setiap dompet punya
 * brankas rahasia (`let saldo`) yang hanya bisa dibuka lewat tombol resminya
 * (`cekSaldo`, `nabung`, `tarikTunai`), tidak bisa dibobol langsung dari luar.
 *
 * Poin Penting:
 * - Menunjukkan 2 manfaat utama closure: membuat banyak state terisolasi (`dompetBudi` vs `dompetAni`)
 *   dan menjaga privasi data (encapsulation).
 * - Catatan: Ada typo kecil `,i` di baris tutup `cekSaldo` di bawah jika ingin dijalankan.
 */

// Ini adalah Function Factory untuk mencetak dompet baru
function buatDompet(saldoAwal) {
  // Variabel ini bersifat PRIVAT dan tersimpan di memori (State)
  let saldo = saldoAwal;

  // Mengembalikan objek berisi fungsi-fungsi untuk mengelola saldo
  return {
    cekSaldo: function() {
      return `Saldo saat ini: Rp${saldo}`;
    },i
    nabung: function(jumlah) {
      if (jumlah > 0) {
        saldo += jumlah;
        return `Berhasil menabung Rp${jumlah}. Saldo baru: Rp${saldo}`;
      }
      return "Jumlah tabungan harus lebih dari 0.";
    },
    tarikTunai: function(jumlah) {
      if (jumlah > saldo) {
        return "Gagal: Saldo tidak mencukupi!";
      }
      saldo -= jumlah;
      return `Berhasil tarik Rp${jumlah}. Sisa saldo: Rp${saldo}`;
    }
  };
}

// 1. Mencetak dua dompet berbeda (Function Factory)
const dompetBudi = buatDompet(100000);
const dompetAni = buatDompet(500000);

// 2. Menggunakan fungsi untuk mengubah data (State Persistence)
console.log(dompetBudi.nabung(50000));      // Output: Berhasil menabung Rp50000. Saldo baru: Rp150000
console.log(dompetBudi.tarikTunai(20000));  // Output: Berhasil tarik Rp20000. Sisa saldo: Rp130000

// Saldo Ani tetap aman dan terisolasi dari transaksi Budi
console.log(dompetAni.cekSaldo());          // Output: Saldo saat ini: Rp500000

// 3. Membuktikan Privasi Data
console.log(dompetBudi.saldo);              // Output: undefined (Tidak bisa diakses langsung!)
dompetBudi.saldo = 999999999;               // Tidak akan mengubah saldo asli di dalam closure
console.log(dompetBudi.cekSaldo());         // Output: Saldo saat ini: Rp130000 (Tetap aman!)
