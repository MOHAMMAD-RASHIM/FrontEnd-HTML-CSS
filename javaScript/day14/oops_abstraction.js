class Student {
  constructor(id, name, age) {
    if (new.target == Student) {
      throw new Error(
        "This object cannot be instantiated bcz it is an abstract class and an abstract class cannot be used to create an object...",
      );
    }
  }
}

const s1 = new Student(1, "rashim", 22);
