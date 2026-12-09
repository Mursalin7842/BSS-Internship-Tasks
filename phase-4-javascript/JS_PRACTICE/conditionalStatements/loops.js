//for loop
// for-of loop- used in array
// for-in loop- used in objects
// while loop
// do-while loop- runs at least once even if the condition is false

let students = [
  {
    id: 1,
    name: "mursaline",
    age: 25
  },
  {
    id: 2,
    name: "salin",
    age: 20
  },
  {
    id: 3,
    name: "siam",
    age: 22
  },
  {
    id: 4,
    name: "rafi",
    age: 24
  }];

for (let i = 0; i < 5; i++) {
    console.log(i);
    console.log("printed i next value is " + (i + 1));
    
    if(i==3){
        console.log("breaking the loop at 3");
        break;
    }

    if(i==1){
        continue;
    }
    console.log("searching for value i == 1 ");

}

console.log("for-of loop");

for(const i of students){
    console.log(i);
}

console.log("for-in loop");

for(const key in students[0]){
    console.log(key);
    console.log(students[0][key]);
}

let x=1;
for(const elements of students){
    console.log(`stuendt=> ${x}`);
    for(const key in elements){
        console.log(`${key} : ${elements[key]}`);
    }
    x++;
}


console.log("while loop");

let m= 3;

while(m>0){
    console.log(m);
    m--;
}

console.log("do-while loop");

let n= 20;
do{
    console.log(n);
    n++;
}while(n<11);

let k= 0;

outerLoop: for(let i=0; i<3; i++){

    console.log("outer loop runnig");

    innerLoop: do{
        console.log(`inner loop k= ${k} where i= ${i}`);
        k++;
        if(k==2){
            continue outerLoop;
        }
    }while(k<5);

    console.log(`i am printed outer loop i => ${i}`);

}
