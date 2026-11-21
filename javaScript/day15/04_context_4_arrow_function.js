// let fun = () => {
//   console.log(this); // o/p: empty object
// };
// fun();

let name = "Rashim";
const greet = {
  name: "Rahman",
  age: 22,
  fun: () => {
    console.log(this.name);
  },
};
greet.fun();
