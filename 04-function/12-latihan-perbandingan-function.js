/*
 * MATERI: Latihan Perbandingan 3 Cara Membuat Function
 * ----------------------------------------------------
 * Analogi: Sama-sama bikin kalkulator ongkir (tujuan sama), tapi ditulis dengan
 * 3 gaya penulisan berbeda di JavaScript:
 * 1. Function Statement / Declaration (`function hitungOngkir(...) {}`)
 * 2. Function Expression (`const hitungOngkirPaket = function(...) {}`)
 * 3. Arrow Function (`const jumlahOngkir = (...) => {}`)
 */

// no 1 
console.log("1. funcion statement");
function hitungOngkir(jarak, berat) {
  const jarakOngkir = 2000; //per kilometer
  const beratOngkir = 5000; //perkilogram

  const hitungTotal = (jarak * jarakOngkir) + (berat * beratOngkir);
  return hitungTotal;
}

const hitungSemuanya = hitungOngkir(10, 50);
console.log(hitungSemuanya);

//no 2 
console.log("2. funcion ekspression");
const hitungOngkirPaket = function(jarak, berat) {
  const perJarak = 2000;
  const perBerat = 5000;

  const hitungJumlah = (perJarak * jarak) + (perBerat * berat);
  return hitungJumlah;
};

const seluruhnya = hitungOngkirPaket(10, 50);
console.log(seluruhnya);

//no 3 
console.log("3. funcion arrow");
const jumlahOngkir = (jarak, berat) => {
  const jarakPerKm = 2000;
  const beratPerKg = 5000;

  const totalin = (jarakPerKm * jarak) + (beratPerKg * berat);
  return totalin;
};

const mentotalkan = jumlahOngkir(10, 50);
console.log(mentotalkan); 
