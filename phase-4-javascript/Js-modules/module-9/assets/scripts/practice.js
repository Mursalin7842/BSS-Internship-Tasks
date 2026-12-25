let person = {
  name: "Max",
  age: 30,
  hobbies: ["Sports", "Cooking"],
  greet: function () {
    alert("Hi there!");
  },
  1.9: "number as a key",
};

person.cgpa = 3.5;
person.gender = "male";

//person.age = 31; or
person["age"] = 31;

//delete person.hobbies; // removing specific properties

console.log(person);
//person.greet();

console.log(person["name"]);

console.log(person["1.9"]);
console.log(person[1.9]);


// ... spread operator

const person2 = {...person};

console.log(person2);

person2.name = "Manu";  // did not effect original person

console.log(person2);
console.log(person);

//person2.hobbies = ['name','age','gender']; // this will not effect original array because we are overwriting the whole array

person2.hobbies.push('new hobby'); // this will effect original array if we dont directly overwrite

console.log(person2);
console.log(person.hobbies);
const mybj = {
  hisName: "Max",
  hisAge: 30,
  theGender: "male"
};

const person3 = Object.assign({},person,mybj);
console.log("person3");
console.log(person3);