const map = new Map([
  ["nama", "Ilham"], 
  ["status", "Mahasiswa"],
  ["pekerjaan", "Software Engineer"]
])

console.log(map.size);

//penambahan data 
map.set("usia", "19");
console.log(map.size);// hasil akhir jadi 4 datanya 
console.log(map);