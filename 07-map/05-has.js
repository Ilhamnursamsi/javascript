const map = new Map([
  ["nama", "Ilham"],
  ["status", "Mahasiswa"],
  ["pekerjaan", "Software Engineer"]
])

console.log(map.has("nama"));//true
console.log(map.has("pekerjaan"));//true
console.log(map.has("buku"));// false