// let fun = () => {
//   console.log(this); // o/p: empty object
// };
// fun();

let name = "Rashim";
const greet = {
  name: "Rahman",
  age: 22,
  fun: () => {
    let name = "Raheem";
    console.log(this.name); // undefined
    console.log(this); // empty object
  },
};
greet.fun();
