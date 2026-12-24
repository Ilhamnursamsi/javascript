const menuKafe = new Map([
  ["kopi hitam", 15000],
  ["latte", 22000],
  ["matcha", 25000]
])
console.log(menuKafe);
menuKafe.set("croissant", 18000);
menuKafe.set("kopi hitam", 17000);

console.log(menuKafe.has("matcha"));

console.log(menuKafe.get("latte"));

menuKafe.delete("matcha");
console.log(menuKafe);

console.log(menuKafe.size);

