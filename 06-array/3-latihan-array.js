//1.menggunakan slice untuk menyalin 3 besar 
const peringkat = ["Raka", "Sinta", "Bayu", "Laras", "Dimas"];
const tigaBesar = peringkat.slice(0, 3);
console.log(tigaBesar);

//2.menggunakan array destructuring pada variabel tigabesar
const [juara1, , juara3] = tigaBesar;
console.log(juara1, juara3);
