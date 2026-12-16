/*
 * MATERI: Contoh Nyata Argument Berupa Object
 * ------------------------------------------
 * Analogi: Daripada mengirim banyak bahan satu per satu (nama, gaji, bonus),
 * kita kirim satu "kotak berkas" utuh (Object karyawan) sebagai argument ke fungsi.
 *
 * Poin Penting:
 * - Mengirim satu elemen Array of Object (`employeesData[0]`) membuat kode jauh lebih rapi.
 * - Di dalam fungsi, propertinya tinggal dibaca lewat `employee.name`, `employee.salary`, dll.
 */

const employeesData = [
  {
    name: "Ilham Nursamsi",
    salary: 100000000,
    bonus: 50000000,
  },
  {
    name: "Nursamsi",
    salary: 50000000,
    bonus: 25000000,
  }
];

function calculateTotalSalary(employee) {
  const totalSalary = employee.salary + employee.bonus;
  return `Total salary for ${employee.name} is: ${totalSalary} as well as the bonus of ${employee.bonus}`;
}

const struk = calculateTotalSalary(employeesData[0]);
console.log(struk);
const struk2 = calculateTotalSalary(employeesData[1]);
console.log(struk2);
