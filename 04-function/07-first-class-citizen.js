/*
 * MATERI: First-Class Citizen (Fungsi Diperlakukan Sebagai Data)
 * --------------------------------------------------------------
 * Analogi: Di JavaScript, fungsi punya "hak warga kelas satu" sama seperti angka atau string:
 * bisa disimpan di kotak variabel, dikirim sebagai oleh-oleh (argument), dan dikembalikan oleh fungsi lain.
 *
 * Poin Penting:
 * - Konsep inilah yang memungkinkan adanya callback (`calculate(multiply, 2, 4)`),
 *   higher-order function, dan closure di JavaScript.
 */

//Fungsi diperlakukan seperti data biasa (bisa disimpan di variabel dan dikirim sebagai parameter).

function multiply(a, b) {
  return a * b;
}

function calculate(operation, numA, numB) {
  return operation(numA, numB);
}

const result = calculate(multiply, 2, 4);
console.log(result);






//function 2 
function multiplier(x) {
  return function (num) {
    return x * num;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(10));
console.log(triple(11));

/* Output:
20
33
*/

//function 3 
// Disimpan ke dalam variabel
const sapa = function (nama) {
  return "Halo, " + nama;
};

// Dikirim sebagai parameter ke fungsi lain
function jalankan(fungsi) {
  console.log(fungsi("Budi"));
}

jalankan(sapa); // Output: Halo, Budi


//only test
console.log("=== bagian contoh 3 saja===")
function multiplyBy(x) {
  return function(num) {
    return x * num;
  }
}

const pertama = multiplyBy(5);
console.log(pertama(2));
