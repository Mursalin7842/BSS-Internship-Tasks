const headerText = document.getElementById("header");

console.log(headerText.innerText);
console.log(headerText.textContent);
console.log(headerText.innerHTML);

headerText.style.color ="tomato";

const tasksItem = document.getElementsByClassName("item");

for(let i= 0; i<tasksItem.length;i++){
    tasksItem[i].style.color = i%2 == 0 ?"blue":'green';
}

const tagsf = document.getElementsByTagName("div");

for(let i= 0; i<tagsf.length;i++){
    tagsf[i].style.backgroundColor = i%2 == 0 ?"red":'yellow';
}