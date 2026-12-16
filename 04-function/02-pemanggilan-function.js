/*
 * MATERI: Pemanggilan Function (Function Invocation)
 * --------------------------------------------------
 * Analogi: Menulis nama mesinnya saja (`convertCelsiusToFahrenheit`) berarti cuma
 * menunjuk mesinnya. Menambahkan tanda kurung `(...)` barulah menekan tombol "START".
 *
 * Poin Penting:
 * - `console.log(namaFungsi)` -> hanya menampilkan objek fungsinya, tidak menjalankan isinya.
 * - `namaFungsi(nilai)` -> mengeksekusi kode di dalam blok `{ ... }`.
 */

function convertCelsiusToFahrenheit(temperature) {
    const temperatureInFahrenheit = (9 / 5) * temperature + 32;
  
    console.log('Hasil konversi:', temperatureInFahrenheit);
  }
  
  const temperatureInCelsius = 90;
  
  // Hanya menampilkan nilai function
  console.log(convertCelsiusToFahrenheit);
  // Output => [Function: convertCelciusToFahrenheit]
  
  // Akan menjalankan isi function
  convertCelsiusToFahrenheit(temperatureInCelsius);
  // Output => Hasil konversi: 194