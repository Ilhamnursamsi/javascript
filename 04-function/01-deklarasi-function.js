/*
 * MATERI: Deklarasi Function (Function Declaration)
 * ------------------------------------------------
 * Analogi: Function seperti mesin pembuat jus atau resep yang diberi nama.
 * Sekali dirakit, mesin ini bisa dipakai berulang kali tanpa menulis ulang langkahnya.
 *
 * Poin Penting:
 * - Dibuat dengan kata kunci `function namaFungsi(parameter) { ... }`.
 * - Mendefinisikan function saja belum menjalankannya—function baru bekerja saat dipanggil.
 */

function convertCelsiusToFahrenheit(temperature) {
  const temperatureInFahrenheit = 9 / 5 * temperature + 32;

  console.log('Hasil konversi:', temperatureInFahrenheit)
}
const temperature = 20;
convertCelsiusToFahrenheit(temperature);