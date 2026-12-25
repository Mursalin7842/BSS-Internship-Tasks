//forEach method

const prices = [100, 200, 300, 400, 500];
const tax = 0.15;

const finalPrices = [];

prices.forEach((price, index)=>{
    const priceObj = {
        indexNo: index,
        TaxedPrice: price*tax + price
    }

    finalPrices.push(priceObj);
})
console.log(finalPrices);

//map method 
// map and forEach iv very similar but map returns a new array & forEach does not return anything
//map applies a function to each element of an array

const prices2 = [10, 20, 30, 40, 50];
const tax2 = 0.5;

const finalPrices2 = [];

const mappedPrices2 = prices2.map((price, index) => {
  const priceObj = {
    indexNo: index,
    TaxedPrice: price * tax + price,
  };

  return priceObj;
});

console.log(mappedPrices2);

const foodBusket = ["apple", "banana", "orange", "grapes"];

const newBusket = foodBusket.map(convertToUpCase);

function convertToUpCase(foodNames){
    return foodNames.toUpperCase();
}

console.log(newBusket);

//sorting an array

const peopleName = ["Spongebob", "Patrick", "Squidward","Sandy"];

peopleName.sort();

console.log(peopleName);

//note : it changes the original array and returns the sorted array
// then it sorts by strings by defualt or alphabetically 

const numbers = [100, 20, 300, 40, 500];

numbers.sort();
console.log(numbers); // it didnt sort by numbers beacuse for string 1<2<3<4<5

numbers.sort((a,b)=>{
    return a-b; // ascending order
    // return b-a; // descending order
})

console.log(numbers);

// sort for objects

const students = [
    {name: "shakib", age: 22 , cgpa: 2.5},
    {name: "rakib", age: 23 , cgpa: 3.2},
    {name: "arfi", age: 21 , cgpa: 3.8}
];

const sortedByAge = students.sort((a,b)=>{
    return a.age - b.age;
});
console.log(sortedByAge);

const sortedByCGPA = students.sort((a,b)=>{
    return a.cgpa - b.cgpa;
});
console.log(sortedByCGPA);

// for sorting by objects string :

students.sort((a,b)=>{
    return a.name.localeCompare(b.name);
});
console.log(students);

console.log(numbers.reverse());

const values = [1,2,3,4,5,6,7];

//filter method and reduce method

const oddvalues = values.filter((values,index)=>{
    return values % 2 !== 0;
})

console.log(oddvalues);

const sum = values.reduce((previousElement, currentElement)=>{
    return previousElement * currentElement;
}, 1);

console.log(sum);


const hello = "hello-world";

const helloArray= hello.split("-");
console.log(helloArray);

const helloString = helloArray.join(" + ");
console.log(helloString);