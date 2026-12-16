/*
 * MATERI: Parameter & Default Parameter pada Function
 * ---------------------------------------------------
 * Analogi: Parameter adalah "wadah/slot input" pada mesin, sedangkan Default Parameter
 * (`temperature = 50`) adalah nilai cadangan otomatis kalau pengguna lupa mengisi input.
 *
 * Poin Penting:
 * - Jika argument tidak dikirim saat pemanggilan, parameter otomatis bernilai `undefined`.
 * - Bisa dicek manual pakai `if (temperature !== undefined)` atau langsung pakai default value `= 50`.
 */

console.log(`=== 1 paremater menggunakan conditional if===`)// menggunakan conditioanl if 
function convertCelsiusToFahrenheit(temperature) {
  if (temperature !== undefined) { // <-- conditional statement (perintah kondisional)
    const temperatureInFahrenheit = 9 / 5 * temperature + 32;

    console.log('Hasil konversi:', temperatureInFahrenheit);
  }
}

const temperature = 20;
convertCelsiusToFahrenheit(temperature);

console.log(`=== 2parameter langsung diberi nilai default===`);
function convertCelsiusToFahrenheit(temperature = 50) {
  const temperatureInFahrenheit = 9 / 5 * temperature + 32;

  console.log('Hasil konversi:', temperatureInFahrenheit);
}

// Menggunakan default value
convertCelsiusToFahrenheit(); // output: Hasil konversi: 122

// Menggantikan default value
convertCelsiusToFahrenheit(90); // output: Hasil konversi: 194