// LEXICAL SCOPE OR CLOSURE: Though it is not in the memory, it can still be accessed

function outerFUN() {
  let a = 45;
  return function innerFUN() {
    console.log(a);
  };
}

exmp = outerFUN();
exmp();
