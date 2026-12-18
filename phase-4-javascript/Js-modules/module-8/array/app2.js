// Array methods Removing and adding items

const fruits = ["Banana", "Orange", "Apple", "Mango"];

// adding elements to the end of an array

fruits.push("Grape");
console.log(fruits);

// adding at start

fruits.unshift("Start");
console.log(fruits);

// Removing elements from end

//fruits.pop();
const removedFruit = fruits.pop();
console.log(`Removed fruit: ${removedFruit}`);
console.log(fruits);

// remove from start
fruits.shift();
console.log(fruits);

const numbers = [0,1,2,3,4,5,6,7,8,9];

//numbers.splice(3,2);
const removedItems = numbers.splice(3,2,"three","four");
console.log(removedItems);
console.log(numbers);

const busket = [0,1,2,3,4,5,6,7,8,9];

const myBusket = busket.slice(3,7);
console.log(myBusket);

const newBusket = busket.concat(myBusket);
console.log(newBusket);

// array searching or index finding
const names = ["abc", "def", "hellow"];

let index = names.indexOf("hello"); // returns -1 if not found and starts from 0 to end 
//let index = names.lastIndexOf("hello"); // returns -1 if not found and starts from end to start backward 
if(index !== -1){
    console.log(`Found hello at index: ${index}`);
} else {
    console.log("hello not found");
}
 //only returns index of first encounter if found  

console.log(names.includes("hello")); // returns true or false if found or not found

// array searching  for reference based elements 
const users = [
    { id: 1, name: "shakib" },
    { id: 2, name: "rakib" },
    { id: 3, name: "Rafi" }
];

const findUser = users.find((user)=>{
    return user.name === 'rakib';
});

const findUserIndex = users.findIndex((user)=>{
    return user.name === 'rakib';
});

console.log(findUser); // returns undefined if not found
console.log(findUserIndex); // returns -1 if not found

const normalArr = [1,2,34,5,57];

const findNum = normalArr.find((num)=>{
    return num > 10;
});

const findNumIndex = normalArr.findIndex((num)=>{
    return num > 10;
});

console.log(findNum);
console.log(findNumIndex);

//forEach method

const prices = [100, 200, 300, 400, 500];
const tax = 0.15;

const finalPrices = [];

prices.forEach((priceTag , index)=>{
    const newPrice = {indexNo: index, TaxedPrice: priceTag + priceTag * tax};
    finalPrices.push(newPrice);
});

console.log(finalPrices);