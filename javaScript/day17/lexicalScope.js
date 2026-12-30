let name = "global name";

function outerFun() {
  let name = "outerFun name";
  function inner() {
    console.log("Inner function sees: " + name);
  }
  return inner;
}

function another() {
  let name = "another function name";
  let fn = outerFun();
  fn();
}

another();
