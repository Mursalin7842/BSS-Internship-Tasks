//creating arrays

//1st method
const regularArray = [1,2,3,]; // can have at the end "," it wont affect the array
console.log(regularArray);

//2nd method
// const callingFunctionArray = new Array(1,2,3); // or
const callinFunctionArray = Array(1,2,3); // calling the array constructor function
console.log(callinFunctionArray);

const emptyArray = Array(); // creating an empty array
console.log(emptyArray);

const arrayWithLength = Array(5); // creating an array with a specific length
// but we can also pass a single elemet by using Array.of(5) output-> [5] not length of 5
console.log(arrayWithLength);

//3rd method
// lets take a array like object for example string
const string = "hello";

const arrayFromString = Array.from(string); // creating an array from a string , or
// const arrayFromString = Array.from("hello");

console.log(arrayFromString);


// practice array on dom

// query selector gives us nodelist , which are not array but they are array like objects
// so we can use Array.form() to conver it into a real array

const listItems = document.querySelectorAll("li");

console.log(listItems); // gives us nodelist

const arrayFromListItems = Array.from(listItems);
console.log(arrayFromListItems); // gives us array



// storing data in array 
// any single data type can be stored
// mixed data types can be stored in an array
// numbers , strings,objects , arrays etc

const singleTypeArray = [true, false, true, false, false];

const mixedTypeArray = [1, "hello", true, {name: "Mursaline"}, [1,2,3]];

const nestedArray = [["0th",1,2,3], ["1st",-4,-5], ["2nd",17,18,90]];


console.log(singleTypeArray);
console.log(mixedTypeArray);
console.log(nestedArray);
console.log(nestedArray[0][1]);
console.log(nestedArray[2]);

for (const outerIndex of nestedArray) {
    for(const innerInedexELM of outerIndex){
        console.log(innerInedexELM);
    }
}