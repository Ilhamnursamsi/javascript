function buatTombolLike() {
let jumlahLike = 0;
	return function() {
	++jumlahLike;
	return `Total Like: ${jumlahLike}`;
} }
const likePostinganA = buatTombolLike();


console.log(likePostinganA());
console.log(likePostinganA());
console.log(likePostinganA());
console.log(likePostinganA());