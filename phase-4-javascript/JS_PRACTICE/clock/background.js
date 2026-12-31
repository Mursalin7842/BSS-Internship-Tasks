const body = document.body;

body.style.backgroundColor = 'red';


//window.location.href = 'https://www.example.com';
//window.location.replace('https://www.example.com');

console.log(window.location.href);
window.history.back();

console.log(navigator);

const userLocation =navigator.geolocation.getCurrentPosition((position) => {
    console.log(position);
});

throw 'This is an error ok';