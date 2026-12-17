/*
 * MATERI: Perulangan `while` (Looping Selama Syarat Masih Benar)
 * --------------------------------------------------------------
 * Analogi: Seperti main game—selama nyawa masih tersisa (`nyawa >= 0`), permainan
 * terus berlanjut. Begitu syaratnya tidak terpenuhi lagi, permainan berakhir ("game over").
 *
 * Poin Penting:
 * - Cocok saat kita belum tahu pasti berapa kali putaran terjadi, yang penting ada syarat berhenti.
 * - Pastikan ada pengubah nilai di dalam loop (seperti `nyawa = nyawa - 1`) agar tidak infinite loop!
 */

//contoh perulangan while
let nyawa = 8;
	while (nyawa >= 0) {
	console.log (`Sisa nyawa nya adalah ${nyawa}`);
	nyawa = nyawa - 3; //nyawa--
	}
console.log("game over"); 