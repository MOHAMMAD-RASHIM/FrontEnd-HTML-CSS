const greet = {
  name: "Rashim",
  age: 22,
  fun() {
    console.log(this);
  },
};

greet.fun();
