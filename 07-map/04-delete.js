//menghapus nilai di map 
const map = new Map();
map.set("nama", "Ilham");
map.set("pekerjaan", "Software Engineer");
map.set("status", "mahasiswa");

map.delete("status");
console.log(map);