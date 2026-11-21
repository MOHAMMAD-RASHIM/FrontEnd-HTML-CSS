// CONSTRUCTOR FUNCTION

// function Student(name, age, skill) {
//   this.name = name;
//   this.age = age;
//   this.skill = skill;

//   this.introduce = function () {
//     console.log(`${name} and ${age} and ${skill}`);
//   };
// }

//Prototype

function Student(name, age, skill) {
  this.name = name;
  this.age = age;
  this.skill = skill;

  Student.prototype.introduce = function () {
    console.log(`${name} and ${age} and ${skill}`);
  };
}

const s1 = new Student("Rashim", 22, "java,python");
s1.introduce();
