const h1 = document.getElementById("main-title");

h1.style.color= "blue";
h1.style.backgroundColor ="lightgray";
h1.style.textAlign = "center";

h1.textContent = "Welcome to My Website";

const li = document.querySelector("li:last-of-type");
li.textContent = li.textContent + " (hello)";
li.style.color = "red";
li.style.fontSize = "20px";

const lifirst = document.querySelector("li:first-of-type");

lifirst.textContent  = lifirst.textContent + " world";
lifirst.style.color = "green";

//ul.childNodes gives us all nodes including text comments whitespaces etc.

//ul.children gives us only the element nodes

const ul = document.querySelector("ul");

console.log(ul.childNodes);
console.log(ul.children);

console.log(ul.firstChild);
console.log(ul.lastChild);

console.log(ul.firstElementChild);
console.log(ul.lastElementChild);

console.log(ul.lastElementChild.previousElementSibling);
ul.lastElementChild.previousElementSibling.style.color = "orange";

console.log(ul.firstElementChild.nextElementSibling);


//parentNode gives us the parent node of the element
//parentElement gives us the parent element of the element

const lists = document.querySelector("li");

console.log(lists.parentNode);
console.log(lists.parentElement);

//closest() method returns nearest ansestor of the element 

const todo = document.getElementById("item-list");

todo.addEventListener("click", (event) =>{
    const item = event.target.closest(".list-item");

    if(!item){
        return;
    }

    if(event.target.closest(".delete-btn")){
        item.remove();
    }else{
        console.log(item.textContent);
    }

})