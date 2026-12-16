/*
 * MATERI: Return Value (Nilai Kembalian Function)
 * ----------------------------------------------
 * Analogi: Beda dengan `console.log` yang cuma "teriak hasil di layar", `return` itu
 * seperti kasir yang menyerahkan uang kembalian ke tanganmu—uangnya bisa dipakai lagi!
 *
 * Poin Penting:
 * - Tanpa `return`, hasil pemanggilan function akan bernilai `undefined`.
 * - Begitu JavaScript menemui `return`, eksekusi function langsung berhenti (kode di bawahnya tidak dijalankan).
 */

function convertCelsiusToFahrenheit(temperature) {
  const result = (9 / 5) * temperature + 32;
  return result;
}

const temperatureInFahrenheit = convertCelsiusToFahrenheit(90);
console.log('Hasil konversi:', temperatureInFahrenheit);

/* Output:
Hasil konversi: 194
*/