// 2nd context of this keyword
// Inside a regular function i.e standalone function

function fun() {
  console.log(this);
}
fun();

// OUTPUT
// In browser, it is window object
// In node, it is global object
