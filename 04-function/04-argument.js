/*
 * MATERI: Argument pada Function
 * ------------------------------
 * Analogi: Jika Parameter adalah "slot kosong" di resep (`temperature` di definisi fungsi),
 * maka Argument adalah "bahan asli" yang kamu masukkan ke slot tersebut saat memasak (`10`).
 *
 * Poin Penting:
 * - Parameter = nama variabel di definisi fungsi.
 * - Argument = nilai nyata (angka, string, variabel, objek) yang dikirim saat fungsi dipanggil.
 */

function convertCelsiusToFahrenheit(temperature) {
  const temperatureInFahrenheit = 9 / 5 * temperature + 32;

  console.log('Hasil konversi:', temperatureInFahrenheit);
}

const temperature = 10;
convertCelsiusToFahrenheit(temperature);