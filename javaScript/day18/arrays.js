// ACCESS ARRAY elements via for loop
let ar = [1, 2, 3, 4, 5];
for (let i = 0; i < ar.length; i++) {
  console.log(ar[i]);
}
// o/p 1 2 3 4 5

// ACCESS ARRAY elements using for...of loop
for (let x of ar) {
  console.log(x);
}
// o/p 1 2 3 4 5

// for in loop gives index
console.log();
console.log("for in loop gives index...");
for (x in ar) {
  console.log(x, "is the index");
  console.log(x + "th index has element " + ar[x]);
}
