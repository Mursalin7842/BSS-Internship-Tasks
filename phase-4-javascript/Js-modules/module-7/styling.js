const section = document.querySelector("section");
const button = document.getElementById("togbtn");

button.addEventListener("click", () => {
  //    if(section.className === "red-bg invisible"){
  //        section.className = "red-bg visible";
  //    }else{
  //        section.className = "red-bg invisible";
  //    }

  section.classList.toggle('invisible');
});

const listItem = document.querySelector("ul");

const newListItems = document.createElement("li");

listItem.appendChild(newListItems);

//newListItems.textContent = "Item 4";

newListItems.innerHTML = "Item 4 <button class='delete-btn'>Delete</button>";