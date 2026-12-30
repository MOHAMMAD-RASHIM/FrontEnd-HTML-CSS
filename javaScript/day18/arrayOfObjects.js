let ar = [
  {
    name: "Muhammad Musthafa",
    place: "Madina",
  },
  {
    name: "Ibrahim",
    place: "Makkah",
  },
];

// for (x in ar) {
//   console.log(x, " ", ar[x]); // x gives index, ar[x] gives element that is object in this case.
// }

for (x of ar) {
  console.log(x.name);
}
