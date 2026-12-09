//method ,when a function is attached to a variable/property of a object, it is called a method.

const person ={
    name: "rafi",
    age: 24,
    greet: function (en){
        console.log("hello", this.name);
        console.log("hello", en);
    }
}


person.greet("monster");

function counter() {
  let count = 0;
  for (let i = 0; i < 10; i++) {
    count++;
  }
  console.log(count);
}

counter();

console.log(typeof counter);
console.log(counter.name);
console.dir(counter);
console.dir(person);


// functions as expressions

//add(2,3); // as it is a function expression it cant be called before its declaration
multiply(2,3);// but it has no issue it can be called before declarion

const add = function(a,b){
    return a+b;
}

function multiply(a,b){
    return a*b;
}

console.log(add(2,3));

//arrow functions

const divide = (a,b) => a/b;

console.log(divide(10,2));

const addition = () =>{
    return 10 + 2;
}

console.log(addition());