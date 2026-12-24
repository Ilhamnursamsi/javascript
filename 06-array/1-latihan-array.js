console.log("<===>menambahkan olahraga<===>");
const tugas = ["mandi", "sarapan", "tidur", "belajar"];
tugas.push("olahraga");
console.log(tugas); 

console.log("<===>mengubah sarapan menjadi makan pagi<===>");
tugas[1] = "Makan Pagi";
console.log(tugas);

console.log("<===>menghapus tidur di index 2(tidur)<===>");
tugas.splice(2, 1);
console.log(tugas);

console.log(tugas);



