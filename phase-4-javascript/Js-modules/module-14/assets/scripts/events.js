const button = document.querySelector('button');

/* function clickHandler() {
    console.log('Button clicked!');
} */ //or =>

const clickHandler = () => {
  console.log("Button clicked!");
}

const clickHandler2 = () =>{
    alert('Button clicked!');
}

//button.onclick = clickHandler;
//button.onclick = clickHandler2;// only this  executed because it overrides the previous one


button.addEventListener('click', clickHandler); //both executed
button.addEventListener("click", clickHandler2); //both executed

//removing event listener

setTimeout(()=>{
    button.removeEventListener('click', clickHandler); // must pass a reference based function with same name and asame event
},2000); // after 2 secondes the clickhandler removed now only the alert executed


const eventObj = (event) => {
    console.log(event);
    event.target.innerText = "Clicked!";
    event.target.style.backgroundColor = "green";
    event.target.disabled = true;
}

button.addEventListener('mouseenter', eventObj);

const scrollingsection = document.getElementById("scrolling");



const  scrollAction = (event) => {
    event.currentTarget.style.backgroundColor = "red";
    console.log(event);
}

scrollingsection.addEventListener("scroll", scrollAction);

window.addEventListener('click', ()=>{
    document.body.style.backgroundColor = "yellow";
});


const form = document.querySelector('form');

form.addEventListener('submit',(event) => {
    event.preventDefault();
    console.log('Form submitted!');
})