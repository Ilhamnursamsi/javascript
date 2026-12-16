/*
 * MATERI: Arrow Function (`=>`)
 * -----------------------------
 * Analogi: Arrow function adalah versi "ringkas dan modern" dari Function Expression.
 * Seperti menulis pesan singkat yang tetap punya makna sama tapi lebih hemat ketikan.
 *
 * Poin Penting:
 * - Bentuk lengkap: `(a, b) => { return a + b; }`.
 * - Implicit return (jika cuma 1 baris): `(alas, tinggi) => 0.5 * alas * tinggi` (tanpa `{}` & `return`).
 * - Catatan: Bagian paling atas file ini masih latihan `function hello` (declaration),
 *   sedangkan contoh arrow function-nya ada di bagian bawah (`hitungLuasPersegi`, `luasSegitiga`).
 */

// 1. Buatlah fungsi bernama `hello` yang menerima 2 argumen: `name` dan `origin`.
// 3. Argumen `origin` boleh kosong dengan nilai default adalah "Bandung".
function hello(name, origin = "Bandung") {
  // 2. Kembalikan fungsi tersebut dengan nilai string menggunakan template literals
  return `Halo! Nama saya ${name}. Saya tinggal di ${origin}.`;
}

// 4. Buatlah variabel bernama `rahmat` (name = 'Rahmat', origin = 'Semarang')
const rahmat = hello('Rahmat', 'Semarang');

// 5. Buatlah variabel bernama `indra` (name = 'Indra', tanpa origin)
const indra = hello('Indra');

console.log(rahmat);
console.log(indra);













//test 
console.log("No: 1, menggunakan return");
const hitungLuasPersegi = (sisi) => {
  return sisi * sisi;
}
const sisiSamping = 5
console.log(`Luasnya adalah ${hitungLuasPersegi(sisiSamping)}`);


console.log("No: 2, menggunakan return");
const convertCelciusToFahrenheit = (temperature) => {
  const hitung = (9 / 5) * temperature + 32;
  return hitung;
};

const suhu = convertCelciusToFahrenheit(25);
console.log(`saat ini suhunya adalah ${suhu}°`);



console.log("No: 3, tidak menggunakan return langsung aja");
const luasSegitiga = (alas, tinggi) => 0.5 * alas * tinggi;
console.log(luasSegitiga(7,17));





