let name = "rafi";

var nameV  = "salin";

function greet(){
    let age = 24;

    let name = "Mursaline"; // shadowing the global variable name as they are in different scopes
    console.log(name,age,nameV); 

    var isAccessible = "only accessible inside the function"; // var is function scoped
    console.log(isAccessible);
}

// let name = "siam"; //cant redeclared the var , but with var 
// we can redeclared the variable in the same scope

var nameV = "siam"; // we can redeclared the variable in the same scope with var

greet();

// console.log(name,age); //cant access outside its declared scope

// console.log(isAccessible); // cant access 

if (name === "rafi"){
    let hobbies = "playing football"; // block scoped
    var bornIn = 'Dhaka';
    const id ="1234";
}

console.log(bornIn); 
// console.log(hobbies, id); // cant access outside the block scope
