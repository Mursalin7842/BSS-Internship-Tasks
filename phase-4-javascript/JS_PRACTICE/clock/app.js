function setTime() {
    const currentTime = new Date();
    const time = `${currentTime.getHours()}:${currentTime.getMinutes()}:${currentTime.getSeconds()}`
    console.log(time);
    document.getElementById('time').innerText = time;
}

const startClock = document.getElementById('start');
const stopClock = document.getElementById('stop');

let intervalId;

startClock.addEventListener('click', () =>{
    intervalId =setInterval(setTime, 1000);
});

stopClock.addEventListener('click', () =>{
    clearInterval(intervalId);
});

const starttimer = document.getElementById("start-time");
let timerIntervalId;
let startTime = 0;

function stopwatch(){

    if(startTime > 10){
        clearInterval(timerIntervalId);
    }else{
        document.getElementById('timer').innerText = `${startTime}`;
        startTime++;
    }
}

starttimer.addEventListener('click', () =>{
    timerIntervalId = setInterval(stopwatch, 1000);
});


const changeBackground = document.getElementById('color-change');

changeBackground.addEventListener('click', async() => {
    await import('./background.js');
});