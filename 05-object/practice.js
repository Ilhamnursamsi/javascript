console.log("soal 1");
const profilSiswa = {
  nama: "Raka",
  umur: 17,
  jurusan: "Rekayasa Perangkat Lunak",
  aktif: true,
};

const {nama, jurusan} = profilSiswa;
console.log(`Halo, nama saya ${nama} dari jurusan ${jurusan}`);

profilSiswa.umur = 18;
console.log(profilSiswa.umur);

profilSiswa.kota = "Cirebon";
console.log(profilSiswa);

delete profilSiswa.aktif;
console.log(profilSiswa);