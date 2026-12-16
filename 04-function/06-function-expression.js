/*
 * MATERI: Function Expression
 * ---------------------------
 * Analogi: Kalau Function Declaration itu seperti memasang papan nama toko langsung,
 * Function Expression adalah memasukkan fungsi ke dalam sebuah variabel (`const fn = function() {...}`).
 *
 * Poin Penting:
 * - Karena disimpan ke variabel, umumnya diakhiri titik koma `;` di kurung kurawal penutup.
 * - Tidak kena hoisting penuh seperti Function Declaration—harus didefinisikan dulu baru bisa dipanggil.
 */

const convertCelsiusToFahrenheit = function (temperature) {
  const result = 9 / 5 * temperature + 32;
  return result;
};// menggunakan ;

const temperatureInFahrenheit = convertCelsiusToFahrenheit(90);
console.log(`Hasil konversi ${temperatureInFahrenheit}`);
